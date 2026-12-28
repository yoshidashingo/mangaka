import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { crc32, deflateSync } from 'node:zlib'
import worker, { Room } from '../src/worker.js'

const base = 'http://localhost/api/rooms'
const day = 86_400_000

// Use real SQLite for every DO, replacing only the scheduler and storage adapter.
function setup(t) {
  t.mock.timers.enable({apis:['Date'], now:1_800_000_000_000})
  const rooms = new Map()
  const ROOM = {
    newUniqueId() {
      const id = String(rooms.size + 1).padStart(64, '0')
      const db = new DatabaseSync(':memory:')
      t.after(() => db.close())
      const storage = {
        sql: {
          exec(sql, ...args) {
            const rows = db.prepare(sql).all(...args)
            return {toArray:() => rows}
          }
        },
        async setAlarm(at) { this.scheduled = at },
        async deleteAll() { db.exec('DROP TABLE room; DROP TABLE IF EXISTS panels') }
      }
      rooms.set(id, {id, db, storage})
      return id
    },
    idFromString:id => id,
    get(id) {
      const ctx = rooms.get(id)
      return ctx.instance ??= new Room(ctx)
    }
  }
  async function request(path, token, body, status = 200) {
    const res = await worker.fetch(new Request(base + path, {
      method:body ? 'POST' : 'GET', body:JSON.stringify(body),
      headers:token ? {Authorization:'Bearer ' + token} : {}
    }), {ROOM})
    assert.equal(res.status, status)
    if (res.headers.get('content-type') === 'image/png') {
      assert.equal(res.headers.get('cache-control'), 'no-store')
      const png = 'data:image/png;base64,' + Buffer.from(await res.arrayBuffer()).toString('base64')
      return {png, seq:res.headers.get('x-draft-seq')}
    }
    return res.json()
  }
  return {rooms, ROOM, request}
}

async function fillAndReady(request, {room, token, invite}) {
  const path = '/' + room
  await request(path + '/ready', token, {game:1, ready:true})
  for (const name of ['A','B']) {
    const guest = await request(path + '/join', null, {name, invite})
    await request(path + '/ready', guest.token, {game:1, ready:true})
  }
}

test('T08-B ルーム分離、再生成後の各席・担当・締切の復元', async t => {
  const {rooms, request} = setup(t)
  const a = await request('', null, {name:'A'})
  const b = await request('', null, {name:'B'})
  const path = '/' + a.room
  const before = await request('/' + b.room, b.token)
  const tokens = [a.token]
  for (const name of ['客1', '客2']) {
    const seat = await request(path + '/join', null, {name, invite:a.invite})
    tokens.push(seat.token)
  }
  for (const token of tokens) await request(path + '/ready', token, {ready:true})
  await request(path + '/start', a.token, {})
  await request('/' + b.room, a.token, undefined, 401)
  assert.deepEqual(await request('/' + b.room, b.token), before)
  const views = () => Promise.all(tokens.map(token => request(path, token)))
  const started = await views()
  assert.deepEqual(started.map(v => v.seat), [0, 1, 2])
  assert.ok(started.every(v => v.deadline === Date.now() + 90000 && v.prompt))
  rooms.get(a.room).instance = null
  t.mock.timers.tick(1000)
  assert.deepEqual(await views(), started)
})

test('T08-C 期限は固定、期限後はAlarm前でも拒否、削除後は復元しない', async t => {
  const {ROOM, rooms, request} = setup(t)
  const expiresAt = Date.now() + day
  const a = await request('', null, {name:'作家', expiresAt:expiresAt + day})
  const ctx = rooms.get(a.room)
  const path = '/' + a.room
  assert.equal(ctx.storage.scheduled, expiresAt)
  t.mock.timers.tick(day - 1)
  await request(path + '/theme', a.token, {id:1, expiresAt:expiresAt + day})
  assert.equal((await request(path, a.token)).seat, 0)
  ctx.instance = null
  await ROOM.get(a.room).alarm()
  assert.equal(ctx.storage.scheduled, expiresAt)
  assert.equal((await request(path, a.token)).seat, 0)
  t.mock.timers.tick(1)
  await request(path, a.token, undefined, 404)
  await request(path + '/join', null, {name:'客', invite:a.invite}, 404)
  await request(path + '/theme', a.token, {id:2}, 404)
  assert.equal(ctx.db.prepare('SELECT count(*) FROM room').get()['count(*)'], 1)
  await ROOM.get(a.room).alarm()
  await ROOM.get(a.room).alarm()
  await request(path, a.token, undefined, 404)
  ctx.instance = null
  await ROOM.get(a.room).alarm()
  await request(path, a.token, undefined, 404)
  assert.deepEqual(ctx.db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all(), [])
})

for (const remaining of [107401, 107400, 107399]) {
  test(`T08-C 期限まで残り${remaining}msでの執筆開始`, async t => {
    const {request} = setup(t)
    const {room, token, invite} = await request('', null, {name:'作家'})
    const path = '/' + room
    await fillAndReady(request, {room, token, invite})
    await request(path + '/length', token, {panelCount:3})
    t.mock.timers.tick(day - remaining)
    if (remaining > 107400) {
      await request(path + '/start', token, {})
      assert.equal((await request(path, token)).deadline, Date.now() + 90000)
    } else {
      const before = await request(path, token)
      const result = await request(path + '/start', token, {}, 409)
      assert.equal(result.code, 'ROOM_EXPIRING')
      assert.deepEqual(await request(path, token), before)
    }
  })
}

test('期限の記録がない旧データはアクセスを止め、削除しない', async t => {
  const {ROOM, rooms, request} = setup(t)
  const id = ROOM.newUniqueId()
  const {db} = rooms.get(id)
  db.exec('CREATE TABLE room (id INTEGER PRIMARY KEY, data TEXT NOT NULL)')
  const legacy = JSON.stringify({seats:[{name:'旧', token:'old'}]})
  db.prepare('INSERT INTO room VALUES (1, ?)').run(legacy)
  await request('/' + id, 'old', undefined, 404)
  await ROOM.get(id).alarm()
  assert.equal(db.prepare('SELECT data FROM room').get().data, legacy)
})

test('T05 2ラウンドの締切は未提出を空きとして確定し、古い投稿を受けない', async t => {
  const {rooms, request} = setup(t)
  const h = await request('', null, {name:'作家'})
  const path = '/' + h.room
  await fillAndReady(request, h)
  await request(path + '/start', h.token, {})
  const first = await request(path, h.token)
  assert.equal(first.panelCount, 6)
  assert.equal(first.round, 1)
  t.mock.timers.tick(90_000)
  await request(path + '/submit', h.token, {round:1, png:'old'}, 409)
  assert.equal((await request(path, h.token)).round, 1)
  t.mock.timers.tick(5_000)
  const second = await request(path, h.token)
  assert.equal(second.round, 2)
  assert.equal(second.deadline, first.deadline + 95_000)
  assert.notEqual(second.prompt, first.prompt)
  assert.deepEqual(second.panels, [])
  t.mock.timers.tick(90_000)
  await request(path + '/submit', h.token, {round:2, png:'late'}, 409)
  t.mock.timers.tick(5_000)
  const show = await request(path, h.token)
  assert.equal(show.phase, 'show')
  assert.deepEqual(show.panels, [])
  assert.ok(!show.prompts && !show.prompt)
  t.mock.timers.tick(1600 + 6 * 3600)
  const ending = await request(path, h.token)
  assert.equal(ending.prompts.length, 6)
  assert.deepEqual(ending.panels, Array.from({length:6}, () => ({blank:true})))
  rooms.get(h.room).instance = null
  assert.deepEqual(await request(path, h.token), ending)
  await request(path + '/panel/0', h.token, undefined, 404)
  t.mock.timers.tick(day - 190_000 - 1600 - 6 * 3600)
  const ctx = rooms.get(h.room)
  await ctx.instance.alarm()
  assert.deepEqual(ctx.db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all(), [])
})

test('T05 全員の再接続が2回の締切を過ぎていれば、その場で上映に進む', async t => {
  const {request} = setup(t)
  const h = await request('', null, {name:'作家'})
  const path = '/' + h.room
  await fillAndReady(request, h)
  await request(path + '/start', h.token, {})
  t.mock.timers.tick(200_000)
  const show = await request(path, h.token)
  assert.equal(show.phase, 'show')
  assert.equal(show.round, 2)
  assert.equal(show.revealed, 0)
  assert.equal(show.showAt, Date.now() + 1600)
})

for (const [playerCount, panelCount] of [[2,6], [4,4]]) {
  test(`T05 ${playerCount}人で${panelCount}コマ全員時間切れ後、同意した全席で4コマを再開`, async t => {
    const {request} = setup(t)
    const h = await request('', null, {name:'作家'})
    const path = '/' + h.room
    const tokens = [h.token]
    for (let i = 1; i < playerCount; i++) {
      const guest = await request(path + '/join', null, {name:'客' + i, invite:h.invite})
      tokens.push(guest.token)
    }
    for (const token of tokens) await request(path + '/ready', token, {ready:true})
    await request(path + '/length', h.token, {panelCount})
    await request(path + '/start', h.token, {})
    const rounds = panelCount / playerCount
    t.mock.timers.tick(rounds * 95_000 - 1)
    assert.equal((await request(path, h.token)).round, rounds)
    t.mock.timers.tick(1)
    assert.equal((await request(path, h.token)).showDone, false)
    t.mock.timers.tick(1600 + panelCount * 3600)
    await request(path + '/continue', h.token, {})
    await request(path + '/length', h.token, {panelCount:4})
    const previous = await request(path, tokens[1])
    assert.equal(previous.panelCount, panelCount)
    assert.equal(previous.nextPanelCount, 4)
    assert.equal(previous.prompts.length, panelCount)
    assert.equal(previous.panels.length, panelCount)
    await request(path + '/start', h.token, {}, 409)
    for (const token of tokens.slice(1)) await request(path + '/continue', token, {})
    await request(path + '/start', h.token, {})
    const next = await request(path, tokens[1])
    assert.equal(next.game, 2)
    assert.equal(next.panelCount, 4)
    assert.equal(next.role, '承')
    assert.deepEqual(next.submitted, tokens.map(() => false))
    assert.deepEqual(next.continuing, tokens.map(() => false))
  })
}

// Distinguishable valid 800x600 images let us verify actual bytes after races.
function drawing(shade) {
  function chunk(tag, data) {
    const buf = Buffer.alloc(12 + data.length)
    buf.writeUInt32BE(data.length)
    buf.write(tag, 4)
    data.copy(buf, 8)
    buf.writeUInt32BE(crc32(buf.subarray(4, -4)), buf.length - 4)
    return buf
  }
  const rows = Buffer.alloc(801 * 600, shade)
  for (let y = 0; y < 600; y++) rows[y * 801] = 0
  const bytes = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.from('00000320000002580800000000', 'hex')),
    chunk('IDAT', deflateSync(rows)),
    chunk('IEND', Buffer.alloc(0))
  ])
  return 'data:image/png;base64,' + bytes.toString('base64')
}

async function startThree(t, panelCount = 3) {
  const {rooms, request} = setup(t)
  const h = await request('', null, {name:'作家'})
  const path = '/' + h.room
  const tokens = [h.token]
  for (const name of ['A','B']) tokens.push((await request(path + '/join', null, {invite:h.invite, name})).token)
  for (const token of tokens) await request(path + '/ready', token, {ready:true})
  await request(path + '/length', h.token, {panelCount})
  await request(path + '/start', h.token, {})
  return {
    call:(seat, suffix = '', body, status) => request(path + suffix, tokens[seat], body, status),
    ctx:rooms.get(h.room)
  }
}

test('T05 下書きの逆順到着と再読込、本人以外へ漏らさず締切後に最新版を採用', async t => {
  const {call, ctx} = await startThree(t)
  const draft = {game:1, round:1, seq:2, png:drawing(20)}
  const stale = {...draft, seq:1, png:drawing(30)}
  const url = '/draft?game=1&round=1'
  const first = await call(0)
  assert.equal(first.draftSeq, 0)
  assert.equal(first.autoUntil, first.deadline + 5000)
  await call(0, url, undefined, 404)
  await call(3, '/draft', draft, 401)
  await call(0, '/draft', {...draft, game:2}, 409)
  await call(0, '/draft', {...draft, round:2}, 409)
  for (const seq of [0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) await call(0, '/draft', {...draft, seq}, 400)
  await call(0, '/draft', {...draft, seq:1, png:drawing(10)})
  await call(0, '/draft', draft)
  await call(0, '/draft', stale, 409)
  await call(0, '/draft', {...stale, seq:2}, 409)
  await call(0, '/draft', {...draft, seq:3, png:'invalid'}, 400)
  ctx.instance = null
  const author = await call(0)
  assert.equal(author.draftSeq, 2)
  assert.deepEqual(author.submitted, [false,false,false])
  assert.equal((await call(1)).draftSeq, 0)
  assert.ok(!JSON.stringify(author).includes(draft.png))
  assert.deepEqual(await call(0, url), {png:draft.png, seq:'2'})
  await call(0, '/draft?game=1&round=2', undefined, 409)
  await call(0, '/draft?game=2&round=1', undefined, 409)
  await call(3, url, undefined, 401)
  await call(1, url + '&seat=0', undefined, 404)
  await call(0, '/panel/0', undefined, 404)
  await call(1, '/draft', {...stale, seat:0})
  assert.equal((await call(1, url)).png, stale.png)
  t.mock.timers.tick(94_999)
  assert.equal((await call(0)).phase, 'draw')
  t.mock.timers.tick(1)
  await call(0, '/auto', stale, 409)
  const show = await call(1)
  assert.equal(show.phase, 'show')
  assert.equal(show.autoUntil, null)
  assert.equal(show.draftSeq, 0)
  assert.deepEqual(show.panels, [])
  await call(0, url, undefined, 404)
  await call(0, '/panel/0', undefined, 404)
  t.mock.timers.tick(1600 + 3 * 3600)
  assert.equal((await call(1, '/panel/0')).png, draft.png)
  assert.equal((await call(0, '/panel/1')).png, stale.png)
  await call(0, '/panel/2', undefined, 404)
  assert.deepEqual((await call(0)).panels, [{blank:false},{blank:false},{blank:true}])
  for (const seat of [0,1,2]) await call(seat, '/continue', {})
  await call(0, '/start', {})
  await call(0, '/draft', draft, 409)
  await call(0, url, undefined, 409)
  await call(0, '/draft?game=2&round=1', undefined, 404)
  assert.equal(ctx.db.prepare('SELECT count(*) AS n FROM panels').get().n, 0)
})

test('T05 手動脱稿と自動提出の境界、確定済み原稿と次ラウンドの保護', async t => {
  const {call} = await startThree(t, 6)
  const draft = {game:1, round:1, seq:1, png:drawing(40)}
  const manual = {...draft, png:drawing(50)}
  const automatic = {...draft, png:drawing(60)}
  for (const seat of [0,1,2]) await call(seat, '/draft', draft)
  t.mock.timers.tick(89_999)
  await call(0, '/submit', manual)
  await call(0, '/draft', {...draft, seq:2}, 409)
  await call(0, '/draft?game=1&round=1', undefined, 404)
  await call(1, '/auto', automatic, 409)
  t.mock.timers.tick(1)
  await call(0, '/auto', automatic, 409)
  await call(1, '/draft', {...draft, seq:2}, 409)
  await call(1, '/submit', manual, 409)
  await call(1, '/auto', {...automatic, game:2}, 409)
  await call(1, '/auto', {...automatic, round:2}, 409)
  await call(1, '/auto', automatic)
  await call(1, '/auto', manual, 409)
  assert.deepEqual((await call(0)).submitted, [true,true,false])
  t.mock.timers.tick(4999)
  await call(2, '/auto', automatic)
  const next = await call(2)
  assert.equal(next.round, 2)
  assert.equal(next.deadline, Date.now() + 90_000)
  assert.equal(next.draftSeq, 0)
  assert.deepEqual(next.submitted, [false,false,false])
  await call(2, '/auto', automatic, 409)
  await call(2, '/draft', draft, 409)
  await call(2, '/draft', {...draft, round:2})
  await call(2, '/draft?game=1&round=1', undefined, 409)
  t.mock.timers.tick(95_000)
  assert.equal((await call(0)).phase, 'show')
  t.mock.timers.tick(1600 + 6 * 3600)
  assert.equal((await call(2, '/panel/0')).png, manual.png)
  assert.equal((await call(0, '/panel/1')).png, automatic.png)
  assert.equal((await call(0, '/panel/2')).png, automatic.png)
  assert.equal((await call(0, '/panel/5')).png, draft.png)
  assert.deepEqual((await call(1)).panels.map(p => p.blank), [false,false,false,true,true,false])
})

test('T06 全席共通の自動上映、最終コマの演出後に限って指示・次話・解散を解禁', async t => {
  const {call, ctx} = await startThree(t)
  const images = [drawing(1), drawing(2), drawing(3)]
  for (const [seat, png] of images.entries()) await call(seat, '/submit', {game:1, round:1, png})
  const show = await call(2)
  assert.equal(show.showAt, Date.now() + 1600)
  assert.equal(show.panelMs, 3600)
  assert.equal(show.showDone, false)
  assert.equal(show.revealed, 0)
  await call(0, '/reveal', {index:0}, 409)
  let version = show.version
  for (let index = 0; index < 3; index++) {
    t.mock.timers.tick((index === 0 ? 1600 : 3600) - 1)
    await call(1, '/panel/' + index, undefined, 404)
    assert.equal((await call(0)).version, version)
    t.mock.timers.tick(1)
    assert.equal((await call(1, '/panel/' + index)).png, images[index])
    ctx.instance = null
    const current = await call(0)
    assert.equal(current.revealed, index + 1)
    assert.equal(current.panels.length, current.revealed)
    assert.equal(current.showDone, false)
    assert.equal(current.version, ++version)
    assert.equal((await call(2)).version, version)
    assert.equal(current.prompts, undefined)
    await call(0, '/reveal', {index:index + 1}, 409)
  }
  t.mock.timers.tick(3599)
  await call(0, '/continue', {}, 409)
  await call(1, '/continue', {}, 409)
  await call(0, '/end', {}, 409)
  await call(0, '/theme', {id:1}, 409)
  await call(0, '/start', {}, 409)
  assert.equal((await call(2)).prompts, undefined)
  t.mock.timers.tick(1)
  const done = await call(1)
  assert.equal(done.version, version + 1)
  assert.equal(done.showDone, true)
  assert.equal(done.prompts.length, 3)
  assert.equal((await call(0)).version, done.version)
  for (const seat of [0,1,2]) await call(seat, '/continue', {})
  await call(0, '/start', {})
  const next = await call(2)
  assert.equal(next.game, 2)
  assert.equal(next.showAt, null)
  assert.equal(next.showDone, false)
  assert.equal(next.revealed, 0)
  assert.equal(next.prompts, undefined)
  await call(0, '/panel/0?game=2', undefined, 404)
})

test('T06 旧版の上映途中ルームだけは主催者の手動公開で完了できる', async t => {
  const {call, ctx} = await startThree(t)
  t.mock.timers.tick(95_000)
  assert.equal((await call(0)).phase, 'show')
  const state = JSON.parse(ctx.db.prepare('SELECT data FROM room').get().data)
  delete state.showAt
  delete state.showDone
  state.revealed = 1
  ctx.db.prepare('UPDATE room SET data = ?').run(JSON.stringify(state))
  ctx.instance = null
  t.mock.timers.tick(60_000)
  const legacy = await call(1)
  assert.equal(legacy.showAt, null)
  assert.equal(legacy.showDone, false)
  assert.equal(legacy.revealed, 1)
  await call(2, '/reveal', {index:1}, 403)
  await call(0, '/reveal', {index:1})
  await call(0, '/reveal', {index:1}, 409)
  await call(0, '/end', {}, 409)
  await call(0, '/reveal', {index:2})
  const done = await call(2)
  assert.equal(done.showDone, true)
  assert.equal(done.prompts.length, 3)
  await call(0, '/end', {})
  await call(1, '', undefined, 404)
})

test('T05 再読込直後の白紙自動提出は遅れて保存された本人の原稿を上書きしない', async t => {
  const {call} = await startThree(t)
  const saved = drawing(12)
  const blank = drawing(255)
  const final = drawing(29)
  assert.equal((await call(0)).draftSeq, 0)
  for (const seat of [0,2]) await call(seat, '/draft', {game:1, round:1, seq:1, png:saved})
  t.mock.timers.tick(90_000)
  for (const seat of [0,1]) await call(seat, '/auto', {game:1, round:1, png:blank, untouched:true})
  await call(2, '/auto', {game:1, round:1, png:final, untouched:false})
  t.mock.timers.tick(1600 + 3600 * 3)
  assert.equal((await call(1, '/panel/0')).png, saved)
  assert.equal((await call(0, '/panel/1')).png, blank)
  assert.equal((await call(0, '/panel/2')).png, final)
  assert.equal((await call(0)).showDone, true)
})

test('T01 ロビー退出で本人だけ失効、席詰め・準備解除・主催者交代・元の招待で再入室', async t => {
  const {request, rooms} = setup(t)
  const h = await request('', null, {name:'主催'})
  const p = '/' + h.room
  const join = async name => (await request(p + '/join', null, {name, invite:h.invite})).token
  const a = await join('A'), b = await join('B'), c = await join('C')
  const ready = async tokens => {
    for (const token of tokens) await request(p + '/ready', token, {game:1, ready:true})
  }
  const check = async (tokens, names, count) => {
    for (const [seat, token] of tokens.entries()) {
      const view = await request(p, token)
      assert.equal(view.seat, seat)
      assert.deepEqual(view.players, names)
      assert.equal(view.panelCount, count)
      assert.equal(view.nextPanelCount, count)
      for (const key of ['ready','submitted','continuing']) assert.deepEqual(view[key], tokens.map(() => false))
      assert.ok(!JSON.stringify(view).includes(h.invite))
    }
  }
  await ready([h.token, a, b, c])
  await request(p + '/leave', null, {game:1}, 401)
  await request(p + '/leave', a, {game:2}, 409)
  const reply = await request(p + '/leave', b, {game:1, seat:0})
  assert.equal(reply.left, true)
  assert.ok(!JSON.stringify(reply).includes(h.invite))
  await request(p, b, undefined, 401)
  await request(p + '/leave', b, {game:1}, 401)
  await request(p + '/ready', b, {ready:true}, 401)
  await check([h.token,a,c], ['主催','A','C'], 6)
  await request(p + '/length', h.token, {panelCount:3})
  await ready([h.token,a,c])
  await request(p + '/leave', h.token, {game:1})
  await request(p + '/start', h.token, {game:1}, 401)
  await request(p + '/start', a, {game:1}, 409)
  await check([a,c], ['A','C'], 4)
  await request(p + '/theme', c, {id:1}, 403)
  await request(p + '/theme', a, {id:1})
  await request(p + '/leave', a, {game:1})
  await check([c], ['C'], null)
  await request(p + '/leave', c, {game:1})
  const ctx = rooms.get(h.room)
  ctx.instance = null
  assert.equal(ctx.storage.scheduled, Date.now() + day)
  t.mock.timers.tick(day - 1)
  const again = await join('B')
  assert.notEqual(again, b)
  await check([again], ['B'], null)
  await request(p + '/theme', again, {id:2})
  await request(p, b, undefined, 401)
  t.mock.timers.tick(1)
  await request(p + '/join', null, {name:'C', invite:h.invite}, 404)
  await request(p, again, undefined, 404)
})

test('T01 準備済みの開始と退出が競合しても開始後に席順が壊れない', async t => {
  const {request} = setup(t)
  for (const leaveFirst of [true,false]) {
    const h = await request('', null, {name:'主催'})
    const p = '/' + h.room
    const guest = await request(p + '/join', null, {name:'ゲスト', invite:h.invite})
    for (const token of [h.token, guest.token]) await request(p + '/ready', token, {ready:true})
    const start = () => request(p + '/start', h.token, {game:1}, leaveFirst ? 409 : 200)
    const leave = () => request(p + '/leave', guest.token, {game:1}, leaveFirst ? 200 : 409)
    if (leaveFirst) await Promise.all([leave(), start()])
    else await Promise.all([start(), leave()])
    const view = await request(p, h.token)
    assert.equal(view.phase, leaveFirst ? 'lobby' : 'draw')
    assert.deepEqual(view.players, leaveFirst ? ['主催'] : ['主催','ゲスト'])
    if (!leaveFirst) {
      await request(p + '/leave', h.token, {game:1}, 409)
      t.mock.timers.tick(190_000)
      assert.equal((await request(p, guest.token)).phase, 'show')
      await request(p + '/leave', guest.token, {game:1}, 409)
    }
  }
})

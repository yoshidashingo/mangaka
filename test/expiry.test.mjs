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
  const tokens = [token]
  for (const name of ['A','B']) tokens.push((await request(path+'/join',null,{name,invite})).token)
  for (const t of tokens) await request(path+'/ready',t,{game:1,ready:true})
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
  t.mock.timers.tick(10_000)
  const started = await views()
  assert.deepEqual(started.map(v => v.seat), [0, 1, 2])
  assert.ok(started.every(v => v.deadline === Date.now() + 120000 && v.prompt))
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

for (const remaining of [147401, 147400, 147399]) {
  test(`T08-C 期限まで残り${remaining}msでの執筆開始`, async t => {
    const {request} = setup(t)
    const {room, token, invite} = await request('', null, {name:'作家'})
    const path = '/' + room
    t.mock.timers.tick(day - remaining)
    await fillAndReady(request, {room, token, invite})
    await request(path + '/length', token, {panelCount:3})
    if (remaining > 147400) {
      await request(path + '/start', token, {})
      t.mock.timers.tick(10_000)
      assert.equal((await request(path, token)).deadline, Date.now() + 120000)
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
  t.mock.timers.tick(10_000)
  const first = await request(path, h.token)
  assert.equal(first.panelCount, 6)
  assert.equal(first.round, 1)
  t.mock.timers.tick(120_000)
  await request(path + '/submit', h.token, {round:1, png:'old'}, 409)
  assert.equal((await request(path, h.token)).round, 1)
  t.mock.timers.tick(5_000)
  const second = await request(path, h.token)
  assert.equal(second.round, 2)
  assert.equal(second.deadline, first.deadline + 125_000)
  assert.notEqual(second.prompt, first.prompt)
  assert.deepEqual(second.panels, [])
  t.mock.timers.tick(120_000)
  await request(path + '/submit', h.token, {round:2, png:'late'}, 409)
  t.mock.timers.tick(5_000)
  const show = await request(path, h.token)
  assert.equal(show.phase, 'show')
  assert.deepEqual(show.panels, [])
  assert.deepEqual(show.prompts, [])
  assert.ok(!show.prompt)
  t.mock.timers.tick(1600 + 6 * 3600)
  const ending = await request(path, h.token)
  assert.equal(ending.prompts.length, 6)
  assert.deepEqual(ending.panels, Array.from({length:6}, () => ({blank:true})))
  rooms.get(h.room).instance = null
  assert.deepEqual(await request(path, h.token), ending)
  await request(path + '/panel/0', h.token, undefined, 404)
  t.mock.timers.tick(day - 260_000 - 1600 - 6 * 3600)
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
  t.mock.timers.tick(260_000)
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
    t.mock.timers.tick(10_000 + rounds * 125_000 - 1)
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
    assert.equal(next.role, '起')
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
  t.mock.timers.tick(10_000)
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
  t.mock.timers.tick(124_999)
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
  t.mock.timers.tick(119_999)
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
  assert.equal(next.deadline, Date.now() + 120_000)
  assert.equal(next.draftSeq, 0)
  assert.deepEqual(next.submitted, [false,false,false])
  await call(2, '/auto', automatic, 409)
  await call(2, '/draft', draft, 409)
  await call(2, '/draft', {...draft, round:2})
  await call(2, '/draft?game=1&round=1', undefined, 409)
  t.mock.timers.tick(125_000)
  assert.equal((await call(0)).phase, 'show')
  t.mock.timers.tick(1600 + 6 * 3600)
  assert.equal((await call(2, '/panel/0')).png, manual.png)
  assert.equal((await call(0, '/panel/1')).png, automatic.png)
  assert.equal((await call(0, '/panel/2')).png, automatic.png)
  assert.equal((await call(0, '/panel/5')).png, draft.png)
  assert.deepEqual((await call(1)).panels.map(p => p.blank), [false,false,false,true,true,false])
})

test('T06 全席共通の自動上映、公開分だけ指示を表示し、最終演出後に次話・解散を解禁', async t => {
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
    assert.equal(current.prompts.length, index + 1)
    await call(0, '/reveal', {index:index + 1}, 409)
  }
  t.mock.timers.tick(3599)
  await call(0, '/continue', {}, 409)
  await call(1, '/continue', {}, 409)
  await call(0, '/end', {}, 409)
  await call(0, '/theme', {id:1}, 409)
  await call(0, '/start', {}, 409)
  assert.equal((await call(2)).prompts.length, 3)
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
  t.mock.timers.tick(125_000)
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
  t.mock.timers.tick(120_000)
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
    assert.equal(view.phase, leaveFirst ? 'lobby' : 'reading')
    assert.deepEqual(view.players, leaveFirst ? ['主催'] : ['主催','ゲスト'])
    if (!leaveFirst) {
      await request(p + '/leave', h.token, {game:1}, 409)
      t.mock.timers.tick(260_000)
      assert.equal((await request(p, guest.token)).phase, 'show')
      await request(p + '/leave', guest.token, {game:1}, 409)
    }
  }
})

async function votingLobby(t, size) {
  const {rooms, request} = setup(t)
  const host = await request('', null, {name:'主催者'})
  const path = '/' + host.room
  const tokens = [host.token]
  const join = async () => {
    const {token} = await request(path + '/join', null, {invite:host.invite, name:'客' + tokens.length})
    tokens.push(token)
  }
  while (tokens.length < size) await join()
  const call = (seat, suffix = '', body, status) => request(path + suffix, tokens[seat], body, status)
  const open = async () => {
    await call(0, '/ballot', {game:1})
    return (await call(0)).ballot.id
  }
  return {call, open, join, ctx:rooms.get(host.room)}
}

test('#3 全員投票で即時確定、集計後は変更不可', async t => {
  const {call, open, ctx} = await votingLobby(t, 4)
  for (let i = 0; i < 4; i++) await call(i, '/ready', {game:1, ready:true})
  await call(1, '/ballot', {game:1}, 403)
  const ballot = await open()
  assert.ok(Number.isInteger(ballot))
  await call(0, '/ballot', {game:1}, 409)
  await call(0, '/theme', {game:1, keyword:'変更'}, 409)
  for (const id of [-1,6,1.5,'0']) await call(1, '/vote', {game:1, ballot, id}, 400)
  await call(1, '/vote', {game:1, ballot:ballot+1, id:0}, 409)
  for (const [seat, id] of [0,1,2].entries()) await call(seat, '/vote', {game:1, ballot, id})
  const pending = await call(0)
  assert.deepEqual(pending.ballot, {id:ballot, until:Date.now()+20_000, cast:3, mine:0, result:null})
  t.mock.timers.tick(19_999)
  ctx.instance = null
  await call(0, '/start', {game:1, ballot}, 409)
  await call(1, '/vote', {game:1, ballot, id:2})
  assert.equal((await call(1)).ballot.mine, 2)
  await call(3, '/vote', {game:1,ballot,id:3})
  assert.ok((await call(0)).ballot.result)
  await call(1, '/vote', {game:1, ballot, id:3}, 409)
  const result = {winner:2, counts:[1,0,2,1,0,0]}
  for (let i = 0; i < 4; i++) {
    const view = await call(i)
    assert.deepEqual(view.ballot.result, result)
    assert.deepEqual(view.theme, pending.themes[2])
    assert.equal(view.phase, 'lobby')
    assert.equal(view.prompt, undefined)
  }
  await call(0, '/theme', {game:1, id:3}, 409)
  await call(0, '/start', {game:1}, 409)
  await call(0, '/start', {game:1, ballot}, 200)
  assert.equal((await call(2)).phase, 'reading')
  assert.ok(!(await call(2)).ballot)
  await call(0, '/ballot', {game:1}, 409)
})

test('#3 同票抽選は最多票だけを対象にし、再起動後も全席で同じ結果', async t => {
  const {call, open, ctx} = await votingLobby(t, 3)
  const ballot = await open()
  await call(0, '/vote', {game:1, ballot, id:1})
  await call(2, '/vote', {game:1, ballot, id:5})
  t.mock.timers.tick(21_000)
  const first = await call(1)
  assert.deepEqual(first.ballot.result.counts, [0,1,0,0,0,1])
  assert.ok([1,5].includes(first.ballot.result.winner))
  assert.deepEqual(first.theme, first.themes[first.ballot.result.winner])
  ctx.instance = null
  assert.deepEqual((await call(2)).ballot.result, first.ballot.result)
  await call(0, '/start', {game:1, ballot}, 409)
})

test('#3 入退室で票を破棄、旧票を拒否、全員棄権時は投票前の自由お題を維持', async t => {
  const {call, open, join} = await votingLobby(t, 1)
  await call(0, '/ballot', {game:1}, 409)
  await join()
  const old = await open()
  await call(1, '/vote', {game:1, ballot:old, id:1})
  await join()
  assert.ok(!(await call(0)).ballot)
  const second = await open()
  await call(1, '/vote', {game:1, ballot:old, id:3}, 409)
  await call(1, '/vote', {game:1, ballot:second, id:1})
  await call(1, '/leave', {game:1})
  assert.ok(!(await call(2)).ballot)
  await call(0, '/theme', {game:1, keyword:'夕暮れ'})
  const before = await call(0)
  await open()
  t.mock.timers.tick(20_000)
  const after = await call(2)
  assert.deepEqual(after.ballot.result, {winner:null, counts:[0,0,0,0,0,0,0]})
  assert.deepEqual(after.theme, before.theme)
})

test('#3 次話の投票は全員の継続後に開始し、確定しても前作の指示と絵を保持', async t => {
  const {call} = await startThree(t)
  const png = drawing(18)
  for (let i = 0; i < 3; i++) await call(i, '/submit', {game:1, round:1, png})
  t.mock.timers.tick(1600 + 3*3600)
  const before = await call(0)
  await call(0, '/continue', {game:1})
  await call(0, '/ballot', {game:1}, 409)
  for (const seat of [1,2]) await call(seat, '/continue', {game:1})
  await call(0, '/ballot', {game:1})
  const ballot = (await call(2)).ballot.id
  await call(2, '/vote', {game:1, ballot, id:4})
  t.mock.timers.tick(20_000)
  const after = await call(1)
  assert.deepEqual(after.nextTheme, before.themes[4])
  assert.deepEqual(after.theme, before.theme)
  assert.deepEqual(after.prompts, before.prompts)
  assert.equal((await call(1, '/panel/0?game=1')).png, png)
  await call(0, '/start', {game:1, ballot})
  const next = await call(2)
  assert.equal(next.game, 2)
  assert.deepEqual(next.theme, before.themes[4])
  await call(2, '/vote', {game:1, ballot, id:5}, 409)
})

test('#3 締切ちょうどの参加でも先に集計し、締切前なら投票を取り消す', async t => {
  const {call, open, join} = await votingLobby(t, 2)
  const before = await call(0)
  const first = await open()
  await call(1, '/vote', {game:1, ballot:first, id:3})
  t.mock.timers.tick(19_999)
  await join()
  assert.deepEqual((await call(2)).theme, before.theme)
  const second = await open()
  await call(1, '/vote', {game:1, ballot:second, id:3})
  t.mock.timers.tick(20_000)
  await join()
  const after = await call(3)
  assert.deepEqual(after.theme, before.themes[3])
  assert.equal(after.ballot, undefined)
})

test('#3 切り戻し中に旧Workerが席を変更したら再配備後に票を引き継がない', async t => {
  const {call, open, ctx} = await votingLobby(t, 2)
  const ballot = await open()
  await call(1, '/vote', {game:1, ballot, id:4})
  const state = JSON.parse(ctx.db.prepare('SELECT data FROM room').get().data)
  // Model the previous version's save after a leave and a new join.
  state.seats[1] = {name:'新しい客', token:'replacement'}
  state.version += 2
  ctx.db.prepare('UPDATE room SET data = ?').run(JSON.stringify(state))
  ctx.instance = null
  t.mock.timers.tick(20_000)
  const after = await call(0)
  assert.equal(after.ballot, undefined)
  assert.deepEqual(after.theme, after.themes[0])
  assert.equal(after.players[1], '新しい客')
  await call(0, '/vote', {game:1, ballot, id:1}, 409)
})

test('#3 旧Workerで作画が始まり、再配備直後に締切を処理しても古い投票は復活しない', async t => {
  const {call, ctx} = await startThree(t)
  const state = JSON.parse(ctx.db.prepare('SELECT data FROM room').get().data)
  state.ballot = {id:1, roomVersion:state.version-1, until:Date.now(), votes:[4,4,4], result:null}
  ctx.db.prepare('UPDATE room SET data = ?').run(JSON.stringify(state))
  ctx.instance = null
  t.mock.timers.tick(125_000)
  const after = await call(0)
  assert.equal(after.phase, 'show')
  assert.equal(after.ballot, undefined)
  assert.deepEqual(after.nextTheme, after.theme)
})

test('#7 準備後に切断した席は保持し、再起動後も開始前に準備を解除する。票は有効', async t => {
  const {call, open, ctx} = await votingLobby(t, 2)
  for (const seat of [0,1]) await call(seat, '/ready', {ready:true})
  const ballot = await open()
  await call(1, '/vote', {game:1, ballot, id:3})
  t.mock.timers.tick(29_999)
  const before = await call(0)
  assert.deepEqual(before.ready, [true,true])
  ctx.instance = null
  t.mock.timers.tick(1)
  await call(0, '/start', {game:1, ballot}, 409)
  const after = await call(0)
  assert.deepEqual(after.away, [false,true])
  assert.deepEqual(after.ready, [true,false])
  assert.deepEqual(after.players, before.players)
  assert.equal(after.ballot.result.winner, 3)
  assert.ok(after.version > before.version)
  const back = await call(1)
  assert.equal(back.seat, 1)
  assert.equal(back.away, undefined)
  assert.deepEqual(back.ready, [true,false])
  await call(0, '/start', {game:1, ballot}, 409)
  await call(1, '/ready', {ready:true})
  await call(0, '/start', {game:1, ballot})
  assert.equal((await call(1)).phase, 'reading')
})

test('#7 短い切断は準備維持。通信だけなら版を進めず、猶予後の本人の復帰では未準備', async t => {
  const {call} = await votingLobby(t, 2)
  await call(1, '/ready', {ready:true})
  const before = await call(1)
  t.mock.timers.tick(21_000)
  assert.deepEqual(await call(1), before)
  t.mock.timers.tick(29_999)
  assert.deepEqual(await call(0).then(v => v.ready), [false,true])
  t.mock.timers.tick(5_001)
  assert.deepEqual((await call(1)).ready, [false,false])
})

test('#7 旧版の準備済み席には初回アクセス時から猶予を設ける', async t => {
  const {call, ctx} = await votingLobby(t, 2)
  const old = JSON.parse(ctx.db.prepare('SELECT data FROM room').get().data)
  old.ready = [true,true]
  ctx.db.prepare('UPDATE room SET data = ?').run(JSON.stringify(old))
  t.mock.timers.tick(60_000)
  assert.deepEqual((await call(0)).ready, old.ready)
  t.mock.timers.tick(20_000)
  await call(0)
  t.mock.timers.tick(15_000)
  assert.deepEqual((await call(0)).ready, [true,false])
})

test('#7 次話への参加が期限切れなら結果に戻り、再参加まで開始不可。前作と投票は残る', async t => {
  const {call, ctx} = await startThree(t)
  const png = drawing(23)
  for (let i = 0; i < 3; i++) await call(i, '/submit', {game:1, round:1, png})
  t.mock.timers.tick(1600 + 3*3600)
  const before = await call(0)
  for (let i = 0; i < 3; i++) await call(i, '/continue', {game:1})
  await call(0, '/ballot', {game:1})
  const ballot = (await call(0)).ballot.id
  await call(1, '/vote', {game:1, ballot, id:2})
  t.mock.timers.tick(20_000)
  await call(0)
  await call(2)
  ctx.instance = null
  t.mock.timers.tick(15_000)
  await call(0, '/start', {game:1, ballot}, 409)
  const waiting = await call(2)
  assert.deepEqual(waiting.away, [false,true,false])
  const back = await call(1)
  assert.equal(back.phase, 'show')
  assert.equal(back.showDone, true)
  assert.deepEqual(back.continuing, [true,false,true])
  assert.deepEqual(back.players, before.players)
  assert.deepEqual(back.prompts, before.prompts)
  assert.deepEqual(back.theme, before.theme)
  assert.equal(back.ballot.result.winner, 2)
  assert.equal((await call(1, '/panel/0?game=1')).png, png)
  await call(0, '/start', {game:1, ballot}, 409)
  await call(1, '/continue', {game:1})
  await call(0, '/start', {game:1, ballot})
  const next = await call(1)
  assert.equal(next.game, 2)
  assert.deepEqual(next.theme, before.themes[2])
})

test('作画は標準120秒、開始前に主催者が90秒を選択可能。読解と作画中は変更不可', async t => {
  const {request} = setup(t)
  const h = await request('', null, {name:'作家'})
  const p = '/' + h.room
  const guest = await request(p + '/join', null, {name:'客',invite:h.invite})
  assert.equal((await request(p, h.token)).seconds, 120)
  await request(p + '/duration', guest.token, {seconds:90}, 403)
  for (const seconds of [150,180,0,'90']) await request(p + '/duration', h.token, {seconds}, 400)
  await request(p + '/duration', h.token, {seconds:90})
  assert.equal((await request(p, guest.token)).seconds, 90)
  for (const token of [guest.token,h.token]) await request(p + '/ready', token, {ready:true})
  const start = Date.now()
  await request(p + '/start', h.token, {})
  await request(p + '/duration', h.token, {seconds:120}, 409)
  t.mock.timers.tick(10_000)
  await request(p + '/duration', h.token, {seconds:120}, 409)
  assert.equal((await request(p, guest.token)).deadline, start + 100_000)
  t.mock.timers.tick(95_000)
  assert.equal((await request(p, guest.token)).deadline, Date.now() + 90_000)
})

test('満席時の同一入室再試行・移動URLの単回性と5分期限・旧端末失効・票の維持',async t=>{
  const {request}=setup(t)
  const h=await request('',null,{name:'先生'})
  const p='/'+h.room
  const join={name:'先生',invite:h.invite,joinKey:crypto.randomUUID()}
  const a=await request(p+'/join',null,join)
  for (const name of ['B','C']) await request(p+'/join',null,{name,invite:h.invite})
  assert.equal((await request(p+'/join',null,join)).token,a.token)
  await request(p+'/join',null,{name:'先生',invite:h.invite},409)
  await request(p+'/ready',h.token,{ready:true})
  await request(p+'/ballot',h.token,{})
  const ballot=(await request(p,h.token)).ballot.id
  await request(p+'/vote',h.token,{ballot,id:2})
  const {transfer}=await request(p+'/transfer',h.token,{})
  const dest=await request(p+'/claim',null,{key:transfer.key})
  assert.equal(dest.invite,h.invite)
  await request(p,h.token,undefined,401)
  await request(p+'/claim',null,{key:transfer.key},409)
  const view=await request(p,dest.token)
  assert.equal(view.players.length,4)
  assert.equal(view.seat,0)
  assert.equal(view.ready[0],false)
  assert.equal(view.ballot.mine,2)
  const exp=await request(p+'/transfer',a.token,{})
  t.mock.timers.tick(300000)
  await request(p+'/claim',null,{key:exp.transfer.key},409)
  assert.equal((await request(p,a.token)).seat,1)
})

test('2分後に先頭の参加者が主催者を引継ぎ、復帰済みの席を古い操作で解放できない', async t=>{
  const {call}=await votingLobby(t,3)
  t.mock.timers.tick(119999)
  assert.ok(!(await call(1)).release.some(Boolean))
  t.mock.timers.tick(1)
  const offer=await call(1)
  assert.ok(offer.release[0])
  await call(2,'/release',{id:offer.release[0],game:1},403)
  await call(1,'/release',{id:offer.release[0],game:1})
  await call(0,'',undefined,401)
  assert.equal((await call(1)).seat,0)
  t.mock.timers.tick(120000)
  const target=(await call(1)).release[1]
  await call(2)
  await call(1,'/release',{game:1,id:target},409)
  assert.equal((await call(1)).players.length,2)
})

test('全席の抽選結果、10秒の私的指示と120秒の共通締切。自由お題を含む投票と3話の持ち回り',async t=>{
  const {call,ctx}=await votingLobby(t,3)
  const roles=[[],[],[]]
  for(const game of [1,2,3]){
    const previous = Math.max(1,game-1)
    const keyword=game===2?'回転寿司':'月面書店'
    for(const seat of [0,1,2]) await call(seat,game===1?'/ready':'/continue',{game:previous,ready:true})
    await call(0,'/length',{game:previous,panelCount:3})
    await call(0,'/theme',{game:previous,keyword})
    await call(0,'/ballot',{game:previous})
    const {ballot,themes}=await call(0)
    assert.equal(themes.length,7)
    for(const seat of [0,1,2]) await call(seat,'/vote',{game:previous,ballot:ballot.id,id:seat?6:0})
    await call(1,'/vote',{game:previous,ballot:ballot.id,id:0},409)
    assert.equal((await call(2)).ballot.result.winner,6)
    await call(0,'/start',{game:previous,ballot:ballot.id})
    if(game===1){
      const views=await Promise.all([0,1,2].map(i=>call(i)))
      for(const v of views){
        assert.equal(v.readUntil,Date.now()+10000)
        assert.equal(v.deadline,null)
        for(const other of views) if(v!==other) assert.ok(!JSON.stringify(v).includes(other.prompt))
      }
      t.mock.timers.tick(9999)
      ctx.instance=null
      for(const suffix of ['/draft','/submit','/auto']) await call(1,suffix,{game,round:1},409)
      assert.deepEqual(await call(2),views[2])
      t.mock.timers.tick(1)
    }
    for(const seat of [0,1,2]){
      const v=await call(seat)
      assert.equal(v.deadline,Date.now()+120000)
      assert.ok(v.prompt.includes(keyword))
      assert.ok(v.prompt.includes(game===2?'星形の鍵':'赤い封筒'))
      roles[seat].push(v.role)
      await call(seat,'/submit',{game,round:1,png:drawing(seat+1)})
    }
    t.mock.timers.tick(12400)
  }
  for(const row of roles) assert.deepEqual(new Set(row),new Set('序破急'))
})

test('匿名名と同じペンネームでも、掲載した作者は本人の席アイコンになる',async t=>{
  const {request}=setup(t)
  const h=await request('',null,{name:'作者1'})
  const p='/'+h.room
  const tokens=[h.token]
  for(const name of ['B','作者3']) tokens.push((await request(p+'/join',null,{name,invite:h.invite})).token)
  const call=(i,url='',body,status)=>request(p+url,tokens[i],body,status)
  await call(1,'/profile',{name:'秘密の名前',named:false})
  for(const i of [0,1,2]) await call(i,'/ready',{ready:true})
  await call(0,'/length',{panelCount:3})
  await call(0,'/start',{})
  t.mock.timers.tick(10000)
  for(const i of [0,1,2]) await call(i,'/submit',{round:1,png:drawing(i+1)})
  t.mock.timers.tick(12400)
  const view=await call(1)
  assert.deepEqual(view.credits,['作者1','作者2','作者3'])
  assert.deepEqual(view.artists,[0,null,2])
  await call(1,'/depart',{})
  assert.deepEqual((await call(2)).artists,[0,null,2], '退出しても変わらない')
  // The next game rotates the order, and the record follows it.
  for(const i of [0,2]) await call(i,'/continue',{})
  await call(0,'/length',{panelCount:4})
  await call(0,'/start',{})
  for(const round of [1,2]) for(const i of [0,2]) await call(i,'/submit',{game:2,round,png:drawing(i+1)})
  t.mock.timers.tick(30000)
  const next=await call(0)
  assert.deepEqual(next.artists,[0,1,0,1])
  assert.deepEqual(next.credits,['作者1','作者3','作者1','作者3'])
})

test('退出で席が詰まっても、前の作品と次の作品の席アイコンは各作品の開始時の席になる',async t=>{
  const {rooms,request}=setup(t)
  const h=await request('',null,{name:'A'})
  const p='/'+h.room
  const tokens=[h.token]
  for(const name of ['B','作者3','D']) tokens.push((await request(p+'/join',null,{name,invite:h.invite})).token)
  const call=(i,url='',body,status)=>request(p+url,tokens[i],body,status)
  await call(3,'/profile',{name:'D',named:false})
  for(const i of [0,1,2,3]) await call(i,'/ready',{ready:true})
  await call(0,'/start',{})
  t.mock.timers.tick(10000)
  for(const i of [0,1,2,3]) await call(i,'/submit',{round:1,png:drawing(i+1)})
  await call(1,'/depart',{},409) // 上映が終わるまで退出できない
  t.mock.timers.tick(16000)
  await call(1,'/depart',{})
  const first=await call(2)
  assert.deepEqual(first.credits,['A','B','作者3','作者4'])
  assert.deepEqual(first.artists,[0,1,2,null], '席が詰まっても前の作品は変わらない')

  // Now 作者3 sits in seat 1 and hidden D in seat 2, so D is credited as 作者3 too.
  const play=async game=>{
    for(const round of [1,2]) for(const i of [0,2,3])
      await call(i,'/submit',{game,round,png:drawing(i+1)})
    t.mock.timers.tick(30000)
    return call(0)
  }
  for(const i of [0,2,3]) await call(i,'/continue',{})
  await call(0,'/start',{})
  const second=await play(2)
  assert.deepEqual(second.credits,['A','作者3','作者3','A','作者3','作者3'])
  assert.deepEqual(second.artists,[0,1,null,0,1,null], '同じ表示でも担当者ごとに分かれる')

  // A rolled-back Worker starts a game without touching the record of the last one.
  const [ctx]=rooms.values()
  const read=()=>JSON.parse(ctx.db.prepare('SELECT data FROM room').get().data)
  const write=state=>ctx.db.prepare('UPDATE room SET data = ?').run(JSON.stringify(state))
  const saved=read()
  write({...saved, artists:{game:1, seats:[2,2,2,2,2,2]}})
  assert.deepEqual((await call(0)).artists,[0,1,null,0,1,null], '前の作品の記録は使わない')
  write(saved)

  // Changing the choice takes a new lobby, and the next work follows it.
  for(const i of [0,2,3]) await call(i,'/continue',{game:2})
  await call(0,'/recruit',{game:2})
  await call(2,'/profile',{game:3,name:'作者3',named:false})
  for(const i of [0,2,3]) await call(i,'/ready',{game:3,ready:true})
  await call(0,'/start',{game:3})
  const third=await play(3)
  assert.deepEqual(third.artists,[0,null,null,0,null,null])
})

test('4→3→2人の続行・匿名作者の固定・保存中の保護・募集後の旧画像と指示の遮断',async t=>{
  const {request}=setup(t)
  const h=await request('',null,{name:'A'})
  const p='/'+h.room
  const tokens=[h.token]
  for(const name of ['B','C','D']) tokens.push((await request(p+'/join',null,{name,invite:h.invite})).token)
  const call=(i,url='',body,status)=>request(p+url,tokens[i],body,status)
  await call(1,'/profile',{name:'秘密の名前',named:false})
  for(const i of [0,1,2,3]) await call(i,'/ready',{ready:true})
  await call(0,'/start',{})
  t.mock.timers.tick(10000)
  for(const i of [0,1,2,3]) await call(i,'/submit',{round:1,png:drawing(i+1)})
  t.mock.timers.tick(16000)
  const credits=['A','作者2','C','D']
  assert.deepEqual((await call(1)).credits,credits)
  assert.deepEqual((await call(1)).artists,[0,null,2,3], '匿名の作者は席の絵柄も送らない')
  await call(1,'/saving',{active:true})
  await call(0,'/end',{},409)
  await call(1,'/continue',{},409)
  await call(2,'/depart',{})
  await call(2,'',undefined,401)
  assert.deepEqual((await call(3)).credits,credits)
  assert.deepEqual((await call(3)).artists,[0,null,2,3], '退出で席が詰まっても作品の絵柄は変わらない')
  assert.deepEqual((await call(3)).players,credits, '旧タブの上映でも匿名と退出者の作者順を保持')
  await call(1,'/saving',{active:false})
  for(const i of [0,1,3]) await call(i,'/continue',{})
  await call(0,'/length',{panelCount:3})
  await call(0,'/start',{})
  assert.equal((await call(3)).role,'急')
  for(const i of [0,1,3]) await call(i,'/submit',{game:2,round:1,png:drawing(i+1)})
  t.mock.timers.tick(12400)
  await call(0,'/depart',{game:2})
  assert.equal((await call(1)).seat,0)
  await call(1,'/continue',{game:2})
  await call(1,'/recruit',{game:2},409)
  await call(3,'/continue',{game:2})
  await call(1,'/recruit',{game:2})
  const guest=await request(p+'/join',null,{name:'new',invite:h.invite})
  const view=await request(p,guest.token)
  assert.deepEqual(view.players,['秘密の名前','D','new'])
  assert.deepEqual(view.panels,[])
  assert.equal(view.prompts,undefined)
  await request(p+'/panel/0?game=2',guest.token,undefined,409)
})

test('番号と招待の最終席を直列化し、作成10件・番号20件を独立制限、60秒後復旧',async t=>{
  const {request,rooms,ROOM}=setup(t)
  const dir=ROOM.newUniqueId()
  ROOM.idFromName=name=>name==='mangaka-directory-v1'?dir:name
  const h=await request('',null,{name:'A'})
  const p='/'+h.room
  const {number}=await request(p,h.token)
  assert.match(number,/^\d{8}$/)
  for(const name of ['B','C']) await request(p+'/join',null,{name,invite:h.invite})
  const post=(path,body)=>worker.fetch(new Request('http://localhost/api/'+path,{method:'POST',body:JSON.stringify(body)}),{ROOM})
  const pair=await Promise.all([post('number',{name:'D',number}),post('rooms'+p+'/join',{name:'E',invite:h.invite})])
  assert.deepEqual(pair.map(r=>r.status).sort(),[200,409])
  for(let i=1;i<10;i++) await request('',null,{name:'R'})
  const count=rooms.size
  await request('',null,{name:'R'},429)
  assert.equal(rooms.size,count)
  for(let i=1;i<20;i++) assert.equal((await post('number',{name:'X',number})).status,409)
  assert.equal((await post('number',{name:'X',number})).status,429)
  assert.equal((await request(p,h.token)).players.length,4)
  t.mock.timers.tick(60000)
  await request('',null,{name:'R'})
  assert.equal((await post('number',{name:'X',number})).status,409)
})

test('席の引き継ぎは応答を失っても同じ端末から再試行できる', async t => {
  const {request} = setup(t)
  const host = await request('', null, {name:'A'})
  const path = '/' + host.room
  const {transfer} = await request(path + '/transfer', host.token, {game:1})
  const first = await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'})
  await request(path, host.token, undefined, 401)
  // 応答が届かなかった想定で、同じ試行をもう一度送る。
  assert.deepEqual(await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'}), first)
  await request(path + '/claim', null, {key:transfer.key, attempt:'other'}, 409)
  await request(path + '/claim', null, {key:transfer.key}, 409)
  // 受け取ったトークンを使った後は、移動キーでは取り出せない。
  await request(path, first.token)
  await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'}, 409)
})

test('席の引き継ぎの再試行は移動URLの期限で打ち切る', async t => {
  const {request} = setup(t)
  const host = await request('', null, {name:'A'})
  const path = '/' + host.room
  const {transfer} = await request(path + '/transfer', host.token, {game:1})
  await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'})
  t.mock.timers.tick(300000)
  await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'}, 409)
})

test('期限ぎりぎりの引き継ぎも再試行できる', async t => {
  const {request} = setup(t)
  const host = await request('', null, {name:'A'})
  const path = '/' + host.room
  const {transfer} = await request(path + '/transfer', host.token, {game:1})
  t.mock.timers.tick(299000)
  const first = await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'})
  t.mock.timers.tick(60000)
  assert.deepEqual(await request(path + '/claim', null, {key:transfer.key, attempt:'dest-1'}), first)
})

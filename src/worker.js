import { panelOptions, planPanels } from './panel-plan.mjs'

// The number testers see. Raise it (with package.json) for every release, and
// record the commit and Worker version it went out as in docs/deployment.md.
const release = '0.0.7'

const reactions = ['👍','👏','😆']
const presets = [
  {art:'⚔️', title:'遅刻寸前の勇者', sub:'魔王戦の集合時間に大寝坊！', prompts:[
    '大事な決戦の朝に大寝坊して飛び起きる勇者を描いてください',
    'ありえない移動手段で街を爆走する勇者を描いてください',
    '現場に着いたら既に予想外の事態になっていたオチを描いてください'
  ], prompts4:[
    "目覚まし時計を見て絶望しながらベッドから飛び起きる勇者を描いてください",
    "伝説の装備ではなく『ありえない乗り物やパン咥えダッシュ』で爆走する勇者を描いてください",
    "曲がり角で『まさかの魔王や宿敵』とぶつかりそうになる瞬間を描いてください",
    "魔王城に着いたものの『魔王も寝坊でパジャマ姿／定休日』など力が抜けるオチを描いてください"
  ], prompts6:[
    "朝寝坊して顔面蒼白で飛び起きる勇者を描いてください",
    "慌てすぎて剣の代わりに変な日用品を持って家を出る勇者を描いてください",
    "街中をとんでもない移動手段で爆走するシーンを描いてください",
    "目の前に巨大なモンスターや障害物が立ちはだかるシーンを描いてください",
    "無理やりすぎる方法でその障害を突破する瞬間を描いてください",
    "ようやく魔王の前に着いたのに力が抜ける衝撃のオチを描いてください"
  ]},
  {art:'👽', title:'絶対にバレてはいけない宇宙人', sub:'完璧な地球人になりきれ！', prompts:[
    '完璧な地球人に変装したつもりで街を歩く宇宙人を描いてください',
    'うっかり超能力や触角が出てしまい大慌てでごまかす場面を描いてください',
    '見ていた地球人の予想外すぎるリアクションで締めてください'
  ], prompts4:[
    "学校や職場に『明らかに怪しい変装』で溶け込もうとしている宇宙人を描いてください",
    "ランチ中にうっかり地球人ではありえない行動をしてしまう場面を描いてください",
    "周りの人に決定的な瞬間を見られて苦しい言い訳でごまかすシーンを描いてください",
    "実は周りも全員宇宙人だった（または意外な理由で許される）オチを描いてください"
  ], prompts6:[
    "鏡の前で地球人への変装チェックをする宇宙人を描いてください",
    "教室やオフィスで微妙に浮いている様子を描いてください",
    "くしゃみの拍子に触角や宇宙アイテムが飛び出る瞬間を描いてください",
    "苦しすぎる言い訳で必死にごまかすシーンを描いてください",
    "窓の外から迎えのUFOが乱入してくる場面を描いてください",
    "すべてが丸く収まる衝撃のラストを描いてください"
  ]},
  {art:'🍜', title:'注文の多すぎるラーメン屋', sub:'呪文のようなコールを乗り越えろ！', prompts:[
    '気迫がすごすぎる店主のラーメン屋で注文に挑む客を描いてください',
    '常識外れのトッピングが乗った一杯が『ドン！』と置かれる場面を描いてください',
    '食べた直後のまさかの結末を描いてください'
  ], prompts4:[
    "ものすごく強面で迫力満点のラーメン店主がお客を迎える場面を描いてください",
    "店内にとんでもなく細かくて謎な『独自ルール』の貼り紙がある場面を描いてください",
    "緊張しながら注文した結果、想像とまったく違う超巨大ラーメンが出てくる瞬間を描いてください",
    "一口食べた客（または店主）の予想外のリアクションでオチをつけてください"
  ], prompts6:[
    "お腹を空かせた客が怪しげな名店ラーメンの暖簾をくぐる場面を描いてください",
    "眼光鋭い店主から謎のルールを突きつけられる場面を描いてください",
    "店主がラーメン作りとは思えない必殺技で湯切りするシーンを描いてください",
    "器の中からとんでもない具材がそびえ立つラーメンが登場する場面を描いてください",
    "恐る恐る一口食べた瞬間に脳内に稲妻が走るシーンを描いてください",
    "会計時または退店時のまさかのオチを描いてください"
  ]},
  {art:'🐱', title:'猫に支配された学校', sub:'校則第一条：ちゅーるを献上せよ', prompts:[
    '学校の校長先生がボス猫になってしまった朝礼シーンを描いてください',
    '猫ならではの無茶苦茶な授業に生徒が全力で付き合う場面を描いてください',
    'おやつ1つで学校中が平和になるオチを描いてください'
  ], prompts4:[
    "朝の教室に入ったら教壇の上に王冠をかぶったボス猫が座っている場面を描いてください",
    "授業の内容や校則がすべて『猫さま基準』になっていて生徒が振り回される場面を描いてください",
    "うっかり猫校長を怒らせてしまい、肉球パンチや猫軍団に囲まれるピンチを描いてください",
    "おやつ1本であっさり全員ゴロゴロ骨抜きになるオチを描いてください"
  ], prompts6:[
    "校門で風紀委員の猫たちに持ち物検査される生徒を描いてください",
    "校長先生の代わりに王冠猫が朝礼で「ニャー」と訓示する場面を描いてください",
    "授業中に巨大ねこじゃらしタイムが始まるシーンを描いてください",
    "生徒がうっかり猫のしっぽを踏んでしまい緊急事態になる場面を描いてください",
    "伝説の高級おやつを取り出して起死回生の交渉をするシーンを描いてください",
    "最後は人間も猫もみんなで丸くなって昼寝してしまう平和なオチを描いてください"
  ]},
  {art:'👻', title:'透明人間になった初日', sub:'誰にも見えない！…はずだったのに', prompts:[
    '朝起きたら透明人間になっていた衝撃の瞬間を描いてください',
    '調子に乗って街を歩いていたらまさかの方法で姿が浮き出る場面を描いてください',
    '周囲にバレた瞬間の気まずすぎるオチを描いてください'
  ], prompts4:[
    "朝起きて鏡を見たら自分が透明人間になっていて大喜び（または驚愕）する場面を描いてください",
    "服やメガネだけ宙に浮いた状態で街に出てイタズラや潜入を試みるシーンを描いてください",
    "犬に吠えられる・粉をかぶるなど『うっかり姿がバレかける』大ピンチを描いてください",
    "まさかの理由で最初から普通にバレていたオチを描いてください"
  ], prompts6:[
    "目覚めたら自分の体が消えていることに気づく朝を描いてください",
    "学ランやメガネだけ宙に浮いた状態で登校する場面を描いてください",
    "誰にも気づかれないと思って変なポーズで踊り出すシーンを描いてください",
    "上から小麦粉や雨が降ってきてシルエットがくっきり浮き出る瞬間を描いてください",
    "周りの人と目が合って気まずい沈黙が流れる場面を描いてください",
    "予想外のオチで透明人間ライフが幕を閉じるラストを描いてください"
  ]},
  {art:'🤖', title:'最強のラスボスがコンビニバイト', sub:'世界征服より先にレジ打ちマスター！', prompts:[
    'コンビニのエプロン姿でレジに立つ威圧感すごいラスボスを描いてください',
    '魔法パワーで品出しや温めを超高速でこなす場面を描いてください',
    '街一番の愛され店員になってしまうほっこりオチを描いてください'
  ], prompts4:[
    "ツノとマントの怖すぎるラスボスが、コンビニの制服エプロン姿でレジに立つ場面を描いてください",
    "「袋はご利用か…？」を超重低音・威圧感MAXで聞いて客を震え上がらせるシーンを描いてください",
    "温め注文で暗黒魔法を使ってしまい弁当や店内がとんでもないことになる場面を描いてください",
    "実は接客が丁寧すぎて店長や常連のおばあちゃんから大人気になるオチを描いてください"
  ], prompts6:[
    "コンビニの新人バイトとして面接にやってきた魔王を描いてください",
    "小さすぎるエプロンを着けて真剣にバーコードスキャンを練習する姿を描いてください",
    "深夜に柄の悪い客が来たもののラスボスのオーラで一瞬で礼儀正しくなる場面を描いてください",
    "お弁当を魔法の炎で温めようとして暴走するシーンを描いてください",
    "店長の厳しいチェックが入ってラスボスがタジタジになる瞬間を描いてください",
    "今月の優秀バイト表彰に選ばれてドヤ顔する魔王のオチを描いてください"
  ]}
]

const card = ({art, title, sub}) => ({art, title, sub})
const themes = presets.map(card)
const roomLifetime = 24 * 60 * 60 * 1000
const route = /^\/api\/rooms(?:\/([0-9a-f]{64})(?:\/(join|leave|invite|saving|profile|transfer|claim|release|recruit|depart|ballot|vote|theme|length|duration|like|ready|start|draft|submit|auto|reveal|continue|end|panel\/[0-5]))?)?$/
const json = (data, status=200) => Response.json(data, {status, headers:{'Cache-Control':'no-store','X-Server-Time':String(Date.now())}})
const reject = status => json({error:status}, status)
const clean = (s, max) => typeof s === 'string' && s.length <= max && s.trim()

const voteMs = 20_000

// Resolve exactly once on the next authenticated request. The room expiry
// alarm stays independent, and a sleeping client cannot extend the deadline.
function closeBallot(state) {
  const ballot = state.ballot
  if (!ballot) return false
  // An older Worker can change seats or start a game during rollback.
  // Its writes advance the room version without updating the ballot.
  if (ballot.roomVersion !== state.version) {
    delete state.ballot
    return true
  }
  if (ballot.result || (Date.now() < ballot.until && ballot.votes.includes(null))) return false
  const counts = choices(state).map(() => 0)
  for (const choice of ballot.votes) if (choice !== null) counts[choice]++
  const max = Math.max(...counts)
  const top = counts.flatMap((n, id) => n === max ? [id] : [])
  const winner = max ? top[Math.floor(Math.random() * top.length)] : null
  ballot.result = {counts, winner}
  if (winner !== null) {
    if (state.phase === 'lobby') state.selected = choices(state)[winner]
    else state.next = choices(state)[winner]
  }
  return true
}

function choices(state) {
  return state.custom ? [...presets, state.custom] : presets
}
function select({id, keyword}, state) {
  if (Number.isInteger(id) && keyword === undefined) return choices(state)[id]
  const word = clean(keyword,24)
  if (!word || id !== undefined) return
  const pattern = state.lastPattern === 0 ? 1 : 0
  const prop = pattern ? '星形の鍵' : '赤い封筒'
  const beats = pattern
    ? ['主人公が鍵を拾う','鍵が光りだす','隠し扉を見つける','相棒が扉を開ける','部屋いっぱいの鍵が飛び出す','鍵を探していた小さな宇宙人がお礼をする']
    : ['主人公に封筒が届く','宛名を見て驚く','相棒と中をのぞきこむ','中身がひとりでに飛び出す','逃げる手紙を追いかける','手紙を書いた未来の自分が現れる']
  const make = order => order.map(i=>'「'+word+'」と'+prop+'を描き、'+beats[i]+'場面にしてください。')
  return {art:'✨', title:word+'の大波乱', sub:word+'と'+prop, pattern,
    prompts:make([0,3,5]), prompts4:make([0,2,3,5]), prompts6:make([0,1,2,3,4,5])}
}

// Only the outer Worker can address these internal paths. Use a named
// instance in the existing SQLite namespace, never an extra migration.
// Set both only after moderation and publication approval.
const reportEmail = ''
const listingEnabled = false && Boolean(reportEmail)
const directoryName = 'mangaka-directory-v1'
function internal(path, data) {
  return new Request('https://internal/' + path, {method:'POST', headers:{'X-Number-Join':'1'}, body:JSON.stringify(data)})
}
async function gateway(request, env) {
  const path = new URL(request.url).pathname
  const directory = env.ROOM.get(env.ROOM.idFromName(directoryName))
  const send = (op, data) => directory.fetch(internal(op, data))
  const list = path === '/api/open'
  if (list && !listingEnabled) return json({enabled:false, rooms:[]})
  const kind = list ? 'list' : path === '/api/number' ? 'number' : 'create'
  const source = request.headers.get('CF-Connecting-IP') || 'local'
  const key = env.ROOM.idFromName('quota:' + kind + ':' + source).toString()
  const allowed = await send('quota', {key, kind})
  if (!allowed.ok) return allowed
  if (list) {
    const rows = await (await send('list', {})).json()
    const rooms = await Promise.all(rows.map(async row => {
      const reply = await env.ROOM.get(env.ROOM.idFromString(row.room)).fetch(internal('summary', {}))
      return reply.ok ? reply.json() : null
    }))
    return json({enabled:true, reportEmail, rooms:rooms.filter(Boolean)})
  }
  const body = await readBody(request,4096).catch(()=>null)
  if (!clean(body?.name,16)) return reject(400)
  if (kind === 'number') {
    if (typeof body.number !== 'string' || !/^\d{8}$/.test(body.number)) return reject(400)
    const found = await send('lookup', {number:body.number})
    if (!found.ok) return reject(404)
    const {room} = await found.json()
    return env.ROOM.get(env.ROOM.idFromString(room)).fetch(internal('api/rooms/'+room+'/join', {
      ...body, invite:undefined, number:body.number
    }))
  }
  if (body.public && !listingEnabled) return reject(403)
  const id = env.ROOM.newUniqueId()
  const reserved = await send('reserve', {room:id.toString(), public:!!body.public})
  if (!reserved.ok) return reserved
  const {number} = await reserved.json()
  return env.ROOM.get(id).fetch(internal('api/rooms', {...body, number}))
}

function directoryRequest(sql, op, body) {
  const now = Date.now()
  if (op === 'quota') {
    sql.exec('CREATE TABLE IF NOT EXISTS quota (source TEXT, at INTEGER)')
    sql.exec('CREATE INDEX IF NOT EXISTS quota_time ON quota(at)')
    sql.exec('CREATE INDEX IF NOT EXISTS quota_source ON quota(source)')
    sql.exec('DELETE FROM quota WHERE at <= ?', now-60000)
    const [{n}] = sql.exec('SELECT count(*) AS n FROM quota WHERE source=?',body.key).toArray()
    if (n >= (body.kind === 'create' ? 10 : body.kind === 'number' ? 20 : 12)) return reject(429)
    sql.exec('INSERT INTO quota VALUES (?,?)',body.key,now)
    return json({ok:true})
  }
  sql.exec('CREATE TABLE IF NOT EXISTS directory (number TEXT PRIMARY KEY, room TEXT UNIQUE, listed INTEGER, expiry INTEGER)')
  sql.exec('CREATE INDEX IF NOT EXISTS directory_expiry ON directory(expiry)')
  sql.exec('DELETE FROM directory WHERE expiry <= ?', now)
  if (op === 'list') return json(sql.exec('SELECT room FROM directory WHERE listed=1 ORDER BY expiry DESC LIMIT 24').toArray())
  const [row] = op === 'lookup'
    ? sql.exec('SELECT room FROM directory WHERE number=?',body.number).toArray()
    : sql.exec('SELECT number FROM directory WHERE room=?',body.room).toArray()
  if (row) return json(row)
  if (op !== 'reserve') return reject(404)
  for (let i=0; i<32; i++) {
    const word = crypto.getRandomValues(new Uint32Array(1))[0]
    if (word >= 4200000000) continue
    const number = String(word % 100000000).padStart(8,'0')
    const rows = sql.exec('INSERT OR IGNORE INTO directory VALUES (?,?,?,?) RETURNING number',
      number,body.room,body.public ? 1 : 0,body.expiry ?? now+roomLifetime+60000).toArray()
    if (rows.length) return json({number})
  }
  return reject(503)
}

async function ensureNumber(env,stub,request,room) {
  const response = await stub.fetch(request)
  if (!response.ok) return response
  const view = await response.json()
  if (!view.number && view.phase === 'lobby') {
    const directory = env.ROOM.get(env.ROOM.idFromName(directoryName))
    const reserved = await directory.fetch(internal('reserve',{room,expiry:view.expiresAt}))
    if (reserved.ok) {
      const {number} = await reserved.json()
      await stub.fetch(internal('assign',{number}))
      view.number = number
    }
  }
  return json(view)
}

export default {
  fetch(request, env) {
    const path = new URL(request.url).pathname
    if (path === '/api/health' && request.method === 'GET') {
      // Cloudflare fills version in per deployment, so it names the build that is serving.
      const {id, timestamp} = env.VERSION ?? {}
      return json({ok:true, release, version:id ? {id, timestamp} : null})
    }
    if (path === '/api/open' && request.method === 'GET' || path === '/api/number' && request.method === 'POST' ||
        path === '/api/rooms' && request.method === 'POST' && env.ROOM.idFromName) return gateway(request, env)
    const match = route.exec(path)
    if (!match) return reject(404)
    const [, room, action] = match
    const read = room && (!action || action.startsWith('panel/') || (action === 'draft' && request.method === 'GET'))
    if (request.method !== (read ? 'GET' : 'POST')) return reject(405)
    let id
    try {
      id = room ? env.ROOM.idFromString(room) : env.ROOM.newUniqueId()
    } catch {
      return reject(404)
    }
    // Clients cannot supply the internal number-join marker.
    if (action === 'join') {
      const headers = new Headers(request.headers)
      headers.delete('X-Number-Join')
      return env.ROOM.get(id).fetch(new Request(request,{headers}))
    }
    const stub = env.ROOM.get(id)
    if (!action && room && env.ROOM.idFromName) return ensureNumber(env,stub,request,room)
    return stub.fetch(request)
  }
}

export class Room {
  constructor(ctx) {
    this.id = ctx.id.toString()
    this.storage = ctx.storage
    this.sql = ctx.storage.sql
    // A request with an old invitation must not recreate storage after deleteAll().
    this.hasTable = this.sql.exec("SELECT 1 FROM sqlite_master WHERE type='table' AND name='room'").toArray().length > 0
  }

  readRoom() {
    if (!this.hasTable) return
    const [row] = this.sql.exec('SELECT data FROM room WHERE id = 1').toArray()
    return row && JSON.parse(row.data)
  }

  async alarm() {
    const state = this.readRoom()
    // Older rooms have no known creation time. Leave them for explicit migration.
    if (!Number.isSafeInteger(state?.expiresAt)) return
    if (Date.now() < state.expiresAt) return this.storage.setAlarm(state.expiresAt)
    await this.storage.deleteAll()
    this.hasTable = false
  }

  save(state, visible = true) {
    if (visible) state.version++
    if (state.ballot) state.ballot.roomVersion = state.version
    this.sql.exec('INSERT OR REPLACE INTO room VALUES (1, ?)', JSON.stringify(state))
  }

  checkReady(state, seat) {
    if (state.phase !== 'lobby' && !showFinished(state)) return
    const flags = state.phase === 'lobby' ? state.ready : state.continuing
    // Round up for 30–35 seconds of grace and at most one heartbeat write
    // per seat per five seconds. A hidden tab stops polling. Never let a
    // returning poll restore expired consent or remove a seat or its vote.
    const now = Date.now()
    const until = Math.ceil(now / 5000) * 5000 + 30_000
    let changed = false
    let renewed = false
    state.seats.forEach((player, i) => {
      if (state.phase === 'lobby') {
        if (!player.id) { player.id = crypto.randomUUID(); renewed = true }
        if (player.lastSeen == null || (i === seat && now > player.lastSeen)) {
          player.lastSeen = until - 30_000
          renewed = true
        }
        const stale = i !== seat && now - player.lastSeen >= 120000
        if (!!player.stale !== stale) { player.stale = stale; changed = true }
      }
      if (flags[i] && player.readyUntil <= now) {
        flags[i] = false
        delete player.readyUntil
        player.away = true
        changed = true
      }
      if (i === seat && player.away) {
        delete player.away
        changed = true
      }
      // Older rooms get one full grace period on their first access.
      if (flags[i] && (i === seat || player.readyUntil == null) && player.readyUntil !== until) {
        player.readyUntil = until
        renewed = true
      }
    })
    if (changed || renewed) this.save(state, changed)
  }

  image(index, extraHeaders = {}) {
    const [row] = this.sql.exec('SELECT png FROM panels WHERE id = ?', index).toArray()
    if (!row) return reject(404)
    return new Response(row.png, {headers:{
      'Content-Type':'image/png', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', ...extraHeaders
    }})
  }

  async fetch(request) {
    const url = new URL(request.url)
    if (/^\/(quota|list|lookup|reserve)$/.test(url.pathname))
      return directoryRequest(this.sql, url.pathname.slice(1), await request.json())
    if (url.pathname === '/assign') {
      const {number} = await request.json()
      const state = this.readRoom()
      if (!state || state.number || state.expiresAt <= Date.now()) return reject(409)
      state.number = number
      this.save(state,false)
      return json({ok:true})
    }
    if (url.pathname === '/summary') {
      const s = this.readRoom()
      if (!s?.public || s.phase !== 'lobby' || !s.seats.length || s.seats.length >= 4 || Date.now() >= s.expiresAt) return reject(404)
      return json({number:s.number, count:s.seats.length, elapsed:Date.now()-s.opened})
    }
    const [, room, action] = route.exec(url.pathname)
    const writesPanel = action === 'submit' || action === 'draft' || action === 'auto'
    let body = {}
    if (request.method === 'POST') {
      const limit = writesPanel ? 1_400_000 : 4096
      if (Number(request.headers.get('content-length')) > limit) return reject(413)
      body = await readBody(request, limit).catch(() => null)
      if (!body || typeof body !== 'object' || Array.isArray(body)) return reject(400)
    }

    // Existing rooms are read, checked and written without yielding. Data from
    // pre-trial room formats must never be reinterpreted as active sessions.
    let state = this.readRoom()
    if (room && (!state?.phase || !Number.isSafeInteger(state.expiresAt) || Date.now() >= state.expiresAt)) return reject(404)
    let reply = {}
    if (!room || action === 'join') {
      const name = clean(body.name, 16)
      if (!name) return reject(400)
      if (!room) {
        if (state) return reject(409)
        const expiresAt = Date.now() + roomLifetime
        await this.storage.setAlarm(expiresAt)
        this.sql.exec('CREATE TABLE IF NOT EXISTS room (id INTEGER PRIMARY KEY, data TEXT NOT NULL)')
        this.sql.exec('CREATE TABLE IF NOT EXISTS panels (id INTEGER PRIMARY KEY, png BLOB NOT NULL)')
        this.hasTable = true
        state = {
          expiresAt, invite:crypto.randomUUID(), seats:[], selected:presets[0], deadline:null, version:0,
          game:1, seconds:120, number:body.number, public:!!body.public, opened:Date.now(), ready:[], continuing:[], panelCount:null, phase:'lobby', round:1, submitted:[], panels:[], revealed:0
        }
        reply = {room:this.id, invite:state.invite}
      } else {
        if (body.invite !== state.invite && !(request.headers.get('X-Number-Join') === '1' && state.number && body.number === state.number)) return reject(403)
        if (state.public && (!clean(body.device,64) || state.banned?.includes(body.device))) return reject(403)
        if (body.joinKey && state.seats.some(p=>p.joinKey === body.joinKey)) {
          const same = state.seats.find(p=>p.joinKey === body.joinKey)
          return json({token:same.token,room:this.id,expiresAt:state.expiresAt})
        }
        if (state.seats.length >= 4 || state.phase !== 'lobby') return reject(409)
        // A join can be the first request after the deadline, just like a poll.
        closeBallot(state)
      }
      // Membership changes invalidate the electorate and any in-flight requests.
      delete state.ballot
      reply.token = crypto.randomUUID()
      reply.room = this.id
      reply.expiresAt = state.expiresAt
      state.seats.push({name, token:reply.token, id:crypto.randomUUID(), named:body.named !== false,
        joinKey:clean(body.joinKey,64) || undefined, device:clean(body.device,64) || undefined, lastSeen:Date.now()})
      state.ready = state.seats.map(()=>false)
      for (const player of state.seats) delete player.readyUntil
      state.rotation = 0
      state.continuing.push(false)
      state.submitted.push(false)
      state.panelCount = lobbyLength(state)
    } else {
      if (action === 'claim') {
        const attempt = clean(body.attempt,64)
        const moved = p => json({room:this.id, token:p.token, expiresAt:state.expiresAt,
          invite:state.seats.indexOf(p)===0 ? state.invite : undefined})
        // The response can be lost after the old token is revoked: the same
        // destination gets the same token again until it first uses it.
        const retried = attempt && state.seats.find(p=>p.claimed && p.claimed.key === body.key &&
          p.claimed.attempt === attempt && p.claimed.until > Date.now())
        if (retried) return moved(retried)
        const player = state.seats.find(p=>p.transfer && p.transfer.key === body.key)
        if (!player || state.phase !== 'lobby' || player.transfer.until <= Date.now()) return reject(409)
        if (attempt) player.claimed = {key:body.key, attempt, until:Math.min(state.expiresAt,Date.now()+300000)}
        else delete player.claimed
        delete player.transfer
        delete player.joinKey
        delete player.readyUntil
        player.token = crypto.randomUUID()
        player.device = clean(body.device,64) || undefined
        player.lastSeen = Date.now()
        const index = state.seats.indexOf(player)
        state.ready[index] = false
        this.save(state)
        return moved(player)
      }
      const auth = request.headers.get('Authorization')
      const seat = state.seats.findIndex(s => auth === 'Bearer '+s.token)
      if (seat < 0) return reject(401)

      // Check the persisted version before catch-up can advance it.
      if (closeBallot(state)) this.save(state)
      if (state.seats[seat].claimed) {
        delete state.seats[seat].claimed
        this.save(state,false)
      }
      this.checkReady(state, seat)

      if (state.phase === 'reading' && Date.now() >= state.readUntil) {
        state.phase = 'draw'
        state.deadline = state.readUntil + drawingTime(state)
        delete state.readUntil
        this.save(state)
      }
      // Catch up even if all clients slept through multiple deadlines.
      while (state.phase === 'draw' && Date.now() >= state.deadline + graceMs) {
        endRound(state, state.deadline + graceMs)
        this.save(state)
      }
      if (advanceShow(state)) this.save(state)
      if (!action) {
        const view = publicView(state, seat)
        // Already-open clients use players[i % players.length] as the byline.
        // Send them the original author order only while viewing the work.
        if (state.phase === 'show' && !state.continuing[seat] && state.credits &&
            request.headers.get('X-Mangaka-Credits') !== '1') {
          view.players = state.credits.slice(0, state.rounds[0].length)
        }
        return json(view)
      }
      if (action === 'draft' && request.method === 'GET') {
        if (url.searchParams.get('game') !== String(state.game) ||
            url.searchParams.get('round') !== String(state.round)) return reject(409)
        const seq = state.draftSeq?.[seat]
        if (state.phase !== 'draw' || state.submitted[seat] || !seq) return reject(404)
        return this.image(panelIndex(state, seat), {'X-Draft-Seq':String(seq)})
      }
      if (action.startsWith('panel/')) {
        if ((url.searchParams.get('game') ?? '1') !== String(state.game)) return reject(409)
        const index = Number(action.slice(6))
        if (state.phase !== 'show' || index >= state.revealed || state.panels[index].blank) return reject(404)
        return this.image(index)
      }
      const game = body.game === undefined ? 1 : body.game
      if (game !== state.game) return reject(409)
      const finished = showFinished(state)
      const saving = state.seats.some(p=>p.savingUntil > Date.now())
      if (action === 'invite') {
        if (seat || state.phase !== 'lobby') return reject(403)
        return json({invite:state.invite})
      } else if (action === 'saving') {
        if (!finished || state.continuing[seat]) return reject(409)
        state.seats[seat].savingUntil = body.active ? Date.now()+60000 : 0
        this.save(state,false)
        return json({ok:true})
      } else if (action === 'depart' || action === 'recruit') {
        if (!finished || (action === 'depart' && state.seats[seat].savingUntil > Date.now())) return reject(409)
        if (action === 'recruit' && (seat || saving || !state.continuing.every(Boolean) || state.seats.length<2)) return reject(409)
        if (action === 'depart') {
          // Preserve authors and reactions by original index until the last viewer leaves.
          state.credits ??= state.rounds.flat().map(p=>state.seats[Number(p.seatId)].name)
          for (const key of ['seats','continuing','ready','submitted']) state[key].splice(seat,1)
          for (const [index,voters] of Object.entries(state.likes ?? {})) {
            const picks = state.stamps?.panels[index]
            const updated = {}
            for (let i=0; i<voters.length; i++) {
              const previous = voters[i]
              if (previous >= seat) voters[i] = previous === seat ? -1-i : previous-1
              if (picks) updated[voters[i]] = picks[previous]
            }
            if (picks) state.stamps.panels[index] = updated
          }
          delete state.ballot
          state.changedMembers = true
          delete state.nextPanelCount
          reply = {left:true}
          if (!state.seats.length) {
            await this.storage.deleteAll()
            this.hasTable = false
            return json(reply)
          }
        } else {
          this.sql.exec('DELETE FROM panels')
          state.phase = 'lobby'
          state.game++
          state.opened = Date.now()
          state.rotation = 0
          state.selected = state.next ?? state.selected
          state.panelCount = lobbyLength(state)
          state.round = 1
          state.revealed = 0
          state.panels = []
          for (const key of ['ready','continuing','submitted']) state[key] = state.seats.map(()=>false)
          for (const key of ['ballot','likes','stamps','rounds','showAt','showDone','credits','artists','nextPanelCount','next','changedMembers']) delete state[key]
          for (const player of state.seats) { delete player.readyUntil; player.lastSeen = Date.now() }
        }
      } else if (action === 'profile') {
        if (state.phase !== 'lobby') return reject(409)
        const name = clean(body.name,16)
        if (!name || typeof body.named !== 'boolean') return reject(400)
        Object.assign(state.seats[seat], {name,named:body.named})
      } else if (action === 'transfer') {
        if (state.phase !== 'lobby') return reject(409)
        reply.transfer = state.seats[seat].transfer = {key:crypto.randomUUID(),until:Math.min(state.expiresAt,Date.now()+300000)}
      } else if (action === 'leave' || action === 'release') {
        if (state.phase !== 'lobby' || body.game !== state.game) return reject(409)
        // Tokens belong to seats, so removing this seat revokes its token and
        // the oldest remaining member automatically becomes the host.
        let target = seat
        if (action === 'release') {
          target = state.seats.findIndex(p=>p.id === body.id)
          const first = state.seats.findIndex(p=>!p.stale)
          if (target < 0 || target === seat || !(seat === 0 || target === 0 && seat === first)) return reject(403)
          const player = state.seats[target]
          if (!player.stale && !(state.public && seat === 0)) return reject(409)
          if (state.public && player.device) (state.banned ??= []).push(player.device)
        }
        delete state.ballot
        state.rotation = 0
        state.seats.splice(target, 1)
        state.ready = state.seats.map(() => false)
        for (const player of state.seats) delete player.readyUntil
        state.submitted.splice(target, 1)
        state.continuing.splice(target, 1)
        state.panelCount = lobbyLength(state)
        reply = {left:action === 'leave'}
      } else if (action === 'ballot') {
        if (seat !== 0) return reject(403)
        const nextLobby = finished && state.continuing.every(Boolean)
        if (state.ballot || state.seats.length < 2 || (state.phase !== 'lobby' && !nextLobby)) return reject(409)
        state.ballot = {
          id:state.version + 1, until:Date.now() + voteMs,
          votes:state.seats.map(() => null), result:null
        }
      } else if (action === 'vote') {
        const ballot = state.ballot
        if (!ballot || ballot.result || body.ballot !== ballot.id || Date.now() >= ballot.until) return reject(409)
        if (!Number.isInteger(body.id) || !choices(state)[body.id]) return reject(400)
        if (ballot.votes[seat] === body.id) return json({version:state.version})
        ballot.votes[seat] = body.id
        closeBallot(state)
      } else if (action === 'ready') {
        if (state.phase !== 'lobby') return reject(409)
        if (typeof body.ready !== 'boolean') return reject(400)
        if (state.ready[seat] === body.ready) return json({version:state.version})
        state.ready[seat] = body.ready
        if (body.ready) state.seats[seat].readyUntil = Date.now() + 30_000
        else delete state.seats[seat].readyUntil
      } else if (action === 'continue') {
        if (!finished || state.seats[seat].savingUntil > Date.now()) return reject(409)
        if (state.continuing[seat]) return json({version:state.version})
        state.continuing[seat] = true
        state.seats[seat].readyUntil = Date.now() + 30_000
      } else if (action === 'end') {
        if (seat !== 0) return reject(403)
        if (!finished || saving) return reject(409)
        await this.storage.deleteAll()
        this.hasTable = false
        return json({ended:true})
      } else if (action === 'like') {
        const {index} = body
        if (state.phase !== 'show' || !Number.isInteger(index) || index < 0 || index >= state.revealed)
          return reject(409)
        const {reaction = reactions[0]} = body
        if (!reactions.includes(reaction)) return reject(400)
        state.likes ??= {}
        const voters = state.likes[index] ??= []
        if (voters.includes(seat)) return json({version:state.version})
        voters.push(seat)
        // Older versions only know the voters. Ignore choices left by a rollback across games.
        if (state.stamps?.game !== game) state.stamps = {game, panels:{}}
        const choices = state.stamps.panels[index] ??= {}
        choices[seat] = reaction
      } else if (action === 'theme' || action === 'length' || action === 'duration') {
        if (seat !== 0) return reject(403)
        if (state.phase !== 'lobby' && !(finished && state.continuing[seat])) return reject(409)
        if (action === 'duration') {
          if (![90, 120].includes(body.seconds)) return reject(400)
          state.seconds = body.seconds
        } else if (action === 'length') {
          if (state.seats.length < 2) return reject(409)
          if (!panelOptions(state.seats.length).includes(body.panelCount)) return reject(400)
          if (finished) state.nextPanelCount = body.panelCount
          else state.panelCount = body.panelCount
        } else {
          if (state.ballot) return reject(409)
          const selected = select(body,state)
          if (!selected) return reject(400)
          if (body.keyword !== undefined) state.custom = selected
          if (finished) state.next = selected
          else state.selected = selected
        }
      } else if (action === 'start') {
        if (seat !== 0) return reject(403)
        if (body.ballot !== state.ballot?.id || (state.ballot && !state.ballot.result)) return reject(409)
        const replay = finished && !saving && state.continuing.every(Boolean)
        const initial = state.phase === 'lobby' && state.ready.every(Boolean)
        if (state.seats.length < 2 || state.seats.length > 4 || (!initial && !replay)) return reject(409)
        const ids = state.seats.map((_, i) => String(i))
        const rotation = replay && !state.changedMembers ? ((state.rotation ?? 0) + 1) % ids.length : 0
        const ordered = ids.slice(rotation).concat(ids.slice(0,rotation))
        const plan = planPanels(ordered, state.nextPanelCount ?? (state.changedMembers ? lobbyLength(state) : state.panelCount))
        const now = Date.now()
        const duration = (initial && state.game === 1 ? 10000 : 0) + (drawingTime(state) + graceMs) * plan.roundCount + showDelayMs + panelMs * plan.panelCount
        if (now + duration >= state.expiresAt) return json({error:409, code:'ROOM_EXPIRING'}, 409)
        if (replay) {
          // Clear the old work only after everyone opted in and a new game can start.
          this.sql.exec('DELETE FROM panels')
          state.game++
          delete state.likes
          delete state.stamps
          state.selected = state.next ?? state.selected
          delete state.next
          state.panelCount = plan.panelCount
          delete state.nextPanelCount
          state.round = 1
          state.panels = []
          state.revealed = 0
          delete state.showAt
          delete state.showDone
          state.submitted = state.seats.map(() => false)
          state.continuing = state.seats.map(() => false)
        }
        delete state.ballot
        state.rounds = plan.rounds
        for (const player of state.seats) delete player.readyUntil
        state.rotation = rotation
        delete state.changedMembers
        delete state.custom
        if (state.selected.pattern != null) state.lastPattern = state.selected.pattern
        for (const player of state.seats) delete player.transfer
        state.credits = plan.rounds.flat().map(({seatId}) => {
          const player = state.seats[Number(seatId)]
          return player.named === false ? '作者'+(Number(seatId)+1) : player.name
        })
        // Record the choice itself: a pen name may read like an anonymous label.
        // The game number keeps a record left behind by a rollback from being reused.
        state.artists = {game:state.game, seats:plan.rounds.flat().map(({seatId}) =>
          state.seats[Number(seatId)].named === false ? null : Number(seatId))}
        if (initial && state.game === 1) {
          state.phase = 'reading'
          state.readUntil = now + 10000
        } else {
          state.phase = 'draw'
          state.deadline = now + drawingTime(state)
        }
      } else if (writesPanel) {
        if (state.phase !== 'draw' || body.round !== state.round || state.submitted[seat]) return reject(409)
        if (action !== 'submit' && body.game !== state.game) return reject(409)
        const automatic = action === 'auto'
        const cutoff = state.deadline + (automatic ? graceMs : 0)
        const now = Date.now()
        if (now >= cutoff || (automatic && now < state.deadline)) return reject(409)
        // Lazy initialization also covers rooms created before draft support.
        state.draftSeq ??= state.seats.map(() => 0)
        if (action === 'draft') {
          if (!Number.isSafeInteger(body.seq) || body.seq < 1) return reject(400)
          if (body.seq <= state.draftSeq[seat]) return reject(409)
        }
        // A late draft from before a reload can arrive after the new tab checked
        // for drafts. Never replace that work with an untouched canvas.
        const keepDraft = automatic && body.untouched === true && state.draftSeq[seat] > 0
        const png = keepDraft ? null : decodePng(body.png)
        if (!keepDraft && !png) return reject(400)
        const at = Date.now()
        if (at >= cutoff) return reject(409)
        if (!keepDraft) {
          const index = panelIndex(state, seat)
          this.sql.exec('INSERT OR REPLACE INTO panels (id, png) VALUES (?, ?)', index, png)
        }
        if (action === 'draft') {
          state.draftSeq[seat] = body.seq
        } else {
          state.draftSeq[seat] = 0
          state.submitted[seat] = true
          if (state.submitted.every(Boolean)) endRound(state, at)
        }
      } else if (action === 'reveal') {
        if (state.showAt != null) return reject(409)
        if (seat !== 0) return reject(403)
        if (state.phase !== 'show' || body.index !== state.revealed || state.revealed >= state.panelCount) return reject(409)
        state.revealed++
      } else return reject(404)
    }
    this.save(state)
    return json({...reply, version:state.version})
  }
}

const roundMs = 90_000
const drawingTime = state => state.seconds === 120 ? 120_000 : roundMs
const graceMs = 5_000
const showDelayMs = 1_600
const panelMs = 3600

function lobbyLength(state) {
  return state.seats.length < 2 ? null : panelOptions(state.seats.length)[0]
}

function showFinished(state) {
  // Rooms already showing at the time of the update retain manual reveals.
  return state.phase === 'show' && (state.showAt == null
    ? state.revealed === state.panelCount
    : state.showDone === true)
}

function advanceShow(state) {
  if (state.phase !== 'show' || state.showAt == null || state.showDone) return false
  const elapsed = Date.now() - state.showAt
  if (elapsed < 0) return false
  const revealed = Math.min(state.panelCount, Math.floor(elapsed / panelMs) + 1)
  const done = elapsed >= panelMs * state.panelCount
  if (revealed <= state.revealed && !done) return false
  state.revealed = revealed
  state.showDone = done
  return true
}

function panelIndex(state, seat) {
  return state.rounds[state.round - 1].find(p => p.seatId === String(seat)).panelNumber - 1
}

function endRound(state, at) {
  for (const {seatId} of state.rounds[state.round - 1]) {
    const seat = Number(seatId)
    // A draft already occupies the correct private row. Only its status changes.
    if (state.draftSeq?.[seat]) state.submitted[seat] = true
    state.panels.push({blank:!state.submitted[seat]})
  }
  delete state.draftSeq
  if (state.round === state.rounds.length) {
    state.phase = 'show'
    state.deadline = null
    // Start from the actual transition, even when catching up after a long pause.
    state.showAt = Date.now() + showDelayMs
    state.showDone = false
  } else {
    state.round++
    state.submitted = state.seats.map(() => false)
    state.deadline = at + drawingTime(state)
  }
}

function publicView(state, seat) {
  const {version, seats, selected, deadline, phase, round, panelCount, submitted, revealed} = state
  const view = {
    expiresAt:state.expiresAt, number:state.number, public:!!state.public, named:seats[seat].named !== false,
    seconds:state.seconds ?? 90, game:state.game, ready:state.ready, continuing:state.continuing, nextTheme:card(state.next ?? selected),
    version, players:seats.map(s => s.name), seat, themes:choices(state).map(card), theme:card(selected),
    panelOptions:seats.length < 2 ? [] : panelOptions(seats.length),
    nextPanelCount:state.nextPanelCount ?? (state.changedMembers ? lobbyLength(state) : panelCount),
    showAt:state.showAt ?? null, panelMs, showDone:showFinished(state),
    draftSeq:state.draftSeq?.[seat] ?? 0,
    autoUntil:phase === 'draw' ? deadline + graceMs : null,
    deadline, phase, round, panelCount, submitted, revealed, panels:state.panels.slice(0, revealed)
  }
  if (phase === 'lobby') {
    view.release = seats.map((p,i)=>i !== seat && (!seat && (p.stale || state.public) ||
      !i && p.stale && seat === seats.findIndex(s=>!s.stale)) ? p.id : null)
  }
  if ((phase === 'lobby' || view.showDone) && seats.some(s => s.away)) view.away = seats.map(s => !!s.away)
  if (state.ballot) {
    const {id, until, votes, result} = state.ballot
    view.ballot = {id, until, mine:votes[seat], cast:votes.filter(v => v !== null).length, result}
  }
  const prompts = panelCount === 3 ? selected.prompts : panelCount === 4 ? selected.prompts4 : selected.prompts6
  if (phase === 'reading') view.readUntil = state.readUntil
  if (phase === 'reading' || phase === 'draw') {
    const index = panelIndex(state, seat)
    view.role = panelCount === 3 ? '序破急'[index] : panelCount === 4 ? '起承転結'[index] : (index + 1) + 'コマ目'
    view.prompt = prompts[index]
  }
  if (phase === 'show') {
    view.credits = state.credits
    // Icons follow the seat, never the name. The plan keeps the original seats even
    // after someone departs. An author who hid their name gets no icon either.
    // Works saved without the record keep an author hidden whenever the credit looks anonymous.
    view.artists = state.artists?.game === state.game ? state.artists.seats
      : state.credits && state.rounds.flat().map(({seatId}, i) =>
        state.credits[i] === '作者' + (Number(seatId) + 1) ? null : Number(seatId))
    view.prompts = prompts.slice(0, revealed)
    view.reactions = view.panels.map((_, index) => {
      const voters = state.likes?.[index] ?? []
      const choices = state.stamps?.game === state.game ? state.stamps.panels[index] : null
      const pick = id => choices?.[id] ?? reactions[0]
      return {
        used:reactions.filter(icon => voters.some(id => pick(id) === icon)),
        mine:voters.includes(seat) ? pick(seat) : null
      }
    })
    // Keep the original response for already-open tabs.
    view.likes = view.panels.map((_, index) => {
      const voters = state.likes?.[index] ?? []
      return {count:voters.length, mine:voters.includes(seat)}
    })
  }
  return view
}

async function readBody(request, limit) {
  const decoder = new TextDecoder()
  let jsonText = ''
  for await (const chunk of request.body) {
    limit -= chunk.byteLength
    if (limit < 0) return null
    jsonText += decoder.decode(chunk, {stream:true})
  }
  return JSON.parse(jsonText + decoder.decode())
}

const crcTable = Uint32Array.from({length:256}, (_, n) => {
  for (let i = 0; i < 8; i++) n = (n >>> 1) ^ ((n & 1) ? 0xedb88320 : 0)
  return n
})

// Check PNG envelope, canvas dimensions and chunk integrity. Pixels are
// decoded only in the browser, never on the Worker.
function decodePng(value) {
  const prefix = 'data:image/png;base64,'
  if (typeof value !== 'string' || !value.startsWith(prefix)) return
  let raw
  try { raw = atob(value.slice(prefix.length)) } catch { return }
  if (raw.length > 1_048_576 || raw.length < 58 || !raw.startsWith('\x89PNG\r\n\x1a\n')) return
  const bytes = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
  const data = new DataView(bytes.buffer)
  if (data.getUint32(16) !== 800 || data.getUint32(20) !== 600) return
  let imageBytes = 0
  for (let i = 8; i + 12 <= bytes.length;) {
    const length = data.getUint32(i)
    const tag = raw.slice(i + 4, i + 8)
    const end = i + 8 + length
    if (end + 4 > bytes.length) return
    if (i === 8 && (tag !== 'IHDR' || length !== 13)) return
    if (i > 8 && tag === 'IHDR') return
    let crc = 0xffffffff
    for (let j = i + 4; j < end; j++) crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[j]) & 255]
    if ((~crc >>> 0) !== data.getUint32(end)) return
    if (tag === 'IDAT') imageBytes += length
    i = end + 4
    if (tag === 'IEND' && !length && i === bytes.length && imageBytes) return bytes.buffer
  }
}

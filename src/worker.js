import { panelOptions, planPanels } from './panel-plan.mjs'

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
const route = /^\/api\/rooms(?:\/([0-9a-f]{64})(?:\/(join|leave|theme|length|ready|start|draft|submit|auto|reveal|continue|end|panel\/[0-5]))?)?$/
const json = (data, status=200) => Response.json(data, {status, headers:{'Cache-Control':'no-store','X-Server-Time':String(Date.now())}})
const reject = status => json({error:status}, status)
const clean = (s, max) => typeof s === 'string' && s.length <= max && s.trim()

function select({id, keyword}) {
  if (Number.isInteger(id) && keyword === undefined) return presets[id]
  const word = clean(keyword, 24)
  if (!word || id !== undefined) return
  return {
    art:'✨', title:word+'の大波乱', sub:word+'でまさかの超展開！',
    prompts:[
      '『'+word+'』が始まり、主人公が張り切っている場面を描いてください',
      '突然とんでもないハプニングが発生して現場が大混乱になる瞬間を描いてください',
      'まさかの方法で解決（または予想外のオチ）になるラストを描いてください'
    ],
    prompts4: [
      `『${word}』のスタート場面を描いてください`,
      `誰かが絶対にやってはいけない行動をしてしまう場面を描いてください`,
      `想像を超える巨大な何かが登場して全員が驚くクライマックスを描いてください`,
      `すべてが終わったあとのシュールすぎるオチを描いてください`
    ],
    prompts6: [
      `『${word}』の舞台に主人公が登場するシーンを描いてください`,
      `何かがおかしい前触れ・怪しい影に気づく場面を描いてください`,
      `予想外のトラブルが爆発する瞬間を描いてください`,
      `ありえない道具や必殺技で立ち向かうシーンを描いてください`,
      `まさかの助っ人や偶然で形勢逆転する場面を描いてください`,
      `思わずツッコミたくなる結末を描いてください`
    ]
  }
}

export default {
  fetch(request, env) {
    const path = new URL(request.url).pathname
    if (path === '/api/health' && request.method === 'GET') {
      // Cloudflare fills this in per deployment, so it names the build that is serving.
      const {id, timestamp} = env.VERSION ?? {}
      return json({ok:true, version:id ? {id, timestamp} : null})
    }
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
    return env.ROOM.get(id).fetch(request)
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

  save(state) {
    state.version++
    this.sql.exec('INSERT OR REPLACE INTO room VALUES (1, ?)', JSON.stringify(state))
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
          game:1, ready:[], continuing:[], panelCount:null, phase:'lobby', round:1, submitted:[], panels:[], revealed:0
        }
        reply = {room:this.id, invite:state.invite}
      } else {
        if (body.invite !== state.invite) return reject(403)
        if (state.seats.length >= 4 || state.phase !== 'lobby') return reject(409)
      }
      reply.token = crypto.randomUUID()
      state.seats.push({name, token:reply.token})
      state.ready.push(false)
      state.continuing.push(false)
      state.submitted.push(false)
      state.panelCount = lobbyLength(state)
    } else {
      const auth = request.headers.get('Authorization')
      const seat = state.seats.findIndex(s => auth === 'Bearer '+s.token)
      if (seat < 0) return reject(401)

      // Catch up even if all clients slept through multiple deadlines.
      while (state.phase === 'draw' && Date.now() >= state.deadline + graceMs) {
        endRound(state, state.deadline + graceMs)
        this.save(state)
      }
      if (advanceShow(state)) this.save(state)
      if (!action) return json(publicView(state, seat))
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
      if (action === 'leave') {
        if (state.phase !== 'lobby' || body.game !== state.game) return reject(409)
        // Tokens belong to seats, so removing this seat revokes its token and
        // the oldest remaining member automatically becomes the host.
        state.seats.splice(seat, 1)
        state.ready = state.seats.map(() => false)
        state.submitted.splice(seat, 1)
        state.continuing.splice(seat, 1)
        state.panelCount = lobbyLength(state)
        reply = {left:true}
      } else if (action === 'ready') {
        if (state.phase !== 'lobby' || state.game !== 1) return reject(409)
        if (typeof body.ready !== 'boolean') return reject(400)
        if (state.ready[seat] === body.ready) return json({version:state.version})
        state.ready[seat] = body.ready
      } else if (action === 'continue') {
        if (!finished) return reject(409)
        if (state.continuing[seat]) return json({version:state.version})
        state.continuing[seat] = true
      } else if (action === 'end') {
        if (seat !== 0) return reject(403)
        if (!finished) return reject(409)
        await this.storage.deleteAll()
        this.hasTable = false
        return json({ended:true})
      } else if (action === 'theme' || action === 'length') {
        if (seat !== 0) return reject(403)
        if (state.phase !== 'lobby' && !(finished && state.continuing[seat])) return reject(409)
        if (action === 'length') {
          if (state.seats.length < 2) return reject(409)
          if (!panelOptions(state.seats.length).includes(body.panelCount)) return reject(400)
          if (finished) state.nextPanelCount = body.panelCount
          else state.panelCount = body.panelCount
        } else {
          const selected = select(body)
          if (!selected) return reject(400)
          if (finished) state.next = selected
          else state.selected = selected
        }
      } else if (action === 'start') {
        if (seat !== 0) return reject(403)
        const replay = finished && state.continuing.every(Boolean)
        const initial = state.phase === 'lobby' && state.game === 1 && state.ready.every(Boolean)
        if (state.seats.length < 2 || state.seats.length > 4 || (!initial && !replay)) return reject(409)
        const ids = state.seats.map((_, i) => String(i))
        const plan = planPanels(ids, state.nextPanelCount ?? state.panelCount)
        const now = Date.now()
        const duration = (roundMs + graceMs) * plan.roundCount + showDelayMs + panelMs * plan.panelCount
        if (now + duration >= state.expiresAt) return json({error:409, code:'ROOM_EXPIRING'}, 409)
        if (replay) {
          // Clear the old work only after everyone opted in and a new game can start.
          this.sql.exec('DELETE FROM panels')
          state.game++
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
        state.rounds = plan.rounds
        state.phase = 'draw'
        state.deadline = now + roundMs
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
    state.deadline = at + roundMs
  }
}

function publicView(state, seat) {
  const {version, seats, selected, deadline, phase, round, panelCount, submitted, revealed} = state
  const view = {
    game:state.game, ready:state.ready, continuing:state.continuing, nextTheme:card(state.next ?? selected),
    version, players:seats.map(s => s.name), seat, themes, theme:card(selected),
    panelOptions:seats.length < 2 ? [] : panelOptions(seats.length),
    nextPanelCount:state.nextPanelCount ?? panelCount,
    showAt:state.showAt ?? null, panelMs, showDone:showFinished(state),
    draftSeq:state.draftSeq?.[seat] ?? 0,
    autoUntil:phase === 'draw' ? deadline + graceMs : null,
    deadline, phase, round, panelCount, submitted, revealed, panels:state.panels.slice(0, revealed)
  }
  const prompts = panelCount === 3 ? selected.prompts : panelCount === 4 ? selected.prompts4 : selected.prompts6
  if (phase === 'draw') {
    const index = panelIndex(state, seat)
    view.role = panelCount === 3 ? '序破急'[index] : panelCount === 4 ? '起承転結'[index] : (index + 1) + 'コマ目'
    view.prompt = prompts[index]
  }
  if (view.showDone) view.prompts = prompts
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

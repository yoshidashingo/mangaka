// Client logic that needs neither a browser nor a port. The DOM is a minimal stub.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'

const source = name => readFileSync(new URL('../public/' + name, import.meta.url), 'utf8')

function element() {
  const node = {
    children:[], dataset:{}, style:{}, hidden:false, disabled:false, textContent:'', value:'',
    classList:{add() {}, remove() {}, toggle() {}},
    setAttribute() {}, removeAttribute() {}, close() {}, focus() {}, scrollIntoView() {}, getAnimations:() => [], animate() {}, remove() {},
    after() {}, append(...items) { node.children.push(...items) },
    replaceChildren(...items) { node.children = items; node.textContent = '' },
    querySelector:() => null
  }
  return node
}

function documentStub(extra = {}) {
  const nodes = {}
  return {
    hidden:false, documentElement:element(), createElement:element, addEventListener() {}, querySelectorAll:() => [],
    getElementById:id => nodes[id] ??= element(), ...extra
  }
}

const flush = async () => { for (let i = 0; i < 20; i++) await null }

function openScreening(load, decode) {
  const context = vm.createContext({
    window:{}, document:documentStub(), Error, setTimeout, clearTimeout,
    URL:{createObjectURL:() => 'blob:test', revokeObjectURL() {}},
    Image:class {
      constructor() { Object.assign(this, element(), {naturalWidth:800, naturalHeight:600}) }
      decode() { return decode() }
    }
  })
  vm.runInContext(source('screening.js'), context)
  const container = element()
  const screening = context.window.createScreening(container, {
    load, reveal() {}, resume() {}, notice() {}, now:() => 0
  })
  screening.render({
    game:1, theme:{title:'題'}, panelCount:3, players:['A','B','C'], seat:1, revealed:3,
    panels:[{},{},{}], showAt:1, panelMs:3600, showDone:true, prompts:['1','2','3']
  })
  const controls = container.children[4].children
  return {
    save:controls.find(node => node.id === 'save'),
    art:i => container.children[2].children[i].children[1]
  }
}

test('T06 旧Workerから終了時に届く指示も公開済みコマに反映する', () => {
  const context = vm.createContext({window:{}, document:documentStub(), setTimeout, clearTimeout})
  vm.runInContext(source('screening.js'), context)
  const container = element()
  const view = context.window.createScreening(container, {now:() => 0})
  const state = {game:1, theme:{title:'題'}, panelCount:3, players:['A','B','C'], seat:1,
    revealed:1, panels:[{blank:true}], showDone:false}
  view.render(state)
  const prompt = container.children[2].children[0].children[2]
  assert.equal(prompt.hidden, true)
  view.render({...state, showDone:true, revealed:3, panels:Array(3).fill({blank:true}), prompts:['序','破','急']})
  assert.equal(prompt.hidden, false)
  assert.equal(prompt.textContent, '序')
})

test('T06 旧Workerの反応は件数を隠して親指だけを有効にする', () => {
  const context = vm.createContext({window:{}, document:documentStub(), setTimeout, clearTimeout})
  vm.runInContext(source('screening.js'), context)
  const container = element()
  let sent
  const view = context.window.createScreening(container, {now:() => 0, like:(...args) => sent = args})
  view.render({game:1, theme:{title:'題'}, panelCount:3, players:['A','B','C'], seat:1,
    revealed:1, panels:[{blank:true}], showDone:false, likes:[{count:2,mine:false}]})
  const group = container.children[2].children[0].children[3]
  assert.deepEqual(group.children.filter(n => !n.hidden).map(n => n.textContent), ['👍'])
  group.children[0].onclick()
  assert.deepEqual(sent, [0,'👍'])
})

test('#60 途中から開いても、公開済み・公開中・「？」の並びが公開数と一致する', async () => {
  const context = vm.createContext({window:{}, document:documentStub(), setTimeout, clearTimeout,
    URL:{createObjectURL:() => 'blob:test', revokeObjectURL() {}},
    Image:class { constructor() { Object.assign(this, element(), {naturalWidth:800, naturalHeight:600}) } async decode() {} }
  })
  vm.runInContext(source('screening.js'), context)
  const container = element(), loaded = []
  // The second panel is nearly over, so nothing is replayed.
  const view = context.window.createScreening(container, {now:() => 7100, load:async index => { loaded.push(index); return {} }})
  view.render({game:1, theme:{title:'題'}, panelCount:3, players:['同名','同名','C'], credits:['同名','同名','C'], artists:[1,0,null],
    seat:1, revealed:2, panels:[{},{}], prompts:['序','破'], showAt:1, panelMs:3600, showDone:false})
  await flush()
  assert.deepEqual(loaded, [0,1])
  const [, , board, stage] = container.children
  const tiles = stage.children[3].children
  assert.deepEqual(tiles.map(tile => tile.children[1].textContent), ['','','？'])
  assert.equal(stage.children[1].children[0].children[0].dataset.panel, '2')
  // Two authors share a name, and the third one is anonymous.
  assert.deepEqual(board.children.map(frame => frame.children[0].children[1].children[0].dataset.seat), [1,0,''])
})

test('T07 壊れた原稿が1枚あっても、残りをPNGで保存できる', async () => {
  let decoded = 0
  const view = openScreening(async () => ({}), async () => {
    if (++decoded === 2) throw Error('EncodingError')
  })
  await flush()
  assert.equal(view.art(1).textContent, '原稿を受信できませんでした')
  assert.equal(view.save.disabled, false)
})

test('T07 原稿の通信に失敗したら、再読込が成功するまで保存を待つ', async () => {
  let failed = false
  const view = openScreening(async index => {
    if (index === 1 && !failed) { failed = true; throw Error('offline') }
    return {}
  }, async () => {})
  await flush()
  assert.equal(view.save.disabled, true)
  const [retry] = view.art(1).children
  assert.equal(retry.textContent, '原稿を再読込')
  await retry.onclick()
  assert.equal(view.save.disabled, false)
})

// Saved keys are the object's own, so Object.keys lists them as a browser does.
function storage(saved) {
  return Object.setPrototypeOf(saved, {getItem(k) { return Object.hasOwn(saved,k) ? saved[k] : null },
    setItem(k,v) { saved[k] = String(v) }, removeItem(k) { delete saved[k] }})
}

function openApp(fetch, {hash = '#invite=test', stored = {}, hostname = 'localhost', moved = [], session = {}, studio = {}, ...globals} = {}) {
  const timeouts = []
  const context = vm.createContext({
    window:{
      createStudio:() => ({reset() {}, lock() {}, png:() => 'data:image/png;base64,AA', revision:1, ...studio}),
      createScreening:() => ({busy() {}, clear() {}, render() {}}), scrollTo() {}
    },
    document:documentStub(),
    location:{hostname, pathname:'/', search:'?room=r', hash, origin:'http://localhost', replace(url) { moved.push(url) }},
    sessionStorage:storage(session),
    localStorage:storage(stored),
    history:{replaceState() {}}, performance:{now:() => 0},
    AbortSignal:{timeout(ms) { assert.ok(ms >= 0); timeouts.push(ms); return {} }},
    setInterval() {}, clearInterval() {}, setTimeout() {}, clearTimeout() {},
    URL, URLSearchParams, Error, fetch, crypto:globalThis.crypto, ...globals
  })
  try { vm.runInContext(source('app.js'), context) }
  catch (error) {
    if (!/^moved to /.test(error.message)) throw error
    // The rest of the page never ran, so there is nothing to set up.
    return {run:code => vm.runInContext(code, context), timeouts}
  }
  const run = code => vm.runInContext(code, context)
  run("auth = {token:'t'}; serverOffset = 0")
  return {run, timeouts}
}

// Server time is 0. `deadline` is therefore the number of milliseconds left.
function draw(app, deadline) {
  app.run(`state = {phase:'draw', game:1, round:1, version:1, seat:0, submitted:[false],
    deadline:${deadline}, autoUntil:${deadline} + 5000}
    sheet = {game:1, round:1, seq:0, saved:0}`)
}

test('T05 自動提出は猶予の終わりまで、下書きは締切まで送信を待つ', async () => {
  const app = openApp(async () => ({ok:true}))
  app.run('poll = async () => {}')
  draw(app, -500)
  await app.run('submitAtDeadline(sheet)')
  assert.equal(app.timeouts.at(-1), 4500)
  draw(app, 60000)
  await app.run('saveDraft(sheet)')
  assert.equal(app.timeouts.at(-1), 10000)
  draw(app, 1500)
  await app.run('saveDraft(sheet)')
  assert.equal(app.timeouts.at(-1), 1500)
})

test('状態取得の失敗表示は復旧後に消え、操作の失敗表示は残る', async () => {
  let status = 500
  const app = openApp(async () => ({
    ok:status === 200, status, headers:new Map([['X-Server-Time','0']]), json:async () => ({version:1})
  }))
  app.run("state = {phase:'lobby', version:1}")
  const shown = () => app.run("$('notice').textContent")
  await app.run('poll()')
  assert.match(shown(), /通信できません/)
  status = 200
  await app.run('poll()')
  assert.equal(shown(), '')
  app.run("notice('名前を入力してください。')")
  await app.run('poll()')
  assert.equal(shown(), '名前を入力してください。')
})

for (const duringFailure of [false, true]) {
  test(duringFailure ? '状態取得と同じ文言の操作エラーも復旧後に残す' : '状態取得が復旧したら直前の入力案内を戻す', async () => {
    let status = 500
    const app = openApp(async () => ({
      ok:status === 200, status, headers:new Map([['X-Server-Time','0']]), json:async () => ({version:1})
    }))
    app.run("state = {phase:'lobby', version:1}; notice('キーワードを入力してください。')")
    const shown = () => app.run("$('notice').textContent")
    await app.run('poll()')
    const failure = shown()
    assert.match(failure, /通信できません/)
    if (duringFailure) app.run("notice($('notice').textContent)")
    status = 200
    await app.run('poll()')
    assert.equal(shown(), duringFailure ? failure : 'キーワードを入力してください。')
  })
}

test('T05 自動提出の失敗後、状態取得が止まっていても450ms後に同じ原稿を再送する', async () => {
  const uploads = []
  const app = openApp(async (url, options) => {
    if (options.method === 'GET') return new Promise(() => {})
    assert.equal(url, '/api/rooms/r/auto')
    uploads.push(options.body)
    return uploads.length === 1 ? {ok:false, status:500} : {ok:true}
  })
  draw(app, 0)
  app.run('sheet.retryAt = 0; clock()')
  await flush()
  assert.equal(app.run('polling'), true)
  app.run("studio.png = () => 'changed'; performance.now = () => 449; clock()")
  assert.equal(uploads.length, 1)
  app.run('performance.now = () => 450; clock()')
  await flush()
  assert.equal(uploads.length, 2)
  assert.equal(uploads[1], uploads[0])
  assert.equal(app.run('sheet.done'), true)
})

test('お題は「このお題にする」を押すまで送らず、失敗したら選択を残す', async () => {
  const sent = []
  let ok = false
  const app = openApp(async (url, options) => {
    if (options.method === 'GET') return {ok:true, headers:new Map([['X-Server-Time','0']]), json:async () => ({version:1})}
    sent.push([url, JSON.parse(options.body)])
    return {ok, status:500}
  })
  app.run(`state = {phase:'lobby', version:1, game:1, seat:0, players:['A','B'], ready:[false,false], panelOptions:[4,6],
    themes:['甲','乙','丙'].map(title => ({title, sub:''})), theme:{title:'甲'}}
    themeCards(state)
    $('cards').children[1].onclick()`)
  assert.deepEqual(sent, [])
  await app.run("$('decide').onclick()")
  assert.deepEqual(sent, [['/api/rooms/r/theme', {id:1, game:1}]])
  assert.equal(app.run('pick'), 1)
  ok = true
  await app.run("$('decide').onclick()")
  assert.equal(sent.length, 2)
  assert.equal(app.run('pick'), null)
  // Choosing the current theme again needs no request.
  app.run("$('cards').children[0].onclick()")
  await app.run("$('decide').onclick()")
  assert.equal(sent.length, 2)
})

test('席の引き継ぎが失敗してもボタンを押し直せて、同じ試行IDを送る', async () => {
  const sent = []
  const app = openApp(async (url, options) => {
    if (url.endsWith('/claim')) { sent.push(JSON.parse(options.body)); throw new TypeError('lost') }
    return {ok:false, status:500}
  })
  await app.run("$('claim').onclick()")
  assert.equal(app.run("$('claim').disabled"), false)
  await app.run("$('claim').onclick()")
  assert.equal(sent.length, 2)
  assert.ok(sent[0].attempt)
  assert.equal(sent[1].attempt, sent[0].attempt)
})

test('引き継ぎ中に再読み込みしても同じキーと試行IDで再開する', async () => {
  const sent = [], stored = {}
  const fetch = async (url, options) => {
    if (url.endsWith('/claim')) { sent.push(JSON.parse(options.body)); throw new TypeError('lost') }
    return {ok:false, status:500}
  }
  await openApp(fetch, {hash:'#move=k1', stored}).run("$('claim').onclick()")
  const reloaded = openApp(fetch, {hash:'', stored})
  assert.equal(reloaded.run("$('claim').hidden"), false)
  await reloaded.run("$('claim').onclick()")
  assert.deepEqual([sent[1].key, sent[1].attempt], ['k1', sent[0].attempt])
})

test('擬音は種類ごとの絵柄で描き、文字を直しても、絵柄の記録がない下書きでも絵柄を保つ', () => {
  const context = vm.createContext({window:{}, Path2D:class { constructor(d) { this.d = d } }})
  vm.runInContext(source('parts.js'), context)
  const parts = context.window.mangaParts
  const colors = part => {
    const used = [], stack = []
    const ctx = new Proxy({fillStyle:''}, {
      get:(target, key) => key === 'fill' || key === 'fillText' ? () => used.push(target.fillStyle) :
        key === 'save' ? () => stack.push({...target}) : key === 'restore' ? () => Object.assign(target, stack.pop()) :
        key in target ? target[key] : () => {}
    })
    parts.draw(ctx, part)
    assert.equal(stack.length, 0)
    return used.join()
  }
  const make = text => parts.create('sfx', text, 400, 300)
  assert.equal(parts.stamps.length, 6)
  assert.equal(new Set(parts.stamps.map(text => colors(make(text)))).size, 6)
  for (const text of parts.stamps) {
    const part = make(text), box = JSON.stringify(parts.bounds(part)), drawn = colors(part)
    delete part.art
    assert.equal(colors(part), drawn)
    part.art = text
    for (const words of ['ばーん', 'あ\n\nい', '長'.repeat(40), '!']) {
      part.text = words
      assert.ok(colors(part))
      assert.equal(JSON.stringify(parts.bounds(part)), box)
    }
  }
  const old = {...make('ゴゴゴ'), text:'ゴゴゴ…', art:undefined}
  assert.deepEqual(parts.bounds(old), parts.bounds(make('ゴゴゴ')))
  // A chosen pen colour still tints the lettering, as it did before. Black keeps the artwork.
  const plain = colors(make('ドン!!'))
  assert.equal(colors({...make('ドン!!'), ink:'#151219'}), plain)
  assert.match(colors({...make('ドン!!'), ink:'#155acb'}), /#155acb/)
})

test('期限の切れた引き継ぎの記録は読み込み時に消す', () => {
  const stored = {'mk-claim:x':JSON.stringify({key:'k', attempt:'a', until:1}),
    'mk-claim:y':JSON.stringify({key:'k', attempt:'a', until:Date.now() + 60000})}
  openApp(async () => ({ok:false, status:500}), {stored})
  assert.deepEqual(Object.keys(stored).filter(k => k.startsWith('mk-claim:')), ['mk-claim:y'])
})

test('旧URLは、席や下書きが残る端末を除いて新ドメインへ移す', () => {
  const open = options => {
    const moved = []
    let requests = 0
    const {run} = openApp(async () => { requests++; return {ok:true, json:async () => ({})} },
      {hostname:'mangaka.section-9.workers.dev', moved, ...options})
    // A page that is leaving takes no taps and starts nothing.
    if (moved.length) assert.deepEqual([run('document.documentElement.inert'), requests], [true, 0])
    return moved
  }
  assert.deepEqual(open(), ['https://mangaka.yuru.games/?room=r#invite=test'])
  assert.deepEqual(open({stored:{'mk-seat:r':JSON.stringify({expiresAt:Date.now() + 60000})}}), [])
  assert.equal(open({stored:{'mk-seat:r':JSON.stringify({expiresAt:Date.now() - 1})}}).length, 1)
  assert.deepEqual(open({hostname:'mangaka.yuru.games'}), [])

  const seat = offset => JSON.stringify({room:'old', auth:{token:'t'}, expiresAt:Date.now() + offset})
  const session = () => ({'manga:old':JSON.stringify({token:'t'})})
  assert.deepEqual(open({session:session(), stored:{'mk-seat:old:t':seat(60000)}}), [])
  // Just joined: the expiry has not been saved yet.
  assert.deepEqual(open({session:session()}), [])
  assert.equal(open({session:session(), stored:{'mk-seat:old:t':seat(-1)}}).length, 1)

  // Another live seat keeps the page here, and it clears the expired one.
  const tab = session()
  const stored = {'mk-seat:old:t':seat(-1), 'mk-seat:r:u':JSON.stringify({expiresAt:Date.now() + 60000})}
  openApp(async () => ({ok:true, json:async () => ({})}),
    {hostname:'mangaka.section-9.workers.dev', session:tab, stored}).run('resumeMenu()')
  assert.deepEqual([Object.keys(tab), Object.keys(stored).includes('mk-seat:old:t')], [[], false])
})

test('復元した下書きは端末の連番の続きから送る', () => {
  const stored = {}
  const app = openApp(async () => ({ok:false, status:500}), {stored})
  const seq = app.run(`room = 'r'
    writeLocal(draftKey(), {game:1, round:1, expiresAt:60000, seq:3, data:{raster:'x'}})
    state = {phase:'draw', game:1, round:1, deadline:60000, draftSeq:1}
    newSheet(state)
    sheet.seq`)
  assert.equal(seq, 3)
})

test('右下の版表示は番号だけで、package.json と一致する', async () => {
  const {version:release} = JSON.parse(source('../package.json'))
  assert.match(source('../src/worker.js'), new RegExp("^const release = '" + release.replaceAll('.', '\\.') + "'$", 'm'))
  const app = openApp(async url => ({ok:true, json:async () => url === '/api/health'
    ? {ok:true, release, version:{id:'0123456789', timestamp:'2026-12-29T00:00:00Z'}} : {}}))
  await new Promise(done => setImmediate(done))
  assert.equal(app.run("$('version').textContent"), 'v' + release)
})

test('全角の部屋番号は半角にして受け付け、変換の途中では書き換えない', () => {
  const app = openApp(async () => ({ok:true, json:async () => ({})}))
  app.run("$('number').value='１２３４　５６７８'; $('number').oninput({isComposing:true})")
  assert.equal(app.run("$('number').value"), '１２３４　５６７８')
  app.run("$('number').oninput()")
  assert.equal(app.run("$('number').value"), '12345678')
})

const origin = Date.now(), roundEnd = 120000
async function play({at = roundEnd - 90000, skew = 0, hidden = false, stored = {}, session = {'manga:r':'{"token":"t"}'}, view = {}} = {}) {
  const world = {now:at, skew, slept:0, online:true, sent:[], restored:[], stored}
  world.view = {version:1, phase:'draw', game:1, round:1, seat:0, players:['A','B'], submitted:[false,false], continuing:[false,false],
    deadline:roundEnd, autoUntil:roundEnd + 5000, expiresAt:86400000, draftSeq:0, panelCount:4, panelOptions:[4,6], theme:{title:'題'}, role:'起', prompt:'指示', ...view}
  const nodes = {}, timers = [], listeners = []
  const document = documentStub({hidden, getElementById:id => nodes[id] ??= {...element(), id},
    addEventListener:(type, listener) => { if (type === 'visibilitychange') listeners.push(listener) }})
  const answer = (data = {}) => ({ok:true, status:200, json:async () => data, headers:new Map([['X-Server-Time', String(origin + world.now)]])})
  const epoch = view => ({...view, deadline:origin + view.deadline, autoUntil:origin + view.autoUntil, expiresAt:origin + view.expiresAt})
  const {run} = openApp(async (url, {method, body} = {}) => {
    if (!world.online) throw new TypeError('offline')
    if (method === 'GET' && url === '/api/rooms/r') {
      const reply = answer(epoch(world.view))
      if (world.hold) await world.hold
      return reply
    }
    if (method === 'POST') {
      const action = url.split('/').at(-1)
      world.sent.push(action)
      if (action === 'submit') world.view = {...world.view, version:world.view.version + 1, submitted:[true,false]}
    }
    return answer()
  }, {
    hash:'', stored, session, document,
    studio:{finishPng:() => 'data:image/png;base64,AA', draft:() => ({raster:'data:image/png;base64,AA', items:['吹き出し']}),
      restore:(image, draft) => world.restored.push(draft.items[0])},
    performance:{now:() => world.now - world.slept + 7000},
    Date:class extends Date { static now() { return origin + world.now + world.skew } },
    setInterval:tick => timers.push(tick),
    Blob, atob, createImageBitmap:async () => ({close() {}})
  })
  await flush()
  return Object.assign(world, {
    node:id => document.getElementById(id),
    clock:() => String(document.getElementById('clock').textContent),
    warning:() => document.getElementById('timeWarning').hidden ? '' : document.getElementById('timeWarning').textContent,
    texts:() => Object.values(nodes).map(node => String(node.textContent)),
    run,
    async tick() { for (const tick of timers) tick(); await flush(); for (const tick of timers) tick(); await flush() },
    async left(ms) { world.now = world.view.deadline - ms; await world.tick() },
    async show(visible) { document.hidden = !visible; for (const listener of listeners) listener(); await flush() },
    async update(view) { world.view = {...world.view, version:world.view.version + 1, ...view}; await world.tick() }
  })
}
const reopen = (phone, options) => play({at:phone.now, skew:phone.skew, stored:phone.stored, view:phone.view, ...options})

for (const skew of [-120000, 0, 120000]) {
  test('#8 端末の時計が' + skew / 1000 + '秒ずれていても、途中で変えても、残り秒数と締切はサーバーの時刻に従う', async () => {
    const phone = await play({skew})
    await phone.tick()
    assert.equal(phone.clock(), '90')
    phone.skew = -skew || 60000
    await phone.left(45000)
    assert.equal(phone.clock(), '45')
    await phone.left(1)
    assert.equal(phone.clock(), '1')
    assert.equal(phone.sent.includes('auto'), false)
    await phone.left(0)
    assert.equal(phone.clock(), '0')
    assert.equal(phone.sent.filter(action => action === 'auto').length, 1)
  })

  test('#8 端末の時計が' + skew / 1000 + '秒ずれていても、タブを閉じて戻ったときに下書きを復元する', async () => {
    const phone = await play({skew})
    await phone.tick()
    await phone.show(false)
    const back = await reopen(phone, {session:{}})
    await back.node('returns').children[0].onclick()
    await back.tick()
    assert.deepEqual(back.restored, ['吹き出し'])
  })
}

test('#8 下書きは締切の1日後まで残し、警告の記録は席と一緒に消す', async () => {
  const phone = await play()
  await phone.left(30000)
  await phone.show(false)
  const kept = () => Object.keys(phone.stored).filter(key => /^mk-(draft|warned):/.test(key)).length
  await reopen(phone, {session:{}})
  assert.equal(kept(), 2)
  await reopen(phone, {session:{}, at:roundEnd + 86400000})
  assert.equal(kept(), 0)
})

test('#8 残り30秒になったら「残り30秒！」を5秒間だけ表示する', async () => {
  const phone = await play()
  await phone.left(30001)
  assert.equal(phone.warning(), '')
  await phone.left(30000)
  assert.equal(phone.warning(), '残り30秒！')
  await phone.left(25001)
  assert.equal(phone.warning(), '残り30秒！')
  await phone.left(25000)
  assert.equal(phone.warning(), '')
})

test('#8 残り30秒の表示は1つの回に1度だけで、次の作品と次の回ではまた出す', async () => {
  let phone = await play()
  await phone.left(30000)
  assert.equal(phone.warning(), '残り30秒！')
  await phone.left(20000)
  await phone.update({deadline:phone.now + 31000})
  assert.equal(phone.clock(), '31')
  await phone.left(29000)
  assert.equal(phone.warning(), '')
  await phone.show(false)
  await phone.show(true)
  await phone.tick()
  assert.equal(phone.warning(), '')
  phone = await reopen(phone)
  await phone.tick()
  assert.equal(phone.clock(), '29')
  assert.equal(phone.warning(), '')
  for (const next of [{game:2, round:1}, {game:2, round:2}]) {
    await phone.update({...next, deadline:phone.now + 60000, autoUntil:phone.now + 65000})
    assert.equal(phone.warning(), '')
    await phone.left(30000)
    assert.equal(phone.warning(), '残り30秒！')
    await phone.left(20000)
    assert.equal(phone.warning(), '')
  }
})

test('#8 保存領域が使えない端末でも、残り30秒の表示は繰り返さない', async () => {
  const phone = await play()
  phone.run("localStorage.setItem = () => { throw Error('QuotaExceededError') }")
  await phone.left(30000)
  assert.equal(phone.warning(), '残り30秒！')
  await phone.left(20000)
  assert.equal(phone.warning(), '')
})

test('#8 脱稿した人には残り30秒を出さず、30秒を切ってから開いた人には1度出す', async () => {
  const sent = await play({view:{submitted:[true,false]}})
  await sent.left(30000)
  assert.equal(sent.clock(), '30')
  assert.equal(sent.warning(), '')
  const late = await play({at:roundEnd - 12000})
  await late.tick()
  assert.equal(late.warning(), '残り30秒！')
  await late.left(7000)
  assert.equal(late.warning(), '')
})

test('#8 残り30秒の表示中に脱稿したら、送信の完了を待たずに消す', async () => {
  const phone = await play()
  await phone.left(30000)
  assert.equal(phone.warning(), '残り30秒！')
  phone.node('submit').onclick()
  assert.equal(phone.warning(), '')
  await flush()
  await phone.left(29000)
  assert.equal(phone.node('submit').textContent, '脱稿済み')
  assert.equal(phone.warning(), '')
})

test('#8 脱稿が届いたあとの状態取得に失敗しても、残り30秒を出さない', async () => {
  const phone = await play()
  await phone.tick()
  phone.node('submit').onclick()
  phone.online = false
  await flush()
  assert.equal(phone.view.submitted[0], true)
  await phone.left(30000)
  assert.equal(phone.clock(), '30')
  assert.equal(phone.warning(), '')
})

test('#8 残り30秒の表示中に締切や次の場面になったら消す', async () => {
  const phone = await play({at:roundEnd - 2000})
  await phone.left(1)
  assert.equal(phone.warning(), '残り30秒！')
  await phone.left(0)
  assert.equal(phone.warning(), '')
  const other = await play({at:roundEnd - 20000})
  await other.tick()
  assert.equal(other.warning(), '残り30秒！')
  await other.update({phase:'show'})
  assert.equal(other.warning(), '')
})

test('#8 タブを隠している間に30秒を切ったら、再表示したときに残り30秒を出す', async () => {
  const phone = await play()
  await phone.tick()
  await phone.show(false)
  await phone.left(30000)
  await phone.left(20000)
  assert.equal(phone.warning(), '')
  await phone.show(true)
  assert.equal(phone.warning(), '残り30秒！')
  await phone.tick()
  assert.equal(phone.clock(), '20')
  assert.equal(phone.warning(), '残り30秒！')
  await phone.left(15000)
  assert.equal(phone.warning(), '')
})

for (const [sleep, clock, warning] of [[10000, '15', '残り30秒！'], [60000, '0', '']]) {
  test('#8 端末が' + sleep / 1000 + '秒眠って時計が止まったら、締切を過ぎた分には残り30秒を出さない', async () => {
    const phone = await play()
    await phone.left(35000)
    await phone.show(false)
    phone.now += 10000 + sleep
    phone.slept += sleep
    phone.online = false
    await phone.show(true)
    await phone.tick()
    assert.equal(phone.clock(), '確認中')
    // The page cannot reach the server. It goes by the time that passed on either clock.
    assert.equal(phone.warning(), warning)
    phone.online = true
    await phone.tick()
    assert.equal(phone.clock(), clock)
    assert.equal(phone.warning(), warning)
  })
}

test('#8 タブを再表示したら、次の状態取得が成功するまで「確認中」にする', async () => {
  const phone = await play()
  await phone.tick()
  assert.equal(phone.clock(), '90')
  await phone.show(false)
  phone.now += 20000
  phone.online = false
  await phone.show(true)
  assert.equal(phone.clock(), '確認中')
  await phone.tick()
  assert.equal(phone.clock(), '確認中')
  phone.online = true
  await phone.tick()
  assert.equal(phone.clock(), '70')
})

test('#8 タブを隠す前に始めた状態取得が届いても「確認中」のままにする', async () => {
  const phone = await play()
  await phone.tick()
  let release
  phone.hold = new Promise(done => release = done)
  await phone.tick()
  await phone.show(false)
  await phone.show(true)
  phone.hold = null
  release()
  await flush()
  phone.run('clock()')
  assert.equal(phone.clock(), '確認中')
  await phone.tick()
  assert.equal(phone.clock(), '90')
})

test('#8 「確認中」の間も、締切になれば自動提出する', async () => {
  const phone = await play({at:roundEnd - 1000})
  await phone.tick()
  await phone.show(false)
  phone.hold = new Promise(() => {})
  await phone.show(true)
  await phone.left(0)
  assert.equal(phone.clock(), '確認中')
  assert.ok(phone.sent.includes('auto'))
})

test('#8 作画画面に時刻で表す締切を出さない', async () => {
  const phone = await play()
  await phone.tick()
  assert.equal(phone.clock(), '90')
  assert.deepEqual(phone.texts().filter(text => /\d:\d\d/.test(text)), [])
  const work = source('index.html').match(/<section id="work"[^]*?<\/section>/)[0]
  assert.doesNotMatch(work, /締切/)
  assert.match(work, /<[^>]+id="timeWarning"[^>]*>/)
  const [warning] = work.match(/<[^>]+id="timeWarning"[^>]*>/)
  assert.match(warning, /role="status"/)
  assert.match(warning, /\shidden[\s>]/)
})

test('#8 脱稿の応答が失われたら、状態を取り直すまで残り30秒を出さない', async () => {
  const phone = await play()
  await phone.left(40000)
  phone.online = false
  await phone.node('submit').onclick()
  await phone.left(30000)
  assert.equal(phone.warning(), '')
  // It did not arrive after all: the next status reply says so, and the warning is still owed.
  phone.online = true
  await phone.tick()
  await phone.tick()
  assert.equal(phone.warning(), '残り30秒！')
})

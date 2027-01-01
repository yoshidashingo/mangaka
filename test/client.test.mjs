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

function openApp(fetch, {hash = '#invite=test', stored = {}, hostname = 'localhost', moved = [], session = {}} = {}) {
  const timeouts = []
  const context = vm.createContext({
    window:{
      createStudio:() => ({reset() {}, lock() {}, png:() => 'data:image/png;base64,AA', revision:1}),
      createScreening:() => ({busy() {}, clear() {}, render() {}}), scrollTo() {}
    },
    document:documentStub(),
    location:{hostname, pathname:'/', search:'?room=r', hash, origin:'http://localhost', replace(url) { moved.push(url) }},
    sessionStorage:storage(session),
    localStorage:storage(stored),
    history:{replaceState() {}}, performance:{now:() => 0},
    AbortSignal:{timeout(ms) { assert.ok(ms >= 0); timeouts.push(ms); return {} }},
    setInterval() {}, clearInterval() {}, setTimeout() {}, clearTimeout() {},
    URL, URLSearchParams, Error, fetch, crypto:globalThis.crypto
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

// Issue #8. The fake Worker's clock is the only server time and is sent as X-Server-Time.
// Date.now() is the device clock, shifted per page. performance.now() is the page's own timer.
const T0 = 1_800_000_000_000
const markup = source('index.html')
const seat = token => ({'manga:r':JSON.stringify({token})})

function worker(view = {}) {
  const w = {now:T0, version:1, requests:[], failState:false, failAuto:0, gate:null}
  w.view = {phase:'draw', game:1, round:1, seat:0, players:['A','B'], submitted:[false,false], ready:[false,false],
    continuing:[false,false], panelOptions:[4,6], panelCount:4, theme:{title:'題', sub:''}, role:'起', prompt:'描く',
    draftSeq:0, showDone:false, expiresAt:T0 + 86400000, deadline:T0 + 90000, ...view}
  w.update = change => { Object.assign(w.view, change); w.version++ }
  w.fetch = async (url, options = {}) => {
    const at = w.now, gate = w.gate, fail = w.failState
    w.requests.push({url, method:options.method, at})
    if (url === '/api/health') return {ok:true, json:async () => ({})}
    const headers = new Map([['X-Server-Time', String(at)]])
    if (options.method === 'GET') {
      const s = structuredClone({...w.view, version:w.version, autoUntil:w.view.deadline + 5000})
      if (gate) await gate
      if (fail) throw new TypeError('offline')
      return {ok:true, status:200, headers, json:async () => s}
    }
    if (url.endsWith('/auto') && w.failAuto > 0 && w.failAuto--) return {ok:false, status:500}
    if (url.endsWith('/auto') || url.endsWith('/submit'))
      w.update({submitted:w.view.submitted.map((sent, i) => sent || i === w.view.seat)})
    return {ok:true, status:200, headers, json:async () => ({version:w.version})}
  }
  return w
}

async function openRoom(w, {shift = 0, stored = {}, session = seat('t')} = {}) {
  const listeners = {}, nodes = {}
  // #timeWarning starts as the markup says.
  const tag = /<[^>]*id="timeWarning"[^>]*>/.exec(markup)?.[0] ?? ''
  nodes.timeWarning = Object.assign(element(), {hidden:/ hidden[ >]/.test(tag)})
  const p = {shift, t:0, nodes, noise:0}
  p.studio = {revision:1, restored:0, reset() {}, lock() {}, restore() { p.studio.restored++ },
    png:() => 'data:image/png;base64,AA', finishPng:() => 'data:image/png;base64,AA'}
  class Device extends Date { static now() { return w.now + p.shift } }
  const doc = documentStub({getElementById:id => nodes[id] ??= element(),
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn) }})
  const noise = function () { p.noise++ }
  const context = vm.createContext({
    window:{createStudio:() => p.studio, createScreening:() => ({busy() {}, clear() {}, render() {}}), scrollTo() {}},
    document:doc, location:{hostname:'localhost', pathname:'/', search:'?room=r', hash:'', origin:'http://localhost', replace() {}},
    sessionStorage:storage(session), localStorage:storage(stored), history:{replaceState() {}},
    performance:{now:() => p.t}, AbortSignal:{timeout:() => ({})},
    setInterval() {}, clearInterval() {}, setTimeout() {}, clearTimeout() {},
    URL, URLSearchParams, Error, fetch:w.fetch, crypto:globalThis.crypto, Date:Device,
    atob, Blob:class {}, createImageBitmap:async () => ({close() {}}),
    navigator:{vibrate:noise}, Audio:noise, AudioContext:noise, webkitAudioContext:noise,
    HTMLMediaElement:{prototype:{play:noise}}
  })
  p.run = code => vm.runInContext(code, context)
  p.run(source('app.js'))
  p.clock = () => p.run(`clock(); $('clock').textContent`)
  p.warning = () => [nodes.timeWarning.hidden, nodes.timeWarning.textContent]
  p.visible = on => {
    doc.hidden = !on
    for (const fn of listeners.visibilitychange ?? []) fn()
  }
  await flush()
  await flush()
  return p
}

const step = (w, pages, ms) => {
  w.now += ms
  for (const p of [pages].flat()) p.t += ms
}

test('#8 端末の時計が±120秒ずれても、作画中に変えても、残り秒数はサーバー基準と1秒以内', async () => {
  const w = worker()
  const pages = []
  for (const shift of [0, 120000, -120000]) pages.push(await openRoom(w, {shift}))
  const check = () => {
    const left = (w.view.deadline - w.now) / 1000
    for (const p of pages) {
      const shown = p.clock()
      assert.ok(Math.abs(Number(shown) - left) <= 1, p.shift + ': ' + shown + ' / ' + left)
    }
  }
  assert.deepEqual(pages.map(p => p.clock()), ['90', '90', '90'])
  step(w, pages, 30000)
  check()
  // The device clocks are changed in the middle of the round.
  pages[0].shift = 120000
  pages[1].shift = -120000
  pages[2].shift = 0
  for (let i = 0; i < 55; i++) {
    step(w, pages, 1000)
    check()
  }
  // Only the seconds are shown, never a time of day.
  for (const p of pages) for (const node of Object.values(p.nodes))
    assert.doesNotMatch(String(node.textContent), /[0-9]:[0-5][0-9]:[0-5][0-9]/)
})

test('#8 再読み込みの後も、端末の時計に関係なく残り秒数と下書きの復元が決まる', async () => {
  for (const shift of [0, 120000, -120000]) for (const left of [40000, -1000]) {
    const w = worker()
    w.now = w.view.deadline - left
    const stored = {'mk-draft:r:t':JSON.stringify({game:1, round:1, expiresAt:w.view.deadline, seq:2,
      data:{raster:'data:image/png;base64,AA'}})}
    const p = await openRoom(w, {shift, stored})
    const label = shift + '/' + left
    assert.equal(p.clock(), left > 0 ? '40' : '0', label)
    assert.equal(p.studio.restored, left > 0 ? 1 : 0, label)
    assert.equal(p.run('!!sheet.frozen'), left < 0, label)
  }
})

test('#8 端末の時計が進んでいても、起動時の片付けで締切前の下書きを消さない', async () => {
  const w = worker()
  w.now = w.view.deadline - 40000
  const draft = JSON.stringify({game:1, round:1, expiresAt:w.view.deadline, seq:2, data:{raster:'data:image/png;base64,AA'}})
  const stored = {'mk-draft:r:t':draft,
    'mk-seat:r:t':JSON.stringify({room:'r', auth:{token:'t'}, name:'A', expiresAt:w.view.expiresAt})}
  const p = await openRoom(w, {shift:120000, stored, session:{}})
  assert.equal(stored['mk-draft:r:t'], draft)
  p.run(`$('returns').children[0].onclick()`)
  await flush()
  await flush()
  assert.deepEqual([p.studio.restored, p.clock()], [1, '40'])
})

test('#8 タブを再表示したら、その後に送った状態取得が成功するまで「確認中」。失敗中も締切後もそのまま', async () => {
  const w = worker({deadline:T0 + 60000})
  const p = await openRoom(w)
  assert.equal(p.clock(), '60')
  // A status check sent before the tab is hidden is answered late.
  let release
  w.gate = new Promise(done => release = done)
  p.run('poll()')
  w.gate = null
  p.visible(false)
  // The Worker moves on 20 s but the page's timer only 17 s, as after a short sleep.
  w.now += 20000
  p.t += 17000
  p.visible(true)
  assert.deepEqual([p.clock(), p.run(`$('clock').dataset.checking`)], ['確認中', 'true'])
  release()
  await flush()
  assert.equal(p.clock(), '確認中')
  w.failState = true
  for (let i = 0; i < 3; i++) {
    await p.run('poll()')
    step(w, p, 1000)
    assert.equal(p.clock(), '確認中')
  }
  w.failState = false
  await p.run('poll()')
  // Taken from that reply: the page's own estimate would read 40.
  assert.deepEqual([p.clock(), p.run(`$('clock').dataset.checking`)], ['37', 'false'])

  // While status checks fail, it stays past the estimated deadline instead of showing 0.
  const w2 = worker({deadline:T0 + 10000})
  const q = await openRoom(w2)
  q.visible(false)
  w2.failState = true
  q.visible(true)
  for (let i = 0; i < 12; i++) {
    await q.run('poll()')
    step(w2, q, 1000)
    assert.equal(q.clock(), '確認中')
  }
  assert.equal(q.run('sheet.frozen'), true)
  w2.failState = false
  await flush()
  await q.run('poll()')
  assert.equal(q.clock(), '0')
})

test('#8 締切での凍結と自動提出は、端末の時計のずれ・作画中の変更・「確認中」で変わらない', async () => {
  const runs = []
  for (const [shift, change, hide] of [[0, 0, false], [120000, 0, false], [-120000, 0, false],
    [0, 120000, false], [0, -120000, false], [120000, 0, true]]) {
    const w = worker({deadline:T0 + 10000})
    w.failAuto = 1
    const p = await openRoom(w, {shift})
    const seen = []
    let label
    for (let ms = 0; ms <= 16000; ms += 250) {
      if (ms === 5000) {
        p.shift += change
        // Shown again while every status check fails, so #clock reads 「確認中」 from here on.
        if (hide) {
          w.failState = true
          p.visible(false)
          p.visible(true)
        }
      }
      if (ms === 9000 || ms === 10000) p.studio.revision++
      const shown = p.clock()
      if (ms === 9000 || ms === 10000) seen.push(p.run('!!sheet.frozen'), p.run(`$('submit').disabled`))
      if (ms === 12000) label = shown
      await flush()
      step(w, p, 250)
    }
    runs.push({seen, label, sent:w.requests.filter(r => r.method === 'POST').map(r => r.url.split('/').pop() + '@' + (r.at - T0))})
  }
  for (const {seen, sent} of runs) assert.deepEqual({seen, sent}, {seen:runs[0].seen, sent:runs[0].sent})
  assert.deepEqual(runs[0].seen, [false, false, true, true])
  assert.deepEqual(runs[0].sent, ['draft@0', 'draft@9000', 'auto@10000', 'auto@10500'])
  assert.deepEqual(runs.map(r => r.label), ['0', '0', '0', '0', '0', '確認中'])
})

test('#8 残り30秒で「残り30秒！」を5秒間出す。端末の時計のずれや変更で早まったり延びたりしない', async () => {
  for (const [shift, change] of [[0, 0], [120000, 0], [-120000, 0], [0, 120000], [0, -120000]]) {
    const w = worker({deadline:T0 + 35000})
    const p = await openRoom(w, {shift})
    const seen = []
    for (let ms = 0; ms <= 12000; ms += 250) {
      if (ms === 4750 || ms === 7000) p.shift += change
      seen.push([ms, p.clock(), ...p.warning()])
      step(w, p, 250)
    }
    const label = shift + '/' + change
    assert.deepEqual(seen.find(([, , hidden]) => !hidden), [5000, '30', false, '残り30秒！'], label)
    assert.ok(seen.every(([ms, , hidden]) => hidden === (ms < 5000 || ms >= 10000)), label)
    assert.equal(p.noise, 0)
  }
  assert.doesNotMatch(source('app.js'), /vibrate|Audio|[.]play[(]/)
})

test('#8 「残り30秒！」は部屋・席・回ごとに1回だけ。再読み込み・再表示・時刻の補正では再び出さない', async () => {
  const w = worker({deadline:T0 + 31000})
  const stored = {}, session = seat('t')
  const p = await openRoom(w, {stored, session})
  assert.deepEqual(p.warning(), [true, ''])
  step(w, p, 1000)
  p.clock()
  assert.deepEqual(p.warning(), [false, '残り30秒！'])
  // Reloaded 1 s after it appeared and again with 20 s left, with the device clock off either way.
  step(w, p, 1000)
  const a = await openRoom(w, {shift:120000, stored, session})
  assert.equal(a.warning()[0], true)
  step(w, [p, a], 9000)
  const b = await openRoom(w, {shift:-120000, stored, session})
  for (const page of [p, a, b]) {
    page.clock()
    assert.equal(page.warning()[0], true)
  }
  // The Worker's time goes back, so 30 s is crossed a second time.
  w.now -= 13000
  await p.run('poll()')
  assert.equal(p.clock(), '33')
  step(w, p, 4000)
  assert.deepEqual([p.clock(), p.warning()[0]], ['29', true])
  // Hidden and shown again, then the device clock moves back and forth.
  p.visible(false)
  step(w, p, 4000)
  p.visible(true)
  await flush()
  assert.deepEqual([p.clock(), p.warning()[0]], ['25', true])
  for (const shift of [-120000, 120000, 0]) {
    p.shift = shift
    p.clock()
    assert.equal(p.warning()[0], true)
  }
  // The next round, and round 1 of the next game, each show it once.
  for (const change of [{round:2}, {game:2, round:1}]) {
    w.update({...change, deadline:w.now + 31000, submitted:[false, false]})
    await p.run('poll()')
    assert.deepEqual([p.clock(), p.warning()[0]], ['31', true])
    step(w, p, 1000)
    p.clock()
    assert.deepEqual(p.warning(), [false, '残り30秒！'])
    step(w, p, 6000)
    p.clock()
    assert.equal(p.warning()[0], true)
    assert.equal((await openRoom(w, {stored, session})).warning()[0], true)
  }
  // Another seat held in the same browser has its own record.
  assert.deepEqual((await openRoom(w, {stored, session:seat('u')})).warning(), [false, '残り30秒！'])
})

test('#8 脱稿した人には出さず、表示中に脱稿や締切になったらすぐ消す。締切の後には出さない', async () => {
  // Submitted with 45 s left: neither a reload nor showing the tab again brings it.
  const w = worker({deadline:T0 + 45000})
  const stored = {}, session = seat('t')
  const p = await openRoom(w, {stored, session})
  p.run(`$('submit').onclick()`)
  await flush()
  await flush()
  assert.equal(p.run(`$('submit').textContent`), '脱稿済み')
  step(w, p, 25000)
  const q = await openRoom(w, {stored, session})
  p.visible(false)
  p.visible(true)
  for (let i = 0; i <= 20; i++) {
    await flush()
    for (const page of [p, q]) {
      page.clock()
      assert.equal(page.warning()[0], true)
    }
    step(w, [p, q], 1000)
  }
  // Opened with 20 s left: shown at once, for five seconds.
  const w2 = worker({deadline:T0 + 20000})
  const r = await openRoom(w2)
  assert.deepEqual(r.warning(), [false, '残り30秒！'])
  step(w2, r, 4500)
  r.clock()
  assert.equal(r.warning()[0], false)
  step(w2, r, 1000)
  r.clock()
  assert.equal(r.warning()[0], true)
  // A submission 2 s after it appeared hides it by the render that shows 脱稿済み.
  const w3 = worker({deadline:T0 + 20000})
  const s = await openRoom(w3)
  step(w3, s, 2000)
  s.run(`$('submit').onclick()`)
  await flush()
  await flush()
  assert.deepEqual([s.run(`$('submit').textContent`), s.warning()[0]], ['脱稿済み', true])
  // Opened with 3 s left: hidden at the deadline.
  const w4 = worker({deadline:T0 + 3000})
  const d = await openRoom(w4)
  assert.equal(d.warning()[0], false)
  step(w4, d, 3000)
  d.clock()
  assert.equal(d.warning()[0], true)
  // Opening or showing the tab at or after the deadline never shows it.
  for (const shift of [0, 120000, -120000]) for (const late of [0, 2000]) {
    const e = await openRoom(worker({deadline:T0 - late}), {shift})
    e.clock()
    assert.equal(e.warning()[0], true)
    const w5 = worker({deadline:T0 + 35000})
    const f = await openRoom(w5, {shift})
    f.visible(false)
    step(w5, f, 35000 + late)
    f.visible(true)
    await flush()
    f.clock()
    assert.equal(f.warning()[0], true)
  }
})

test('#8 タブを隠している間は出したことにせず、再表示したら「確認中」の間でも1回出す', async () => {
  for (const before of ['none', 'failing', 'submitted', 'warned']) {
    const w = worker({deadline:T0 + 40000})
    const p = await openRoom(w)
    if (before === 'warned') {
      step(w, p, 10000)
      p.clock()
      assert.equal(p.warning()[0], false)
      step(w, p, 6000)
    }
    if (before === 'submitted') {
      p.run(`$('submit').onclick()`)
      await flush()
      await flush()
    }
    p.visible(false)
    // The 30 s mark passes while the tab is hidden.
    while (w.view.deadline - w.now > (before === 'warned' ? 20000 : 25000)) {
      step(w, p, 1000)
      p.clock()
      assert.equal(p.warning()[0], true, before)
    }
    w.failState = before === 'failing'
    p.visible(true)
    assert.equal(p.clock(), '確認中', before)
    if (before === 'submitted' || before === 'warned') {
      await flush()
      p.clock()
      assert.equal(p.warning()[0], true, before)
      continue
    }
    // Shown at the visibilitychange, while #clock still reads 「確認中」.
    assert.deepEqual(p.warning(), [false, '残り30秒！'], before)
    await flush()
    assert.equal(p.clock(), before === 'failing' ? '確認中' : '25')
    step(w, p, 4500)
    p.clock()
    assert.equal(p.warning()[0], false)
    step(w, p, 1000)
    p.clock()
    assert.equal(p.warning()[0], true)
    // Neither a status check that works again nor showing the tab again brings it back.
    w.failState = false
    p.visible(false)
    p.visible(true)
    await flush()
    assert.deepEqual([p.clock(), p.warning()[0]], ['20', true])
  }
  // Shown again with 35 s left while every status check fails: it still comes at 30 s.
  const w = worker({deadline:T0 + 40000})
  const p = await openRoom(w)
  p.visible(false)
  step(w, p, 5000)
  w.failState = true
  p.visible(true)
  await flush()
  for (let left = 34; left >= 30; left--) {
    step(w, p, 1000)
    assert.deepEqual([p.clock(), ...p.warning()], ['確認中', left > 30, left > 30 ? '' : '残り30秒！'])
  }
})

test('#8 締切の後に戻った人には、サーバーが確定した状態を表示する', async () => {
  for (const shift of [0, 120000, -120000]) for (const next of ['grace', 'round', 'show']) {
    const w = worker({deadline:T0 + 40000})
    const p = await openRoom(w, {shift})
    p.visible(false)
    step(w, p, next === 'grace' ? 42000 : 50000)
    if (next === 'round') w.update({round:2, deadline:w.now + 60000, submitted:[false, false]})
    if (next === 'show') w.update({phase:'show', deadline:null, showAt:w.now, revealed:0, panels:[]})
    p.visible(true)
    await flush()
    const label = shift + ' ' + next
    assert.equal(p.warning()[0], true, label)
    assert.deepEqual([p.run(`$('work').hidden`), p.run(`$('show').hidden`)], [next === 'show', next !== 'show'], label)
    if (next === 'show') continue
    assert.deepEqual([p.clock(), p.run('sheet.round'), p.run('!!sheet.frozen')],
      next === 'round' ? ['60', 2, false] : ['0', 1, true], label)
  }
})

test('#8 作画画面に隠した「残り30秒！」の欄を置き、締切の時刻は出さず、320pxで幅を固定しない', () => {
  const work = markup.match(/<section id="work"[^]*?<[/]section>/)[0]
  assert.equal(markup.match(/id="timeWarning"/g).length, 1)
  assert.ok(work.includes('<p id="timeWarning" role="status" hidden></p>'))
  assert.doesNotMatch(work, /id="deadline"|締切/)
  assert.doesNotMatch(source('app.js'), /toLocaleTimeString|'deadline'/)
  const rule = source('style.css').match(/#timeWarning *[{][^}]*[}]/)[0]
  assert.ok(rule.includes('max-width:calc(100% - 16px)'))
  assert.doesNotMatch(rule, /(^|[ ;{])(min-)?width: *[0-9]+px/)
})

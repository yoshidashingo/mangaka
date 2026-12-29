const $ = id => document.getElementById(id)
const text = (id, value) => $(id).textContent = value
let actionNotice = ''
function notice(message) {
  actionNotice = message
  text('notice', message)
}
let room = new URLSearchParams(location.search).get('room')
const invite = new URLSearchParams(location.hash.slice(1)).get('invite')
const key = () => 'manga:' + room
let auth = room && JSON.parse(sessionStorage.getItem(key()))
let state, busy = false, polling = false, closed = false
let lastChange = Date.now(), lastPoll = 0, pollTimer, serverOffset = 0
const base = '/api/rooms'
const path = () => base + '/' + encodeURIComponent(room)
const studio = window.createStudio($('studio'))
const screening = window.createScreening($('show'), {
  now: () => serverNow(),
  load: async (index,game) => (await api(path()+'/panel/'+index+'?game='+game)).blob(),
  reveal: index => act('/reveal',{index}), resume: () => act('/continue'), notice
})

function closeRoom(left = false) {
  if (closed && !left) return
  closed = true
  clearInterval(pollTimer)
  sessionStorage.removeItem(key())
  for (const id of ['entry','lobby','work','show','end']) $(id).hidden = true
  $('left').hidden = !left
  $('ended').hidden = left
  clearTimeout(cueTimer)
  screening.clear()
  studio.reset()
  notice('')
}

async function api(url, body, timeout = 10000) {
  const headers = {'Content-Type':'application/json'}
  if (auth) headers.Authorization = 'Bearer ' + auth.token
  const res = await fetch(url, {
    method:body ? 'POST' : 'GET', body:JSON.stringify(body), headers,
    cache:'no-store', redirect:'error', signal:AbortSignal.timeout(timeout)
  })
  if (res.ok) return res
  if (auth && (res.status === 401 || res.status === 404 && url === path())) {
    closeRoom()
    throw Error('')
  }
  if (res.status === 409 && (await res.json().catch(() => null))?.code === 'ROOM_EXPIRING')
    throw Error('部屋の期限が近いため、新しい部屋を作ってください。')
  throw Error({
    400:'名前・お題または原稿を確認してください。',
    403:'招待URLまたは操作できる人を確認してください。',
    404:'部屋が見つかりません。招待URLを確認してください。',
    409:auth ? '進行状況が変わりました。画面を確認してください。' : '満席または開始済みです。',
    413:'原稿が大きすぎます。1 MiB以内にしてください。'
  }[res.status] || '通信できません。もう一度お試しください。')
}

function controls() {
  if (closed) return
  $('go').disabled = busy
  if (!state) return
  const host = state.seat === 0
  const flags = state.phase === 'lobby' ? state.ready : state.continuing
  for (const el of document.querySelectorAll('#cards button,#roll,#free button,#keyword'))
    el.disabled = busy || !host
  $('panelCount').disabled = busy || !host || state.panelOptions.length < 2
  $('leave').disabled = $('ready').disabled = $('end').disabled = busy
  $('start').disabled = busy || !host || state.players.length < 2 || !flags.every(Boolean)
  screening.busy(busy)
  clock()
}

// Keep async work tied to a single sheet, even when a poll advances the game.
let sheet
const serverNow = () => performance.now() + serverOffset
const pending = page => !closed && page === sheet && state.phase === 'draw' && !state.submitted[state.seat]
const maxPngLength = 22 + 4 * Math.ceil(1048576 / 3)

function newSheet(s) {
  studio.reset()
  $('submit').disabled = false
  sheet = {
    game:s.game, round:s.round, restoring:s.draftSeq > 0,
    seq:s.draftSeq || 0, saved:0, saveAt:0, retryAt:0,
    // A reload after the deadline must never submit a fresh blank canvas.
    joinedLate:serverNow() >= s.deadline
  }
  text('draftStatus', '時間切れで自動提出')
}

async function restoreDraft(page) {
  page.loading = true
  text('draftStatus', '下書きを復元中…')
  try {
    const res = await api(path()+'/draft?game='+page.game+'&round='+page.round)
    const image = await createImageBitmap(await res.blob())
    try {
      if (!pending(page)) return
      studio.load(image)
      page.seq = Number(res.headers.get('X-Draft-Seq')) || page.seq
      page.restoring = false
      text('draftStatus', '下書き保存済み')
    } finally { image.close() }
  } catch {
    if (pending(page)) {
      page.retryAt = performance.now() + 1200
      text('draftStatus', '下書きの復元を再試行します')
    }
  } finally { page.loading = false }
}

async function saveDraft(page) {
  const revision = studio.revision
  if (page.saving || revision === page.saved || page.restoring || page.frozen) return
  page.saving = true
  page.saveAt = performance.now() + 3000
  const seq = ++page.seq
  try {
    const png = studio.png()
    if (png.length > maxPngLength) {
      text('draftStatus', '1 MiB超過・線を減らしてください')
      return
    }
    await api(path()+'/draft',{game:page.game,round:page.round,seq,png},
      Math.min(10000, Math.max(0, state.deadline - serverNow())))
    if (pending(page) && !page.frozen) {
      page.saved = revision
      text('draftStatus', revision === studio.revision ? '下書き保存済み' : '変更あり・自動保存待ち')
    }
  } catch {
    if (pending(page) && !page.frozen) text('draftStatus', '下書き保存を再試行します')
  } finally { page.saving = false }
}

async function submitAtDeadline(page) {
  // Freeze once. A retry sends exactly the same pixels, including any unfinished stroke.
  page.sending = true
  text('draftStatus', '自動提出中…')
  try {
    page.png ??= studio.png()
    if (page.png.length > maxPngLength) {
      page.done = true
      text('draftStatus', '容量超過・保存済みの原稿を使用')
      return
    }
    // Restarting a slow upload would discard its progress. Allow it the whole grace period.
    await api(path()+'/auto',{game:page.game,round:page.round,png:page.png,untouched:studio.revision === 0},
      Math.max(0, state.autoUntil - serverNow()))
    page.done = true
    if (pending(page)) {
      text('draftStatus', '自動提出済み')
      await poll()
    }
  } catch {
    if (pending(page)) {
      page.retryAt = performance.now() + 450
      text('draftStatus', '自動提出を再試行します')
      // A slow status check must not hold the upload lock past the grace period.
      void poll()
    }
  } finally { page.sending = false }
}

function clock() {
  if (closed || state?.phase !== 'draw') return
  const page = sheet
  const now = serverNow()
  if (now >= state.deadline) page.frozen = true
  const seconds = page.frozen ? 0 : Math.ceil((state.deadline - now) / 1000)
  if ($('clock').textContent !== String(seconds)) text('clock', seconds)
  const locked = busy || !pending(page) || page.frozen || page.restoring
  if ($('submit').disabled !== locked) {
    $('submit').disabled = locked
    studio.lock(locked)
  }
  if (!pending(page)) return
  if (page.restoring) {
    if (!page.loading && !page.frozen && performance.now() >= page.retryAt) restoreDraft(page)
    if (page.frozen) text('draftStatus', '保存済みの原稿で確定中')
  } else if (page.frozen) {
    text('submit','締切')
    if (page.joinedLate || now >= state.autoUntil) text('draftStatus','提出状況を確認中')
    else if (!page.sending && !page.done && performance.now() >= page.retryAt) submitAtDeadline(page)
  } else {
    if (studio.revision !== page.saved && $('draftStatus').textContent === '下書き保存済み')
      text('draftStatus', '変更あり・自動保存待ち')
    if (performance.now() >= page.saveAt) saveDraft(page)
  }
}
setInterval(clock, 150)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && sheet && pending(sheet) && serverNow() < state.deadline) saveDraft(sheet)
})

function lobby(s) {
  const replay = s.phase === 'show'
  const flags = replay ? s.continuing : s.ready
  const theme = replay ? s.nextTheme : s.theme
  const count = s.players.length
  const length = replay ? s.nextPanelCount ?? s.panelCount : s.panelCount
  $('invite').parentElement.hidden = !auth.invite || replay || s.seat !== 0 || count === 4
  $('leave').hidden = replay
  text('leaveHelp', replay ? '' : '端末を替えるときは招待URLを手元に残し、退出してから入り直してください。通信が切れただけでは席は空きません。')
  $('ready').hidden = replay
  $('ready').setAttribute('aria-pressed', String(flags[s.seat]))
  text('ready', flags[s.seat] ? '準備を取り消す' : '準備完了')
  $('formatChoice').hidden = count < 2
  if ($('panelCount').dataset.players !== String(count)) {
    $('panelCount').dataset.players = count
    $('panelCount').replaceChildren(...s.panelOptions.map((n,i) =>
      new Option((i ? n === 3 ? '短編' : '長編' : '標準')+'　'+n+'コマ（'+n/count+'回）', n)))
  }
  $('panelCount').value = String(length)
  Array.from($('seats').children).forEach((el,i) => {
    el.classList.toggle('me', i === s.seat)
    el.querySelector('span').textContent = s.players[i] ? '' : '？'
    el.querySelector('b').textContent = s.players[i] || '空席'
    el.querySelector('small').textContent = !s.players[i] ? '' :
      (i === 0 ? '主催者　' : '') + (flags[i] ? '準備完了' : replay ? '上映中' : '準備中')
  })
  text('start', count < 2 ? 'あと1人で開始可' : s.seat ? '主催者が開始します' :
    !flags.every(Boolean) ? '準備待ち '+flags.filter(Boolean).length+'/'+count : '執筆開始！')
  text('current', theme.title)
  $('free').hidden = $('roll').hidden = s.seat !== 0
  s.themes.forEach(({title,sub},id) => {
    let b = $('cards').children[id]
    if (!b) {
      b = document.createElement('button')
      b.type = 'button'
      for (const tag of ['span','b','small']) b.append(document.createElement(tag))
      b.onclick = () => act('/theme',{id})
      $('cards').append(b)
    }
    b.children[1].textContent = title
    b.children[2].textContent = sub
    b.setAttribute('aria-pressed', title === theme.title)
  })
}

function showPrompt(visible) {
  $('prompt').hidden = !visible
  text('hidePrompt', visible ? '指示を隠す' : '指示を見る')
}

function render(s) {
  if (closed || (state && s.version <= state.version)) return
  const prev = state
  if (prev?.phase === 'draw' && s.phase !== 'draw') studio.lock(true)
  lastChange = Date.now()
  state = s
  const waiting = s.phase === 'lobby' || s.phase === 'show' && s.continuing[s.seat]
  $('entry').hidden = true
  $('lobby').hidden = !waiting
  $('work').hidden = s.phase !== 'draw'
  $('show').hidden = waiting || s.phase !== 'show'
  $('end').hidden = s.phase !== 'show' || s.seat !== 0 || !s.showDone
  const length = waiting ? s.nextPanelCount ?? s.panelCount : s.panelCount
  text('format', s.players.length+'人の編集部　'+(s.players.length > 1 ? length+'コマ' : '招待受付中'))
  if (prev?.phase !== s.phase || prev?.round !== s.round || prev?.continuing[s.seat] !== s.continuing[s.seat]) {
    notice('')
    window.scrollTo(0,0)
  }
  if (waiting) lobby(s)
  else if (s.phase === 'draw') {
    if (prev?.phase !== 'draw' || prev.game !== s.game || prev.round !== s.round) {
      screening.clear()
      newSheet(s)
      $('work').dataset.round = s.round
      for (const id of ['role','prompt']) text(id, s[id])
      text('topic', s.theme.title)
      text('round', '第'+s.round+'回 / 全'+(s.panelCount / s.players.length)+'回')
      text('deadline', new Date(s.deadline).toLocaleTimeString('ja-JP'))
      showPrompt(true)
    }
    const sent = s.submitted[s.seat]
    $('finish').dataset.sent = String(sent)
    text('submit', sent ? '脱稿済み' : '完成！ 脱稿')
    if (sent) text('draftStatus', sheet.done ? '自動提出済み' : '提出済み')
    text('tally', '提出 '+s.submitted.filter(Boolean).length+' / '+s.players.length+'人')
  } else screening.render(s)
  controls()
}

let cueTimer
async function refresh() {
  const started = performance.now()
  const res = await api(path())
  const received = performance.now()
  const s = await res.json()
  if (!state || state.version <= s.version) serverOffset = Number(res.headers.get('X-Server-Time')) - (started + received) / 2
  render(s)
  clearTimeout(cueTimer)
  if (!closed && state?.phase === 'show' && state.showAt && !state.showDone) {
    // Poll close to each scheduled reveal, independent of the regular heartbeat.
    const cue = state.showAt + state.revealed * state.panelMs
    cueTimer = setTimeout(poll, Math.max(100, cue - serverNow() + 25))
  }
}

const retry = '再接続中です。提出状況を確認してください。'
async function poll() {
  if (closed || polling || document.hidden) return
  lastPoll = Date.now()
  polling = true
  try {
    await refresh()
    if ($('notice').textContent !== actionNotice) text('notice', actionNotice)
  } catch (err) {
    if (!closed) text('notice', err.name === 'Error' ? err.message : retry)
  }
  finally { polling = false }
}

function connect() {
  const link = new URL('/', location.origin)
  link.searchParams.set('room', room)
  history.replaceState(null,'',link)
  if (auth.invite) {
    link.hash = new URLSearchParams({invite:auth.invite})
    $('invite').value = link.href
  }
  $('entry').hidden = true
  document.addEventListener('visibilitychange', poll)
  pollTimer = setInterval(() => {
    const now = Date.now()
    const awaitingStart = state?.players.length >= 2 &&
      (state.phase === 'lobby' ? state.ready[state.seat] : state.continuing[state.seat])
    if (awaitingStart || state?.phase === 'draw' || now - lastChange < 120000 || now - lastPoll >= 10000) poll()
  }, 1000)
  poll()
}

async function act(action, body = {}) {
  if (closed || busy || (!action && auth) || (action && !state)) return
  busy = true
  controls()
  notice('')
  try {
    if (!action) {
      const name = $('name').value.trim()
      if (!name) return notice('名前を入力してください。')
      const res = room ? await api(path()+'/join',{name,invite}) : await api(base,{name})
      auth = await res.json()
      if (room && invite) auth.invite = invite
      room ||= auth.room
      sessionStorage.setItem(key(), JSON.stringify(auth))
      connect()
      return
    }
    const game = state.game
    if (action === '/roll') {
      const cards = $('cards').children
      const n = 12 + Math.floor(Math.random()*6)
      for (let i=0; i<=n; i++) {
        const b = cards[i%6]
        b.classList.add('rolling')
        await new Promise(r => setTimeout(r,50+i*i))
        b.classList.remove('rolling')
      }
      if (closed || game !== state.game || $('lobby').hidden) return
      action = '/theme'
      body = {id:n%6}
    }
    const response = await api(path()+action, {...body, game})
    if (action === '/end' && (await response.json()).ended) return closeRoom()
    if (action === '/leave' && (await response.json()).left) {
      if (auth.invite) {
        $('returnLink').href = $('invite').value
        $('leftInvite').value = $('invite').value
        $('leftDetails').hidden = false
      }
      history.replaceState(null,'','/')
      return closeRoom(true)
    }
    await refresh()
  } catch (err) {
    if (action === '/submit' && (state.phase !== 'draw' || state.round !== body.round ||
        state.submitted[state.seat] || sheet.frozen)) return
    if (!closed) notice(err.name === 'Error' ? err.message : '通信に失敗しました。状態を確認して再試行してください。')
    if (action === '/length') $('panelCount').value = state.nextPanelCount ?? state.panelCount
  } finally { busy = false; controls() }
}

$('enter').onsubmit = e => { e.preventDefault(); act() }
$('free').onsubmit = e => {
  e.preventDefault()
  const keyword = $('keyword').value.trim()
  if (keyword) act('/theme',{keyword})
  else notice('キーワードを入力してください。')
}
$('panelCount').onchange = e => act('/length',{panelCount:Number(e.target.value)})
$('ready').onclick = () => act('/ready',{ready:!state.ready[state.seat]})
$('roll').onclick = () => act('/roll')
$('start').onclick = () => act('/start')
$('hidePrompt').onclick = () => showPrompt($('prompt').hidden)
$('submit').onclick = () => {
  const png = studio.finishPng()
  if (png.length > maxPngLength) return notice('原稿が1 MiBを超えました。線やトーンを減らしてください。')
  act('/submit',{round:state.round,png})
}
$('leave').onclick = () => {
  const message = state.seat === 0 && state.players.length > 1 ? '次の人に主催者を引き継ぎます。' : ''
  if (confirm('この席を空けます。'+message+'全員の準備が解除され、戻るときは空席への再参加になります。退出しますか？')) act('/leave')
}
$('end').onclick = () => {
  if (confirm('全員の部屋を解散し、作品を削除します。みんなの保存は済みましたか？')) act('/end')
}
async function copyLink(input) {
  try {
    await navigator.clipboard.writeText(input.value)
    notice('招待URLをコピーしました。')
  } catch {
    input.select()
    notice('選択した招待URLをコピーしてください。')
  }
}
$('copy').onclick = () => copyLink($('invite'))
$('copyLeft').onclick = () => copyLink($('leftInvite'))
if (auth) connect()
else if (room) {
  $('formatChoice').hidden = true
  text('hint','名前を入力して招待されたルームに参加しましょう。')
  text('go','ルームに参加')
  if (!invite) {
    $('go').disabled = true
    notice('主催者から届いた招待URLを開いてください。')
  }
}
// The corner label is only a hint for testers; the game never waits for it.
fetch('/api/health').then(res => res.json()).then(({version}) => {
  if (!version) return
  const at = new Date(version.timestamp).toLocaleString('ja-JP', {
    timeZone:'Asia/Tokyo', month:'numeric', day:'numeric', hour:'2-digit', minute:'2-digit'
  })
  text('version', 'v ' + version.id.slice(0, 8) + '　' + at)
}).catch(() => {})

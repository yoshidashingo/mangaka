// The game moved to mangaka.yuru.games. A browser stays on the old address only
// while it still holds a seat or an unsent drawing, which are kept per address
// (at most 24 hours). /api is not moved, so open tabs keep working.
function holdsOldSeat() {
  try {
    // A tab's seat has no expiry of its own; the record saved beside it does.
    // Without that record the seat may have just been taken, so the tab stays.
    const tabHolds = Object.keys(sessionStorage).some(k => {
      if (!k.startsWith('manga:')) return false
      try {
        const {token} = JSON.parse(sessionStorage.getItem(k))
        const saved = localStorage.getItem('mk-seat:' + k.slice(6) + ':' + token)
        return !saved || JSON.parse(saved).expiresAt > Date.now()
      } catch { return true }
    })
    if (tabHolds) return true
    return Object.keys(localStorage).some(k => {
      if (!/^mk-(seat|draft|claim):/.test(k)) return false
      try {
        const saved = JSON.parse(localStorage.getItem(k))
        return (saved.expiresAt ?? saved.until) > Date.now()
      } catch { return false }
    })
  } catch { return false }
}
if (location.hostname === 'mangaka.section-9.workers.dev' && !holdsOldSeat()) {
  location.replace('https://mangaka.yuru.games' + location.pathname + location.search + location.hash)
  // Navigation takes a while on a slow line. Until then nothing may be tapped or run,
  // or a seat would be taken under the old address.
  document.documentElement.inert = true
  throw Error('moved to mangaka.yuru.games')
}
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
// The room token, not the pen name, authenticates a returning seat.
let transferKey = new URLSearchParams(location.hash.slice(1)).get('move')
if (transferKey) auth = null
const readLocal = key => {
  try { return JSON.parse(localStorage.getItem(key)) } catch { return null }
}
function writeLocal(key, data) {
  try {
    if (data == null) localStorage.removeItem(key)
    else localStorage.setItem(key,JSON.stringify(data))
    return true
  } catch { return false }
}
// A reload drops #move from the address: resume a claim that never got its answer.
const unfinished = room && !auth && !invite && readLocal('mk-claim:' + room)
if (!transferKey && unfinished?.until > Date.now()) transferKey = unfinished.key
function savedKeys(prefix) {
  try { return Object.keys(localStorage).filter(k=>k.startsWith(prefix)) } catch { return [] }
}
// A claim that can no longer be retried leaves nothing behind.
for (const k of savedKeys('mk-claim:')) if (!(readLocal(k)?.until > Date.now())) writeLocal(k, null)
const device = readLocal('mk-device') || globalThis.crypto?.randomUUID?.()
if (device) writeLocal('mk-device', device)
const resumeKey = () => 'mk-seat:'+room+':'+auth.token
const draftKey = () => 'mk-draft:'+room+':'+auth.token
const warnedKey = () => 'mk-warned:'+room+':'+auth.token
function cacheSeat(s) {
  if (!s.expiresAt || !auth) return
  const info = {room, auth, name:s.players[s.seat], expiresAt:s.expiresAt}
  writeLocal(resumeKey(), info)
  sessionStorage.setItem(key(),JSON.stringify(auth))
}
function rememberLayer() {
  if (!auth || !sheet || !pending(sheet) || sheet.restoring || sheet.frozen || !studio.draft ||
      studio.revision === sheet.cached || !studio.revision) return
  const data = studio.draft()
  if (!data) return
  if (writeLocal(draftKey(),{game:sheet.game,round:sheet.round,expiresAt:state.deadline,seq:sheet.seq,data}))
    sheet.cached = studio.revision
}
if (window.addEventListener) window.addEventListener('pagehide',rememberLayer)
function resumeMenu() {
  // A deadline is server time and the device clock can be off, so a draft gets a day of grace.
  for (const k of savedKeys('mk-draft:')) if (!(readLocal(k)?.expiresAt + 86400000 > Date.now())) writeLocal(k,null)
  let count = 0
  for (const k of savedKeys('mk-seat:')) {
    const saved = readLocal(k)
    if (!(saved?.expiresAt > Date.now())) {
      // The tab's copy goes with it, or nothing would show later that it expired.
      const tab = 'manga:' + saved?.room
      try { if (JSON.parse(sessionStorage.getItem(tab))?.token === saved.auth.token) sessionStorage.removeItem(tab) } catch {}
      writeLocal(k,null)
      continue
    }
    if (room && saved.room !== room) continue
    const b = document.createElement('button')
    b.textContent = saved.name+'先生として戻る　'+saved.room.slice(0,5)
    b.onclick = () => {
      room = saved.room
      auth = saved.auth
      sessionStorage.setItem(key(), JSON.stringify(auth))
      connect()
    }
    $('returns').append(b)
    count++
  }
  if (count) {
    const other = document.createElement('button')
    other.textContent = '別の人として参加する'
    other.onclick = () => {
      $('returns').hidden = true
      $('enter').hidden = false
      $('name').focus()
    }
    $('returns').append(other)
    $('enter').hidden = true
  }
}
function sweepRecords() {
  for (const k of savedKeys('mk-warned:')) if (!readLocal('mk-seat:' + k.slice(10))) writeLocal(k,null)
}
function showTransfer({key,until}) {
  const link = new URL(location.href)
  link.hash = new URLSearchParams({move:key})
  $('moveURL').value = link.href
  $('handoff').hidden = false
  const code = new TransferQR(0,0)
  code.addData(link.href)
  code.make()
  const canvas = $('qr')
  const n = code.getModuleCount()
  canvas.width = canvas.height = (n+8)*6
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.fillStyle = '#000'
  for (let y=0;y<n;y++) for (let x=0;x<n;x++) if (code.isDark(y,x)) ctx.fillRect((x+4)*6,(y+4)*6,6,6)
  setTimeout(()=>{ if ($('moveURL').value === link.href) $('handoff').hidden = true },Math.max(0,until-serverNow()))
}
function members(s,replay) {
  $('membership').hidden = replay
  $('recruit').hidden = !replay || s.seat !== 0 || s.players.length < 2 || !s.continuing.every(Boolean)
  text('roomNo',s.number ? s.number.slice(0,4)+' '+s.number.slice(4) : '')
  if (replay) return
  if ($('rename').dataset.name !== s.players[s.seat]) {
    $('rename').dataset.name = $('rename').value = s.players[s.seat]
    $('creditName').checked = s.named
  }
  if (!s.seat && !auth.invite) {
    api(path()+'/invite',{game:s.game}).then(r=>r.json()).then(({invite})=>{
      if (closed || state.seat) return
      auth.invite = invite
      const link = new URL(location.href)
      link.hash = new URLSearchParams({invite})
      $('invite').value = link.href
      $('invite').parentElement.hidden = state.players.length >= 4
      cacheSeat(state)
    }).catch(()=>{})
  }
  $('release').replaceChildren()
  s.release?.forEach((id,i)=>{
    if (!id) return
    const b = document.createElement('button')
    b.textContent = i ? s.players[i]+'の席を空ける' : '主催者を引き継ぐ'
    b.onclick = ()=>{ if (confirm(s.players[i]+'の席を空けますか？')) act('/release',{id}) }
    $('release').append(b)
  })
}
let state, busy = false, polling = false, closed = false
let lastChange = Date.now(), lastPoll = 0, pollTimer, serverOffset = 0
// A device may stop its monotonic clock while a tab is away. The time left is only shown
// again once a request that started after the latest return has corrected it.
let visits = 0, confirmed = 0
const clockUnconfirmed = () => confirmed < visits
// When the request behind serverOffset started, on both clocks.
let sampled = -Infinity, sampledWall = 0
// Until the clock is confirmed, a sleep may have gone uncounted by performance.now().
const uncounted = () => clockUnconfirmed() ?
  Math.max(0, Date.now() - sampledWall - (performance.now() - sampled)) : 0
const base = '/api/rooms'
const path = () => base + '/' + encodeURIComponent(room)
const studio = window.createStudio($('studio'))
const screening = window.createScreening($('show'), {
  now: () => serverNow(),
  load: async (index,game) => (await api(path()+'/panel/'+index+'?game='+game)).blob(),
  protect:active=>api(path()+'/saving',{game:state.game,active}),
  like: (index, reaction) => act('/like',{index, reaction}),
  reveal: index => act('/reveal',{index}), resume: () => act('/continue'), notice,
  exits:[$('depart'), $('end')]
})

function closeRoom(left = false) {
  if (closed && !left) return
  closed = true
  clearInterval(pollTimer)
  if (auth) {
    writeLocal(resumeKey(),null)
    writeLocal(draftKey(),null)
    writeLocal(warnedKey(),null)
  }
  sessionStorage.removeItem(key())
  $('rules').close()
  for (const id of ['entry','lobby','reading','work','show','end','depart']) $(id).hidden = true
  $('left').hidden = !left
  $('ended').hidden = left
  clearTimeout(cueTimer)
  screening.clear()
  studio.reset()
  notice('')
}

async function api(url, body, timeout = 10000) {
  const headers = {'Content-Type':'application/json','X-Mangaka-Credits':'1'}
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
    429:'しばらく待ってからお試しください。',
    413:'原稿が大きすぎます。1 MiB以内にしてください。'
  }[res.status] || '通信できません。もう一度お試しください。')
}

function controls() {
  if (closed) return
  $('go').disabled = $('join').disabled = busy
  if (!state) return
  const host = state.seat === 0
  const flags = state.phase === 'lobby' ? state.ready : state.continuing
  const voting = state.ballot && !state.ballot.result
  $('openVote').disabled = busy || !host || state.players.length < 2 ||
    (state.phase === 'show' && !flags.every(Boolean))
  for (const el of document.querySelectorAll('#roll,#free button,#keyword'))
    el.disabled = busy || !host || !!state.ballot
  for (const card of document.querySelectorAll('#cards button'))
    card.disabled = busy || (state.ballot ? !voting || serverNow() >= state.ballot.until : !host)
  $('duration').disabled = busy || !host
  $('panelCount').disabled = busy || !host || state.panelOptions.length < 2
  $('leave').disabled = $('back').disabled = $('decide').disabled = $('ready').disabled = $('end').disabled = busy
  $('start').disabled = busy || !!voting || !host || state.players.length < 2 || !flags.every(Boolean)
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
  const local = readLocal(draftKey())
  const editable = local?.game === s.game && local.round === s.round && local.expiresAt === s.deadline &&
    local.seq >= s.draftSeq && serverNow() < s.deadline ? local.data : null
  $('submit').disabled = false
  sheet = {
    game:s.game, round:s.round, restoring:!!editable || s.draftSeq > 0, editable,
    // Start past any upload still in flight from before a reload, so it cannot replace the restored art.
    seq:(editable ? local.seq : s.draftSeq) || 0, serverSeq:s.draftSeq || 0, saved:0, saveAt:0, retryAt:0,
    // A reload after the deadline must never submit a fresh blank canvas.
    joinedLate:serverNow() >= s.deadline
  }
  text('draftStatus', '時間切れで自動提出')
}

async function restoreDraft(page) {
  page.loading = true
  text('draftStatus', '下書きを復元中…')
  try {
    if (page.editable) {
      try {
        const bytes = Uint8Array.from(atob(page.editable.raster.split(',')[1]), c=>c.charCodeAt(0))
        const image = await createImageBitmap(new Blob([bytes],{type:'image/png'}))
        try {
          if (!pending(page)) return
          studio.restore(image,page.editable)
        } finally { image.close() }
        page.restoring = false
        page.saved = -1
        text('draftStatus','編集可能な下書きを復元')
        return
      } catch {
        page.editable = null
        if (!page.serverSeq) { page.restoring = false; return }
      }
    }
    const res = await api(path()+'/draft?game='+page.game+'&round='+page.round)
    const image = await createImageBitmap(await res.blob())
    try {
      if (!pending(page)) return
      studio.load(image)
      page.seq = Math.max(page.seq, Number(res.headers.get('X-Draft-Seq')) || 0)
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
  page.cached = undefined
  rememberLayer()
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

function warn(page) {
  const left = state.deadline - serverNow() - uncounted()
  if (busy || page.submitted || page.unsure || page.frozen || !pending(page) || left <= 0) page.warnUntil = 0
  else if (!page.warned && left <= 30000 && !document.hidden) {
    page.warned = true
    const last = readLocal(warnedKey())
    if (last?.game !== page.game || last.round !== page.round) {
      writeLocal(warnedKey(),{game:page.game,round:page.round})
      page.warnUntil = performance.now() + 5000
      $('timeWarning').hidden = false
      // Screen readers announce text that changes in a region already on the page.
      text('timeWarning','残り30秒！')
    }
  }
  $('timeWarning').hidden = !(performance.now() < page.warnUntil)
}

function clock() {
  if (!closed && state?.phase === 'reading') text('readTime', Math.max(0,Math.ceil((state.readUntil-serverNow())/1000)))
  if (!closed && state?.ballot && !state.ballot.result) {
    const seconds = Math.max(0, Math.ceil((state.ballot.until - serverNow()) / 1000))
    const label = seconds ? '投票 残り' + seconds + '秒' : '投票終了・集計中'
    if ($('voteTime').textContent !== label) {
      text('voteTime', label)
      if (!seconds) for (const card of $('cards').children) card.disabled = true
    }
  }
  if (closed || state?.phase !== 'draw') {
    $('timeWarning').hidden = true
    return
  }
  const page = sheet
  const now = serverNow()
  if (now >= state.deadline) page.frozen = true
  const seconds = page.frozen ? 0 : Math.ceil((state.deadline - now) / 1000)
  const left = clockUnconfirmed() ? '確認中' : String(seconds)
  if ($('clock').textContent !== left) {
    text('clock', left)
    $('clock').classList.toggle('checking', clockUnconfirmed())
  }
  warn(page)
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
  if (document.hidden) rememberLayer()
  if (document.hidden && sheet && pending(sheet) && serverNow() < state.deadline) saveDraft(sheet)
  if (!document.hidden) {
    visits++
    clock()
  }
})

function ballotPanel(s) {
  const ballot = s.ballot
  const voting = ballot && !ballot.result
  $('lobby').classList.toggle('voting', !!voting)
  $('openVote').hidden = s.seat !== 0 || !!ballot
  $('votePanel').hidden = !ballot
  $('voteTime').hidden = !voting
  $('free').hidden = $('roll').hidden = s.seat !== 0 || !!ballot
  text('themeLabel', voting ? '共通のお題' : ballot ? '投票結果' : '選択中')
  $('result').hidden = !ballot?.result
  if (!ballot) return
  if (voting) {
    const mine = ballot.mine == null ? '未投票' : 'あなたの票：' + s.themes[ballot.mine].title
    text('voteStatus', ballot.cast + '/' + s.players.length + '人が投票済み　' + mine)
  } else {
    const {winner, counts} = ballot.result
    const theme = s.phase === 'show' ? s.nextTheme : s.theme
    const id = winner ?? s.themes.findIndex(t=>t.title === theme.title)
    $('art').dataset.id = id < 0 ? 6 : id
    // The demo assigns theme_0 to free entries. Label it so the picture
    // cannot be mistaken for an extra character in the writing prompt.
    const custom = id < 0 || id === 6
    text('artCaption',custom ? '自由お題の共通イラスト' : '')
    const art = $('art')
    art.setAttribute('aria-label',custom ? '自由お題の共通イラスト' : theme.title)
    if (art.dataset.ballot !== String(ballot.id)) {
      art.dataset.ballot = String(ballot.id)
      const picture = new Image()
      const show = () => {
        art.dataset.status = 'loading'
        text('artState','絵を読み込んでいます…')
        $('artRetry').hidden = true
        picture.src = '/themeimage.webp'
        picture.decode().then(()=>{
          if (art.dataset.ballot !== String(ballot.id)) return
          const cell = custom ? 0 : id
          const size = picture.naturalWidth / 4.08
          const x = (picture.naturalWidth - size) * [.12,.5,.88][cell%3]
          const y = (picture.naturalHeight - size) * (cell < 3 ? .09 : .91)
          const ctx = art.getContext('2d')
          ctx.clearRect(0,0,art.width,art.height)
          ctx.drawImage(picture,x,y,size,size,0,0,art.width,art.height)
          art.dataset.status = 'ready'
          text('artState','')
        }).catch(()=>{
          if (art.dataset.ballot !== String(ballot.id)) return
          art.dataset.status = 'error'
          text('artState','絵を読み込めませんでした')
          $('artRetry').hidden = false
        })
      }
      $('artRetry').onclick = show
      show()
    }
    text('winner',theme.title)
    text('description',theme.sub)
    const tied = winner != null && counts.filter(n => n === counts[winner]).length > 1
    text('outcome','お題決定！ '+(counts[winner] ?? 0)+'票'+(tied ? '（同票のため抽選）' : ''))
    text('voteStatus', winner == null ? '全員未投票のため、元のお題に決定' :
      (tied ? '最多同票のため抽選' : '最多票') + 'で決定！ ' + s.themes[winner].title + '（' + counts[winner] + '票）')
  }
}

// The theme screen is a view of the lobby. A chosen card is only sent when the
// host confirms it, so nobody else sees a theme that is still being considered.
let pick = null
function showPicker(open) {
  $('lobby').classList.toggle('picking', open)
  if (!open) pick = null
}
function movePicker(open) {
  showPicker(open)
  themeCards(state)
  window.scrollTo(0,0)
  $(open ? 'back' : 'choose').focus()
}
const themeId = (s,theme) => s.themes.findIndex(t => t.title === theme.title)

function themeCards(s) {
  const theme = s.phase === 'show' ? s.nextTheme : s.theme
  const voting = s.ballot && !s.ballot.result
  const choosing = s.seat === 0 && !s.ballot
  if (!choosing || pick >= s.themes.length || pick === themeId(s,theme)) pick = null
  while ($('cards').children.length > s.themes.length) $('cards').lastChild.remove()
  s.themes.forEach(({title,sub},id) => {
    let b = $('cards').children[id]
    if (!b) {
      b = document.createElement('button')
      b.type = 'button'
      const art = document.createElement('span')
      const words = document.createElement('span')
      art.className = 'pic'
      art.dataset.id = id
      words.className = 'words'
      words.append(document.createElement('b'), document.createElement('small'))
      b.append(art, words)
      b.onclick = () => {
        if (state.ballot) return act('/vote',{id,ballot:state.ballot.id})
        pick = id
        themeCards(state)
      }
      $('cards').append(b)
    }
    if (id === 6) b.children[0].title = '自由お題の共通イラスト'
    const [name, note] = b.children[1].children
    name.textContent = title
    note.textContent = s.ballot?.result ? s.ballot.result.counts[id] + '票　' + sub : sub
    b.setAttribute('aria-pressed', voting ? id === s.ballot.mine : pick == null ? title === theme.title : id === pick)
  })
  $('deck').classList.toggle('choosing', choosing)
  text('decide', choosing ? 'このお題にする' : '待合室に戻る')
  text('choose', choosing ? 'お題を選ぶ' : voting ? '投票する' : 'お題カードを見る')
}

function lobby(s) {
  const replay = s.phase === 'show'
  const flags = replay ? s.continuing : s.ready
  const theme = replay ? s.nextTheme : s.theme
  const count = s.players.length
  const length = replay ? s.nextPanelCount ?? s.panelCount : s.panelCount
  $('invite').parentElement.hidden = !auth.invite || replay || s.seat !== 0 || count === 4
  $('leave').hidden = replay
  $('leaveHelp').hidden = !replay
  text('leaveHelp', '約30秒通信が途切れると結果画面に戻ります。再び参加を選んでください。')
  $('duration').value = String(s.seconds ?? 90)
  const remaining = flags.filter(flag => !flag).length
  members(s,replay)
  ballotPanel(s)
  const voting = s.ballot && !s.ballot.result
  const step = voting ? 'カードを選んで1人1票！ 全員投票か20秒で確定' :
    !replay && !flags[s.seat] ? '① あなたも「準備完了」を押してください' :
    count < 2 ? '参加者をもう1人招待してください' :
    remaining ? (replay ? '次の話への参加待ち' : 'あなたは準備完了') + '（あと' + remaining + '人）' :
    s.seat === 0 ? '全員準備完了！「執筆開始！」を押してください' : '全員準備完了！主催者の開始を待ちましょう'
  if ($('nextStep').textContent !== step) text('nextStep', step)
  $('ready').hidden = replay
  $('ready').setAttribute('aria-pressed', String(flags[s.seat]))
  $('formatChoice').hidden = count < 2
  if ($('panelCount').dataset.players !== String(count)) {
    $('panelCount').dataset.players = count
    $('panelCount').replaceChildren(...s.panelOptions.map((n,i) =>
      new Option((i ? n === 3 ? '短編' : '長編' : '標準')+'　'+n+'コマ（1人'+n/count+'枚）', n)))
  }
  $('panelCount').value = String(length)
  Array.from($('seats').children).forEach((el,i) => {
    el.classList.toggle('me', i === s.seat)
    el.classList.toggle('vacant', !s.players[i])
    el.querySelector('em').textContent = !s.players[i] ? '' :
      [i === s.seat && '自分', i === 0 && '主催'].filter(Boolean).join('・')
    el.querySelector('b').textContent = s.players[i] || '空席'
    el.classList.toggle('prepared', !!flags[i])
    el.querySelector('small').textContent = !s.players[i] ? '' :
      flags[i] ? '✓ 準備完了' : s.away?.[i] ? '離席中（席を保持）' : replay ? '上映中' : '準備中'
  })
  text('start', voting ? '投票終了を待っています' : count < 2 ? 'あと1人で開始可' :
    remaining ? '準備待ち '+(count-remaining)+' / '+count : s.seat ? '主催者が開始します' : '執筆開始！')
  text('headcount', count+' / 4人')
  text('current', voting ? '投票中' : theme.title)
  $('topicArt').hidden = voting
  $('topicArt').dataset.id = Math.max(0,themeId(s,theme))
  themeCards(s)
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
  cacheSeat(s)
  if (s.phase !== 'draw' || s.submitted[s.seat] || (prev && prev.round !== s.round)) writeLocal(draftKey(),null)
  $('reading').hidden = s.phase !== 'reading'
  $('depart').hidden = !s.showDone || s.continuing[s.seat]
  const waiting = s.phase === 'lobby' || s.phase === 'show' && s.continuing[s.seat]
  $('entry').hidden = true
  $('lobby').hidden = !waiting
  $('work').hidden = s.phase !== 'draw'
  $('show').hidden = waiting || s.phase !== 'show'
  // The host can still dissolve the room while waiting for the next story.
  const docked = $('end').parentElement === $('depart').parentElement
  if (waiting && docked) $('show').after($('end'))
  else if (!waiting && !docked) $('depart').after($('end'))
  $('end').hidden = s.phase !== 'show' || s.seat !== 0 || !s.showDone
  const length = waiting ? s.nextPanelCount ?? s.panelCount : s.panelCount
  text('format', s.players.length < 2 ? 'あと1人以上招待しよう' :
    s.players.length+'人で全'+length+'コマ'+(waiting ? '（1人'+length/s.players.length+'枚）' : ''))
  if (prev?.phase !== s.phase || prev?.round !== s.round || prev?.continuing[s.seat] !== s.continuing[s.seat]) {
    notice('')
    window.scrollTo(0,0)
    // Nobody should lose drawing time behind the rules.
    if (!waiting) $('rules').close()
  }
  if (!waiting) showPicker(false)
  if (waiting) {
    const opened = s.ballot && !s.ballot.result && prev?.ballot?.id !== s.ballot.id
    // Voting starts on the cards for everyone. A result or a reset returns to the lobby.
    if (opened) {
      // The vote is short: nothing may cover it.
      $('rules').close()
      showPicker(true)
    }
    else if (prev?.ballot && !prev.ballot.result && !(s.ballot && !s.ballot.result)) showPicker(false)
    lobby(s)
    if (opened) $('votePanel').scrollIntoView({block:'start'})
    if (s.ballot?.result && (!prev?.ballot?.result || prev?.continuing[s.seat] !== s.continuing[s.seat])) $('result').scrollIntoView({block:'center'})
    if (prev?.ballot && !s.ballot) {
      notice('参加者が変わったため、投票をリセットしました。')
      $('nextStep').scrollIntoView({block:'center'})
    }
  } else if (s.phase === 'reading') {
    text('readTopic', s.theme.title)
    text('readSub', s.theme.sub)
    text('readRole', 'あなたの指示　' + s.role)
    text('readPrompt', s.prompt)
    $('reading').scrollIntoView({block:'center'})
  } else if (s.phase === 'draw') {
    text('readPrompt', '')

    if (prev?.phase !== 'draw' || prev.game !== s.game || prev.round !== s.round) {
      screening.clear()
      newSheet(s)
      $('work').dataset.round = s.round
      for (const id of ['role','prompt']) text(id, s[id])
      text('topic', s.theme.title)
      text('round', '第'+s.round+'回 / 全'+(s.panelCount / s.players.length)+'回')
      showPrompt(true)
    }
    const sent = s.submitted[s.seat]
    $('finish').dataset.sent = String(sent)
    text('submit', sent ? '脱稿済み' : '完成！ 脱稿')
    if (sent) text('draftStatus', sheet.done ? '自動提出済み' : '提出済み')
    const count = document.createElement('b')
    count.textContent = s.submitted.filter(Boolean).length+' / '+s.players.length+'人'
    $('tally').replaceChildren('提出 ', count)
  } else screening.render(s)
  controls()
}

let cueTimer
async function refresh() {
  const visit = visits
  const unsure = sheet?.unsure ? sheet : null
  const started = performance.now()
  const startedWall = Date.now()
  const res = await api(path())
  const received = performance.now()
  const s = await res.json()
  // This request left after a submit got no answer, so it tells whether the sheet arrived.
  if (unsure) unsure.unsure = false
  // A slow reply must not replace the sample of a request that started after it.
  if (!state || state.version <= s.version && started >= sampled) {
    sampled = started
    sampledWall = startedWall
    serverOffset = Number(res.headers.get('X-Server-Time')) - (started + received) / 2
    confirmed = Math.max(confirmed, visit)
  }
  render(s)
  clearTimeout(cueTimer)
  if (!closed && state?.phase === 'reading') {
    cueTimer = setTimeout(poll, Math.max(100, state.readUntil-serverNow()+25))
  } else if (!closed && state?.ballot && !state.ballot.result && state.ballot.until > serverNow()) {
    cueTimer = setTimeout(poll, state.ballot.until - serverNow() + 25)
  } else if (!closed && state?.phase === 'show' && state.showAt && !state.showDone) {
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
      (state.phase === 'lobby' || state.continuing[state.seat])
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
      const number = $('number').value.replace(/[ -]/g,'')
      const target = room ? path()+'/join' : number ? '/api/number' : base
      const retryKey = 'mk-request:'+(room || number || 'new')
      const joinKey = sessionStorage.getItem(retryKey) || globalThis.crypto?.randomUUID?.()
      if (joinKey) sessionStorage.setItem(retryKey,joinKey)
      const res = await api(target,{name,invite,number,joinKey,device,named:$('named').checked,public:$('listed').checked})
      sessionStorage.removeItem(retryKey)
      auth = await res.json()
      if (room && invite) auth.invite = invite
      room ||= auth.room
      sessionStorage.setItem(key(), JSON.stringify(auth))
      connect()
      return
    }
    const game = state.game
    const page = sheet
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
      pick = n%6
      return themeCards(state)
    }
    const response = await api(path()+action, {...body, game})
    if (action === '/submit') page.submitted = true
    if (action === '/theme') pick = null
    if (action === '/transfer') showTransfer((await response.json()).transfer)
    if (action === '/depart') return closeRoom(true)
    if (action === '/end' && (await response.json()).ended) return closeRoom()
    if (action === '/leave' && (await response.json()).left) {
      history.replaceState(null,'','/')
      return closeRoom(true)
    }
    await refresh()
  } catch (err) {
    // An error of our own means the server answered. Anything else may have reached it.
    if (action === '/submit' && err.name !== 'Error') sheet.unsure = true
    if (action === '/submit' && (state.phase !== 'draw' || state.round !== body.round ||
        state.submitted[state.seat] || sheet.frozen)) return
    if (!closed) notice(err.name === 'Error' ? err.message : '通信に失敗しました。状態を確認して再試行してください。')
    if (action === '/duration') $('duration').value = state.seconds ?? 90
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
$('duration').onchange = e => act('/duration',{seconds:Number(e.target.value)})
$('panelCount').onchange = e => act('/length',{panelCount:Number(e.target.value)})
$('ready').onclick = () => act('/ready',{ready:!state.ready[state.seat]})
$('roll').onclick = () => act('/roll')
$('openVote').onclick = () => act('/ballot')
$('choose').onclick = () => movePicker(true)
$('back').onclick = () => movePicker(false)
$('decide').onclick = async () => {
  if (pick != null) await act('/theme',{id:pick})
  // A failed request keeps the choice, so it can be confirmed again.
  if (pick == null && !closed && !$('lobby').hidden) movePicker(false)
}
$('start').onclick = () => act('/start',{ballot:state.ballot?.id})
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
$('profile').onclick = () => act('/profile',{name:$('rename').value.trim(),named:$('creditName').checked})
$('transfer').onclick = () => act('/transfer')
$('moveCopy').onclick = () => copyLink($('moveURL'))
$('recruit').onclick = () => {
  if (confirm('全員が続行を選択しました。前作を削除して参加者を募集しますか？')) act('/recruit')
}
$('depart').onclick = () => {
  if (!screening.saving && confirm('保存は済みましたか？ 退出後はこの作品を開けません。')) act('/depart')
}
let claimAttempt
$('claim').onclick = async () => {
  $('claim').disabled = true
  // Kept until the seat arrives, so a retry (or reopening the link) can recover a lost response.
  const store = 'mk-claim:' + room
  const saved = readLocal(store)
  claimAttempt = saved?.key === transferKey ? saved.attempt : claimAttempt || globalThis.crypto?.randomUUID?.()
  if (claimAttempt) writeLocal(store, {key:transferKey, attempt:claimAttempt, until:Date.now() + 300000})
  try {
    auth = await (await api(path()+'/claim',{key:transferKey,device,attempt:claimAttempt})).json()
    writeLocal(store, null)
    sessionStorage.setItem(key(), JSON.stringify(auth))
    connect()
  } catch {
    $('claim').disabled = false
    notice('移動できませんでした。通信を確認して、もう一度押してください。期限切れ・使用済み・開始済みの場合は移動できません。')
  }
}
$('number').oninput = e => {
  // Leave an unfinished IME conversion alone; compositionend comes back here.
  if (e?.isComposing) return
  // A Japanese IME types full-width digits.
  const digits = $('number').value.normalize('NFKC').replace(/\D/g,'').slice(0,8)
  if ($('number').value !== digits) $('number').value = digits
  text('go',$('number').value ? '番号で参加' : 'ルームを作る')
}
$('number').oncompositionend = () => $('number').oninput()
$('join').onclick = e => {
  if ($('number').value) return
  e.preventDefault()
  notice('部屋番号を入力してください。')
  $('number').focus()
}
$('rulesHome').onclick = $('rulesLobby').onclick = () => $('rules').showModal()
$('rulesClose').onclick = () => $('rules').close()
$('byNumber').hidden = !!room
if (transferKey) {
  history.replaceState(null,'','/?room='+encodeURIComponent(room))
  $('enter').hidden = true
  $('claim').hidden = false
  text('hint','引き継ぐと移動元の端末では操作できなくなります。')
} else if (!auth) {
  resumeMenu()
  sweepRecords()
  if (!room) api('/api/open').then(r=>r.json()).then(({enabled,rooms,reportEmail})=>{
    if (!enabled) return
    $('visibility').hidden = false
    for (const row of rooms) {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = row.number.slice(0,4)+' '+row.number.slice(4)+'　'+row.count+'人　募集'+Math.floor(row.elapsed/60000)+'分'
      button.onclick = ()=>{ $('number').value=row.number; $('number').oninput() }
      $('directory').append(button)
    }
    const report = document.createElement('a')
    report.href = 'mailto:' + reportEmail + '?subject=' + encodeURIComponent('漫画家になろう 迷惑行為の連絡') +
      '&body=' + encodeURIComponent('ルーム番号、日時、状況をお知らせください。招待URLや移動URLは記載しないでください。')
    report.textContent = '迷惑行為の連絡先'
    $('directory').append(report)
  }).catch(()=>{})
}
if (auth) connect()
else if (room && !transferKey) {
  $('formatChoice').hidden = true
  $('hint').hidden = true
  $('go').removeAttribute('aria-describedby')
  text('go','ルームに参加')
  if (!invite) {
    $('go').disabled = true
    notice('主催者から届いた招待URLを開いてください。')
  }
}
// The corner label is only a hint for testers; the game never waits for it.
fetch('/api/health').then(res => res.json()).then(({release}) => {
  if (release) text('version', 'v' + release)
}).catch(() => {})

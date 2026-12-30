// One set of decoded images per screening. Never request an unrevealed panel.
window.createScreening = function (container, {load, reveal, resume, notice, now, like, protect, exits = []}) {
  const element = (tag, value = '') => {
    const node = document.createElement(tag)
    node.textContent = value
    return node
  }
  const layer = (id, tag = 'div') => {
    const node = element(tag)
    node.id = id
    return node
  }
  const icon = path => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>'
  const title = element('h2')
  title.className = 'work-title'
  const counter = element('p')
  counter.className = 'counter'
  counter.setAttribute('role', 'status')
  const board = layer('board')
  const controls = element('footer')
  controls.className = 'dock'
  function button(id, label, handler) {
    const node = element('button', label)
    node.id = id
    node.type = 'button'
    node.onclick = handler
    controls.append(node)
    return node
  }
  let state, cards = [], locked = false, saving = false
  const next = button('next', 'めくる', () => reveal(state.revealed))
  const save = button('save', '', download)
  save.innerHTML = icon('M12 3v12M6 10l6 6 6-6M4 21h16') + 'PNGで保存'
  const again = button('continue', '続ける', () => resume())
  let hidden = false
  const toggle = button('toggleReactions','反応を隠す',()=>{
    hidden = !hidden
    container.classList.toggle('hide-reactions',hidden)
    toggle.textContent = hidden ? '反応を表示' : '反応を隠す'
  })
  // Instructions can be hidden on this device only: one button under the stage picture, one on the result.
  let promptsHidden = false
  const promptToggle = button('toggleInstructions','指示を隠す',switchInstructions)
  const stageToggle = element('button','指示を隠す')
  stageToggle.id = 'stageInstructions'
  stageToggle.type = 'button'
  stageToggle.onclick = switchInstructions
  function switchInstructions() {
    promptsHidden = !promptsHidden
    container.classList.toggle('hide-instructions',promptsHidden)
    promptToggle.textContent = stageToggle.textContent = promptsHidden ? '指示を表示' : '指示を隠す'
  }
  const reactions = {'👍':'いいね','👏':'拍手','😆':'おもしろい'}

  function reactionBar(index) {
    const group = element('div')
    group.className = 'reactions'
    group.setAttribute('role','group')
    group.setAttribute('aria-label', (index + 1) + 'コマ目にリアクション')
    for (const icon of Object.keys(reactions)) {
      const node = element('button', icon)
      node.className = 'like'
      node.type = 'button'
      node.onclick = () => like(index, icon)
      group.append(node)
    }
    return group
  }

  function syncLike(group, index) {
    const legacy = state.likes?.[index]
    const response = state.reactions?.[index]
    group.hidden = !legacy && !response
    if (group.hidden) return
    const mine = response ? response.mine : legacy.mine ? '👍' : null
    for (const node of group.children) {
      const icon = node.textContent
      node.hidden = !response && icon !== '👍'
      node.disabled = locked || !!mine
      const used = response ? response.used.includes(icon) : legacy.count > 0
      node.classList.toggle('received', used)
      node.setAttribute('aria-label', reactions[icon] + (mine === icon ? 'を送りました' : used ? '（反応あり）' : ''))
      node.setAttribute('aria-pressed', String(mine === icon))
    }
  }
  const hint = element('details')
  hint.className = 'keep'
  hint.append(element('summary', '続ける・退出の前に保存してください'),
    element('p', '次話の開始、追加募集、解散、部屋の期限で前作は消えます。端末に保存した画像は残ります。SNS掲載前に他の作者に確認してください。'))
  controls.append(...exits, promptToggle, toggle, hint)

  // The stage always shows the latest revealed panel. Motion only decorates its arrival.
  const stage = layer('cinema')
  stage.hidden = true
  const rays = layer('rays')
  const scene = layer('scene')
  const frame = layer('frame')
  const spotlight = layer('spotlight')
  const boom = layer('boom', 'canvas')
  for (const node of [rays, boom]) node.setAttribute('aria-hidden', 'true')
  frame.append(spotlight, boom)
  const credit = layer('credit')
  const bar = layer('filmTime')
  const reel = layer('reel', 'ol')
  scene.append(frame, credit)
  stage.append(rays, scene, bar, reel)
  const sound = layer('sound', 'button')
  sound.type = 'button'
  sound.innerHTML = icon('M3 9v6h4l6 5V4L7 9zM17 8q3 4 0 8M20 5q5 7 0 14')
  const soundLabel = element('span')
  sound.append(soundLabel)
  container.replaceChildren(title, counter, board, stage, controls, sound)
  let audio, noise, muted = false
  let staged, cue, wobble
  function syncSound() {
    const enabled = !muted && audio?.state === 'running'
    soundLabel.textContent = enabled ? '効果音 ON' : '効果音 OFF'
    sound.setAttribute('aria-pressed', String(enabled))
  }
  function unlock() {
    if (muted || audio?.state === 'running') return
    try {
      if (!audio) {
        audio = new (window.AudioContext || window.webkitAudioContext)()
        audio.onstatechange = syncSound
      }
      audio.resume().then(syncSound).catch(syncSound)
    } catch { syncSound() }
  }
  for (const event of ['pointerdown','keydown','click']) document.addEventListener(event, e => {
    if (!sound.contains(e.target)) unlock()
  })
  sound.onclick = () => {
    muted = !muted && audio?.state === 'running'
    if (!muted) unlock()
    syncSound()
  }
  syncSound()

  // One hit per panel, at the moment the picture lands. Reuse the demo's 'doon' bass hit and descending 'zukoo' for the punchline.
  function hit(final) {
    if (muted || audio?.state !== 'running' || document.hidden) return
    const at = audio.currentTime
    const voice = audio.createOscillator()
    voice.type = final ? 'triangle' : 'sine'
    voice.frequency.setValueAtTime(final ? 940 : 160, at)
    voice.frequency.exponentialRampToValueAtTime(final ? 155 : 34, at + 0.42)
    const tone = audio.createGain()
    tone.gain.setValueAtTime(final ? 0.13 : 0.29, at)
    tone.gain.exponentialRampToValueAtTime(0.001, at + 0.46)
    voice.connect(tone).connect(audio.destination)
    voice.start(at)
    voice.stop(at + 0.47)
    if (!noise) {
      noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.4), audio.sampleRate)
      const data = noise.getChannelData(0)
      for (let i=0; i<data.length; i++) data[i] = Math.random()*2-1
    }
    const source = audio.createBufferSource()
    source.buffer = noise
    const filter = audio.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(920, at)
    filter.frequency.exponentialRampToValueAtTime(130, at + 0.36)
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0.17, at)
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.38)
    source.connect(filter).connect(gain).connect(audio.destination)
    source.start(at)
  }

  function face(index) {
    const node = element('i')
    node.className = 'face'
    // Without a seat the author is anonymous, or the Worker predates the icons.
    node.dataset.seat = state.artists?.[index] ?? ''
    return node
  }

  const missing = '原稿を受信できませんでした'
  // One element can only be in one place. The copies reuse the already decoded blob.
  function picture(card) {
    const image = new Image()
    image.alt = card.caption
    image.decoding = 'sync'
    image.src = card.url
    return image
  }

  function place(card) {
    if (card.image) card.art.replaceChildren(card.image)
    else card.art.textContent = missing
    card.frame.classList.add('revealed')
    card.tile.classList.add('revealed')
    card.slot.replaceChildren(card.image ? picture(card) : element('small', '未着'))
    card.ready = true
  }

  // Ends every motion. The finished picture is what the stylesheet draws without them.
  function still() {
    clearTimeout(cue)
    for (const node of [scene, rays, frame, boom, bar, ...credit.children, ...cards.map(card => card.slot)])
      for (const motion of node.getAnimations()) motion.cancel()
  }

  function drawBoom() {
    if (boom.dataset.drawn || !window.mangaParts) return
    boom.dataset.drawn = 'true'
    const part = window.mangaParts.create('sfx', 'ドン!!', 0, 0)
    const {width, height} = window.mangaParts.bounds(part)
    part.scale = 2
    boom.width = width * 2
    boom.height = height * 2
    part.x = width
    part.y = height
    window.mangaParts.draw(boom.getContext('2d'), part)
  }

  // Everything known about one panel, exactly as it looks once it has arrived.
  function stagePanel(card, index, content) {
    still()
    staged = card
    drawBoom()
    stage.classList.remove('waiting')
    spotlight.dataset.panel = String(index + 1)
    spotlight.replaceChildren(content)
    const band = element('div')
    band.className = 'band-author'
    const words = element('div')
    const number = element('strong', (index + 1) + 'コマ目')
    if (card.role) number.append(element('small', card.role))
    const drawn = element('span', '作画 ' + card.author)
    words.append(number, drawn)
    band.append(face(index), words)
    const order = element('div')
    order.className = 'order'
    const prompt = element('p', card.instruction.textContent)
    prompt.className = 'instruction'
    order.append(element('b', 'このコマの指示'), prompt, stageToggle)
    order.hidden = !prompt.textContent
    card.stageLike = reactionBar(index)
    credit.replaceChildren(band, order, card.stageLike)
    for (const other of cards) {
      other.tile.classList.toggle('current', other === card)
      if (other === card) other.tile.setAttribute('aria-current', 'true')
      else other.tile.removeAttribute('aria-current')
    }
  }

  function present(card, index) {
    place(card)
    // A slow panel must not replace the one that is showing now.
    if (state.showDone || index !== state.revealed - 1) return
    stagePanel(card, index, card.image ? picture(card) : element('span', missing))
    if (!state.showAt || document.hidden) return
    const remaining = state.showAt + (index + 1) * state.panelMs - now()
    // Catch up silently after a reload or a sleeping tab, without replaying old cues.
    if (remaining < state.panelMs * 0.35) return
    const last = index === state.panelCount - 1
    // A blank panel arrives before the stage is shown, so there is nothing to measure yet.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !frame.getBoundingClientRect().width) return hit(last)

    // The "?" turns over in the strip, and the picture grows out of it.
    const from = card.tile.getBoundingClientRect(), to = frame.getBoundingClientRect()
    const start = 'translate(' + (from.left + from.width/2 - to.left - to.width/2) + 'px,' +
      (from.top + from.height/2 - to.top - to.height/2) + 'px) scale(' + from.width/to.width + ')'
    const land = 400
    frame.animate([
      {transform:start + ' rotateY(90deg)'},
      {transform:start + ' rotateY(0deg)', offset:.3},
      {transform:'scale(1.06)', offset:.88},
      {transform:'none'}
    ], {duration:land, easing:'ease-in'})
    cue = setTimeout(() => hit(last), land)
    boom.animate([{transform:'scale(2.4) rotate(-14deg)', opacity:0}, {transform:'scale(.92)', opacity:1, offset:.6}, {transform:'none', opacity:1}],
      {delay:land, duration:240, fill:'backwards', easing:'ease-out'})
    rays.animate([{opacity:0, transform:'scale(1.5)'}, {opacity:1, transform:'none'}],
      {delay:land, duration:200, fill:'backwards', easing:'ease-out'})
    scene.animate(['none', 'translate(-7px,5px)', 'translate(6px,-4px)', 'translate(-3px,2px)', 'none'].map(transform => ({transform})),
      {delay:land, duration:300})
    const [band, order, likes] = credit.children
    band.animate([{transform:'translateX(110vw)'}, {transform:'none'}],
      {delay:land + 200, duration:300, fill:'backwards', easing:'cubic-bezier(.2,.9,.3,1)'})
    order.animate([{transform:'translateY(-26px) rotate(4deg) scale(1.12)', opacity:0}, {transform:'none', opacity:1}],
      {delay:land + 450, duration:300, fill:'backwards', easing:'ease-in'})
    likes.animate([{opacity:0}, {opacity:1}], {delay:land + 700, duration:150, fill:'backwards'})
    bar.animate([{transform:'scaleX(1)'}, {transform:'scaleX(0)'}], {duration:remaining, fill:'forwards'})
  }

  // The next "?" shakes just before its scheduled reveal. It needs nothing from the server.
  function tease() {
    clearTimeout(wobble)
    const card = cards[state.revealed]
    if (!state.showAt || state.showDone || !card) return
    const wait = state.showAt + state.revealed * state.panelMs - now() - 400
    if (wait < -200) return
    wobble = setTimeout(() => {
      if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      card.slot.animate([0, -9, 8, -7, 6, 0].map(turn => ({transform:'rotate(' + turn + 'deg)'})), {duration:400})
    }, Math.max(0, wait))
  }

  function clear() {
    clearTimeout(wobble)
    still()
    staged = null
    stage.hidden = true
    hint.open = false
    state = null
    for (const card of cards) if (card.url) URL.revokeObjectURL(card.url)
    cards = []
    for (const node of [board, reel, spotlight, credit]) node.replaceChildren()
  }

  function update() {
    if (!state) return
    const done = state.showDone
    const ready = cards.every(card => card.ready)
    container.classList.toggle('finished', !!done)
    stage.hidden = !!done
    sound.hidden = done || !state.showAt
    title.hidden = board.hidden = !done
    if (!done && !staged) {
      stage.classList.add('waiting')
      const words = element('p', state.revealed ? '原稿を読み込んでいます…' : state.showAt ? 'まもなく上映開始！' : '上映の準備ができました')
      spotlight.replaceChildren(element('strong', state.theme.title), words)
    }
    next.hidden = !!state.showAt || done || state.seat !== 0
    next.disabled = locked
    next.textContent = (state.revealed + 1) + 'コマ目をめくる'
    counter.textContent = done ? (state.likes ? '全コマ公開！ 絵文字で各コマに反応できます' : '全コマ公開！') :
      !state.revealed && state.showAt ? 'まもなく上映開始！' :
      state.revealed + ' / ' + state.panelCount + (state.showAt ? ' コマ上映中' : ' コマ公開')
    controls.hidden = !done && next.hidden
    save.hidden = again.hidden = hint.hidden = toggle.hidden = promptToggle.hidden = !done
    for (const [i, card] of cards.entries()) {
      if (!card.instruction) continue
      card.instruction.hidden = !card.instruction.textContent
      syncLike(card.like, i)
      if (staged === card) syncLike(card.stageLike, i)
    }
    save.disabled = !done || !ready || saving || locked
    again.disabled = locked || saving
  }

  async function fetchPanel(card, index, game) {
    card.art.textContent = '読込中…'
    try {
      const blob = await load(index, game)
      if (cards[index] !== card) return
      const image = new Image()
      image.alt = card.caption
      image.src = card.url = URL.createObjectURL(blob)
      // Refetching cannot repair a corrupt panel. Show it as missing so the rest can be saved.
      const valid = await image.decode().then(() => image.naturalWidth === 800 && image.naturalHeight === 600, () => false)
      if (cards[index] !== card) return
      if (valid) card.image = image
      present(card,index)
    } catch {
      if (cards[index] !== card) return
      if (card.url) URL.revokeObjectURL(card.url)
      const retry = () => {
        const node = element('button', '原稿を再読込')
        node.type = 'button'
        node.onclick = () => {
          node.disabled = true
          node.textContent = '読込中…'
          return fetchPanel(card, index, game)
        }
        return node
      }
      card.art.replaceChildren(retry())
      if (!state.showDone && index === state.revealed - 1) stagePanel(card, index, retry())
    }
    update()
  }

  function render(s) {
    if (state?.game !== s.game) {
      clear()
      title.textContent = s.theme.title
      board.dataset.count = reel.dataset.count = s.panelCount
      state = s
      const roles = s.panelCount === 3 ? '序破急' : s.panelCount === 4 ? '起承転結' : ''
      for (let i = 0; i < s.panelCount; i++) {
        const frame = element('figure')
        const label = roles ? '【' + roles[i] + '】' : ''
        const author = s.credits?.[i] ?? s.players[i % s.players.length]
        const caption = (i + 1) + 'コマ目' + label + '　作画　' + author
        const art = element('div', '？')
        art.className = 'panel-art'
        const tile = element('li')
        const slot = element('span', '？')
        tile.append(element('b', String(i + 1)), slot)
        reel.append(tile)
        const card = {frame, art, caption, author, tile, slot, role:roles[i]}
        cards.push(card)
        const heading = element('figcaption')
        const number = element('b', (i + 1) + 'コマ目')
        if (card.role) number.append(element('small', card.role))
        const byline = element('span')
        byline.className = 'author'
        byline.append(face(i), element('span', author))
        heading.append(number, byline)
        frame.append(heading, art)
        board.append(frame)
      }
    }
    const justFinished = s.showDone && !stage.hidden
    if (justFinished) still()
    state = s
    for (let i = 0; i < s.revealed; i++) {
      const card = cards[i]
      if (!card.instruction) {
        card.instruction = element('p')
        card.instruction.className = 'instruction'
        card.like = reactionBar(i)
        card.frame.append(card.instruction, card.like)
      }
      // An older Worker only supplies prompts at the end of the show.
      if (s.prompts?.[i]) card.instruction.textContent = s.prompts[i]
      if (card.requested) continue
      card.requested = true
      if (s.panels[i].blank) present(card,i)
      else fetchPanel(card, i, s.game)
    }
    update()
    tease()
    if (justFinished) container.scrollIntoView({block:'start',behavior:'instant'})
  }

  // Measure the export font, keeping emoji and combining sequences intact.
  function wrap(ctx, prompt) {
    const lines = []
    let line = ''
    for (const {segment} of new Intl.Segmenter('ja').segment(prompt)) {
      if (line && ctx.measureText(line + segment).width > 760) {
        lines.push(line)
        line = ''
      }
      line += segment
    }
    return [...lines, line]
  }

  async function download() {
    if (saving || !state || !cards.every(card => card.ready)) return
    saving = true
    update()
    try {
      // Everything exported is already loaded, so a lost connection must not block saving.
      if (protect) await protect(true).catch(()=>{})
      // Reserve enough space in every row for the longest instruction.
      const canvas = document.createElement('canvas')
      const columns = cards.length === 4 ? 2 : 3
      canvas.width = 40 + columns * 820
      const ctx = canvas.getContext('2d', {willReadFrequently:true})
      const promptFont = '700 26px sans-serif'
      ctx.font = promptFont
      const lines = state.prompts.map(prompt => wrap(ctx, prompt))
      const promptHeight = 36 * Math.max(...lines.map(row => row.length))
      const rowHeight = 680 + promptHeight
      canvas.height = 150 + rowHeight * Math.ceil(cards.length / columns)
      ctx.fillStyle = '#fff7df'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#16131c'
      ctx.textAlign = 'center'
      ctx.font = '900 30px sans-serif'
      ctx.fillText('漫画家になろう', canvas.width / 2, 43)
      ctx.font = '900 58px sans-serif'
      ctx.fillText('『' + state.theme.title + '』', canvas.width / 2, 114, canvas.width - 120)
      for (const [i, card] of cards.entries()) {
        const x = 30 + i % columns * 820, y = 140 + Math.floor(i / columns) * rowHeight
        ctx.fillStyle = '#16131c'
        ctx.fillRect(x - 5, y - 5, 810, 660 + promptHeight)
        ctx.fillStyle = 'white'
        ctx.font = '700 28px sans-serif'
        ctx.fillText(card.caption, x + 400, y + 638, 760)
        ctx.fillStyle = '#fff2b3'
        ctx.fillRect(x, y + 655, 800, promptHeight)
        ctx.fillStyle = '#16131c'
        ctx.font = promptFont
        lines[i].forEach((line, j) => ctx.fillText(line, x + 400, y + 682 + 36 * j, 760))
        if (card.image) ctx.drawImage(card.image, x, y)
        else {
          ctx.fillStyle = 'white'
          ctx.fillRect(x, y, 800, 600)
          ctx.fillStyle = '#16131c'
          ctx.fillText('原稿を受信できませんでした', x + 400, y + 310)
        }
      }
      const filename = 'mangaka-' + state.game + '-' + cards.length + '.png'
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw Error('png')
      const link = element('a')
      link.download = filename
      link.href = URL.createObjectURL(blob)
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    } catch {
      notice('PNGを作成できませんでした。もう一度お試しください。')
    } finally {
      if (protect) await protect(false).catch(()=>{})
      saving = false
      update()
    }
  }
  return { render, clear, get saving() { return saving }, busy(value) { locked = value; update() } }
}

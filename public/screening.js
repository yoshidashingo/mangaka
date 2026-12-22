// One set of decoded images per screening. Never request an unrevealed panel.
window.createScreening = function (container, {load, reveal, resume, notice, now}) {
  const element = (tag, value = '') => {
    const node = document.createElement(tag)
    node.textContent = value
    return node
  }
  const title = element('h2')
  const counter = element('p')
  counter.setAttribute('role', 'status')
  const board = element('div')
  board.id = 'board'
  const controls = element('div')
  controls.className = 'screen-controls'
  function button(id, label, handler) {
    const node = element('button', label)
    node.id = id
    node.type = 'button'
    node.onclick = handler
    controls.append(node)
    return node
  }
  let state, cards = [], locked = false, saving = false, open = false
  const next = button('next', 'めくる', () => reveal(state.revealed))
  const spoilers = button('spoilers', '種明かし', () => {
    open = !open
    for (const [i, card] of cards.entries()) {
      if (open) {
        const instruction = element('p', state.prompts[i])
        instruction.className = 'instruction'
        card.frame.append(instruction)
      } else card.frame.querySelector('.instruction')?.remove()
    }
    spoilers.textContent = open ? '指示を隠す' : '種明かし'
    spoilers.setAttribute('aria-pressed', String(open))
  })
  const save = button('save', 'PNGで保存', download)
  const again = button('continue', '続ける', () => resume())
  const hint = element('p', '「続ける」で同じ部屋のロビーへ。次の話を始めると前の作品は消えます。先に保存してください。')
  const stage = element('div')
  stage.id = 'cinema'
  stage.hidden = true
  const spotlight = element('div')
  spotlight.id = 'spotlight'
  const credit = element('div')
  credit.id = 'credit'
  const bar = element('div')
  bar.id = 'filmTime'
  stage.append(spotlight, credit, bar)
  const sound = element('button')
  sound.id = 'sound'
  sound.type = 'button'
  container.replaceChildren(title, counter, controls, hint, board, stage, sound)
  let audio, noise, muted = false, playing
  function syncSound() {
    const enabled = !muted && audio?.state === 'running'
    sound.textContent = enabled ? '♪ 効果音 ON' : '効果音をオンにする'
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
    if (e.target !== sound) unlock()
  })
  sound.onclick = () => {
    muted = !muted && audio?.state === 'running'
    if (!muted) unlock()
    syncSound()
  }
  syncSound()

  // Reuse the demo's 'doon' bass hit and descending 'zukoo' for the punchline.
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

  function place(card) {
    if (card.image) card.art.replaceChildren(card.image)
    else card.art.textContent = '原稿を受信できませんでした'
    card.frame.classList.add('revealed')
    card.ready = true
  }

  function settle() {
    if (!playing) return
    clearTimeout(playing.timer)
    place(playing)
    playing = null
    stage.hidden = true
    spotlight.classList.remove('landing')
    spotlight.replaceChildren()
    for (const el of [stage,spotlight,bar,credit]) {
      for (const anim of el.getAnimations()) anim.cancel()
    }
    update()
  }

  function present(card, index) {
    const duration = state.panelMs
    const remaining = state.showAt + (index + 1) * duration - now()
    // Catch up silently after a reload or a sleeping tab, without replaying old cues.
    if (!state.showAt || state.showDone || index !== state.revealed-1 ||
        document.hidden || remaining < duration*0.25) {
      place(card)
      return
    }
    settle()
    playing = card
    card.frame.scrollIntoView({block:'nearest',behavior:'instant'})
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    spotlight.dataset.panel = String(index + 1)
    spotlight.replaceChildren(card.image || element('span','原稿を受信できませんでした'))
    credit.textContent = card.caption
    stage.hidden = false
    const landMs = duration * 0.15
    const holdMs = Math.max(0,remaining - duration * 0.25)
    if (!reduced) spotlight.animate([
      {transform:'scale(.68) rotate(-5deg)',opacity:0.35},
      {transform:'scale(1.035) rotate(1deg)',offset:.66},
      {transform:'scale(1)',opacity:1}
    ], {duration:Math.min(280,holdMs),easing:'ease-out'})
    bar.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:holdMs,fill:'forwards'})
    card.timer = setTimeout(() => {
      if (playing !== card) return
      spotlight.classList.add('landing')
      const start = spotlight.getBoundingClientRect()
      const end = card.art.getBoundingClientRect()
      const x = end.left + end.width/2 - start.left - start.width/2
      const y = end.top + end.height/2 - start.top - start.height/2
      const target = 'translate('+x+'px,'+y+'px) scale('+end.width/start.width+','+end.height/start.height+')'
      if (!reduced) spotlight.animate([{transform:'none'},{transform:target}],{
        duration:landMs,fill:'forwards',easing:'cubic-bezier(.52,0,.18,1)'
      })
      stage.classList.add('dimming')
      credit.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'})
      card.timer = setTimeout(() => { if (playing === card) settle() },landMs)
    },holdMs)
    stage.classList.remove('dimming')
    hit(index === state.panelCount-1)
  }

  function clear() {
    settle()
    state = null
    open = false
    spoilers.textContent = '種明かし'
    spoilers.setAttribute('aria-pressed', 'false')
    for (const card of cards) if (card.url) URL.revokeObjectURL(card.url)
    cards = []
    board.replaceChildren()
  }

  function update() {
    if (!state) return
    const done = state.showDone && !playing
    const ready = cards.every(card => card.ready)
    next.hidden = !!state.showAt || done || state.seat !== 0
    sound.hidden = done || !state.showAt
    next.disabled = locked
    next.textContent = (state.revealed + 1) + 'コマ目をめくる'
    counter.textContent = done ? '全コマ公開！' :
      !state.revealed && state.showAt ? 'まもなく上映開始！' :
      state.revealed + ' / ' + state.panelCount + (state.showAt ? ' コマ上映中' : ' コマ公開')
    spoilers.hidden = save.hidden = again.hidden = hint.hidden = !done
    save.disabled = !done || !ready || saving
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
      const retry = element('button', '原稿を再読込')
      retry.type = 'button'
      retry.onclick = () => fetchPanel(card, index, game)
      card.art.replaceChildren(retry)
    }
    update()
  }

  function render(s) {
    if (state?.game !== s.game) {
      clear()
      title.textContent = '『' + s.theme.title + '』'
      board.classList.toggle('four', s.panelCount === 4)
      const roles = s.panelCount === 3 ? '序破急' : s.panelCount === 4 ? '起承転結' : ''
      for (let i = 0; i < s.panelCount; i++) {
        const frame = element('figure')
        const label = roles ? '【' + roles[i] + '】' : ''
        const caption = (i + 1) + 'コマ目' + label + '　作画　' + s.players[i % s.players.length]
        const art = element('div', '？')
        art.className = 'panel-art'
        frame.append(element('figcaption', caption), art)
        board.append(frame)
        cards.push({frame, art, caption})
      }
    }
    const justFinished = !state?.showDone && s.showDone
    if (playing && (s.showDone || s.revealed !== state.revealed)) settle()
    state = s
    for (let i = 0; i < s.revealed; i++) {
      const card = cards[i]
      if (card.requested) continue
      card.requested = true
      if (s.panels[i].blank) present(card,i)
      else fetchPanel(card, i, s.game)
    }
    update()
    if (justFinished) container.scrollIntoView({block:'start',behavior:'instant'})
  }

  async function download() {
    if (saving || !state || !cards.every(card => card.ready)) return
    saving = true
    update()
    try {
      // Fixed layout per panel count, independent of the screen width and spoiler toggle.
      const canvas = document.createElement('canvas')
      const columns = cards.length === 4 ? 2 : 3
      canvas.width = 40 + columns * 820
      canvas.height = 150 + 680 * Math.ceil(cards.length / columns)
      const ctx = canvas.getContext('2d', {willReadFrequently:true})
      ctx.fillStyle = '#fff7df'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#16131c'
      ctx.textAlign = 'center'
      ctx.font = '900 30px sans-serif'
      ctx.fillText('漫画家になろう', canvas.width / 2, 43)
      ctx.font = '900 58px sans-serif'
      ctx.fillText(title.textContent, canvas.width / 2, 114, canvas.width - 120)
      for (const [i, card] of cards.entries()) {
        const x = 30 + i % columns * 820, y = 140 + Math.floor(i / columns) * 680
        ctx.fillStyle = '#16131c'
        ctx.fillRect(x - 5, y - 5, 810, 660)
        ctx.fillStyle = 'white'
        ctx.font = '700 28px sans-serif'
        ctx.fillText(card.caption, x + 400, y + 638, 760)
        if (card.image) ctx.drawImage(card.image, x, y)
        else {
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
      saving = false
      update()
    }
  }
  return { render, clear, busy(value) { locked = value; update() } }
}

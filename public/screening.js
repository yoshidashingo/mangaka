// One set of decoded images per screening. Never request an unrevealed panel.
window.createScreening = function (container, {load, reveal, resume, notice, now, like, protect}) {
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
  let state, cards = [], locked = false, saving = false
  const next = button('next', 'めくる', () => reveal(state.revealed))
  const save = button('save', 'PNGで保存', download)
  let hidden = false
  const toggle = button('toggleReactions','反応を隠す',()=>{
    hidden = !hidden
    container.classList.toggle('hide-reactions',hidden)
    toggle.textContent = hidden ? '反応を表示' : '反応を隠す'
  })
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
  const again = button('continue', 'もう一回遊ぶ（ロビーへ）', () => resume())
  const hint = element('p', '下の完成見本を確認して、続行・退出前に保存してください。次話の開始、追加募集、解散、部屋の期限で前作は消えます。端末に保存した画像は残ります。SNS掲載前に他の作者に確認してください。')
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
    credit.replaceChildren()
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
    const prompt = element('div', card.instruction.textContent)
    prompt.className = 'instruction'
    card.stageLike = reactionBar(index)
    credit.replaceChildren(element('div', card.caption), prompt, card.stageLike)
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
    counter.textContent = done ? (state.likes ? '全コマ公開！ 絵文字で各コマに反応できます' : '全コマ公開！') :
      !state.revealed && state.showAt ? 'まもなく上映開始！' :
      state.revealed + ' / ' + state.panelCount + (state.showAt ? ' コマ上映中' : ' コマ公開')
    save.hidden = again.hidden = hint.hidden = !done
    for (const [i, card] of cards.entries()) {
      if (!card.instruction) continue
      card.instruction.hidden = !card.instruction.textContent
      syncLike(card.like, i)
      if (playing === card) syncLike(card.stageLike, i)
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
        const caption = (i + 1) + 'コマ目' + label + '　作画　' + (s.credits?.[i] ?? s.players[i % s.players.length])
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
      ctx.fillText(title.textContent, canvas.width / 2, 114, canvas.width - 120)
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

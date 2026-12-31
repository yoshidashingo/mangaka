// The paper always contains exactly what we submit. Handles stay in the DOM.
window.createStudio = function createStudio(container) {
  const parts = window.mangaParts
  const sizes = { gpen:7, marupen:3, marker:16, tone:22, eraser:18, line:7, rect:7, ellipse:7 }
  const shapes = { line:'直線', rect:'四角', ellipse:'丸' }
  const effects = { none:'なし', focus:'集中線', speed:'スピード線', flash:'フラッシュ' }
  const tails = { bl:'左下', br:'右下', tl:'左上', tr:'右上', none:'なし' }
  const bubbles = { normal:'丸吹き出し', shout:'叫び', thought:'心の声', plain:'文字のみ' }
  const icons = {
    gpen:'<path d="M12 2 6 13l3 8h6l3-8zM12 3v9"/><circle cx="12" cy="14" r="1.6"/>',
    marupen:'<path d="m3 21 2-6L17 3l4 4L9 19z"/>',
    marker:'<path fill="currentColor" stroke="none" d="M18 3l4 4-9 10-5-4zM7 14l5 4c-3 3-6 3-10 3 2-2 2-5 5-7z"/>',
    tone:'<path stroke-width="4" d="M4 5h0M12 5h0M20 5h0M8 12h0M16 12h0M4 19h0M12 19h0M20 19h0"/>',
    dropper:'<path d="m3 21 1-5 9-9 4 4-9 9zM12 5l7 7M15 8l3-5q2-1 3 0t0 3l-5 3"/>',
    bucket:'<path d="M10 3 2 12l8 7 9-8z"/><path fill="currentColor" d="M20 13q-5 7 0 8 5-1 0-8z"/>',
    eraser:'<path d="M14 3 3 14l6 6h4l8-9zM8 9l8 8M9 20h12"/>',
    line:'<path d="M4 20 20 4"/>', rect:'<path d="M3 5h18v14H3z"/>', ellipse:'<ellipse cx="12" cy="12" rx="10" ry="8"/>',
    draw:'<path d="m3 21 2-7L16 3l5 5L10 19zM12 7l5 5"/>',
    bubble:'<path d="M12 3a9 8.5 0 1 1-4 16l-5 2 1.5-5A9 8.5 0 0 1 12 3z"/>',
    sfx:'<path d="m12 2 2.5 5.5L20 6l-1.5 6L20 18l-5.5-1.5L12 22l-2.5-5.5L4 18l1.5-6L4 6l5.5 1.5z"/>',
    effect:'<path d="M12 2v5M12 17v5M2 12h4M18 12h4M4 4l4 4M16 16l4 4M20 4l-4 4M8 16l-4 4"/>',
    undo:'<path d="M8 4 3 9l5 5M3 9h12q6 0 6 6v4"/>', redo:'<path d="m16 4 5 5-5 5M21 9H9q-6 0-6 6v4"/>',
    select:'<path d="M5 2v17l5-4 3 7 3-1-3-7h6z"/>', zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 7 7M10 7v6M7 10h6"/>',
    pan:'<path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/>',
    clear:'<path d="M3 6h18M8 6V3h8v3M5 6l1.5 15h11L19 6"/>',
    edit:'<path d="m4 20 1-5L16 4l4 4L9 19zM13 21h8"/>', vertical:'<path d="M5 3v17l-3-4M5 20l3-4M13 3v18M19 3v12"/>',
    tail:'<path d="M5 14a7.5 7.5 0 1 1 13 2M20 21l-7-1 5-4z"/>', shrink:'<path d="M4 12h16"/>', grow:'<path d="M4 12h16M12 4v16"/>'
  }
  icons.delete = icons.clear
  const icon = name => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`
  function buttons(key, labels, picture = () => '') {
    return Object.entries(labels).map(([value, label]) =>
      `<button type="button" data-${key}="${value}">${picture(value)}<span>${label}</span></button>`).join('')
  }
  // Swatches show only a colour. The name is their accessible label.
  const swatches = labels => Object.entries(labels).map(([value, label]) =>
    `<button type="button" data-ink="${value}" aria-label="${label}" title="${label}"><i></i></button>`).join('')
  // One set of controls. The stylesheet puts them beside the paper, or behind four tabs on a narrow screen.
  container.innerHTML = `
    <div class="ink-desk">
      <div class="ink-view">
        <div class="ink-page">
          <canvas id="paper" width="800" height="600" aria-label="原稿用紙。指やマウスで描けます"></canvas>
          <div class="ink-selection" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11V6h5M6 6l12 12M18 13v5h-5"/></svg></div>
          <span class="ink-center" title="ドラッグして集中線の中心を移動" hidden></span>
        </div>
      </div>
      <div class="ink-help" role="status"></div>
      <div class="ink-edit" role="group" aria-label="選んだパーツ" hidden>
        <strong></strong>
        ${buttons('op', {shrink:'小さく', grow:'大きく', edit:'文字を直す', vertical:'縦書き', tail:'しっぽ', delete:'削除'}, icon)}
      </div>
    </div>
    <div class="ink-side">
      <div class="ink-history">
        ${buttons('op', { undo:'戻す', redo:'進む' }, icon)}
        <button type="button" data-mode="select" aria-label="選択・移動" title="選択・移動">${icon('select')}<span>選択</span></button>
        ${buttons('op', { zoom:'拡大', pan:'移動', clear:'全消し' }, icon)}
      </div>
      <div class="ink-tabs" role="group" aria-label="道具">${buttons('tab', { draw:'描く', bubble:'吹き出し', sfx:'擬音', effect:'効果線' }, icon)}</div>
      <div class="ink-tools" data-group="draw">
        <section class="panel"><div class="head"><h2>ペン</h2></div>
          <div class="ink-pens">${buttons('mode', {
            gpen:'Gペン', marupen:'丸ペン', marker:'ベタ太', tone:'網点', bucket:'バケツ', eraser:'消しゴム'
          }, icon)}${buttons('mode', shapes, icon)}</div></section>
        <section class="panel"><div class="head"><h2>色</h2></div>
          <div class="ink-colors">${swatches({'#151219':'黒','#ffffff':'白','#d8271b':'赤'})}
            <button type="button" data-mode="dropper" aria-label="スポイト" title="スポイト">${icon('dropper')}</button></div>
          <div class="ink-colors more">${swatches({'#155acb':'青','#147648':'緑','#ffe050':'黄','#ff86b8':'ピンク'})}
            <label title="自由色"><input id="ink-color" type="color" value="#151219" aria-label="自由色"></label></div></section>
        <section class="panel"><div class="head"><h2>太さ</h2></div>
          <div class="ink-sizes">${buttons('size', {3:'細',7:'中',16:'大'}, () => '<i></i>')}</div>
          <label class="ink-width"><input id="brush" aria-label="線の太さ" type="range" min="2" max="34" step="1">
            <output id="brush-value" for="brush"></output></label></section>
      </div>
    </div>
    <div class="ink-extras">
      <section class="panel" data-group="bubble"><div class="head"><h2>吹き出し</h2></div>
        <div class="ink-bubbles">${buttons('part', bubbles, () => '<canvas width="240" height="140" aria-hidden="true"></canvas>')}</div></section>
      <section class="panel" data-group="sfx"><div class="head"><h2>擬音</h2></div>
        <div class="ink-stamps">${parts.stamps.map(s =>
          `<button type="button" data-sfx="${s}" aria-label="${s}" title="${s}"><canvas width="264" height="176" aria-hidden="true"></canvas></button>`).join('')}</div></section>
      <section class="panel" data-group="effect"><div class="head"><h2>効果線</h2>${buttons('op', {center:'中心点を隠す'})}</div>
        <div class="ink-effects" role="group" aria-label="効果線">${buttons('effect', effects)}</div></section>
    </div>
    <dialog aria-labelledby="ink-title">
      <form>
        <strong id="ink-title"></strong>
        <textarea id="dialogue" rows="3" maxlength="40" aria-label="文字を入力" placeholder="セリフを入力（改行可）" required></textarea>
        <label><input type="checkbox" id="vertical">縦書き</label>
        <label>しっぽ<select id="tail">${Object.entries(tails).map(([k,v]) =>
          `<option value="${k}">${v}</option>`).join('')}</select></label>
        <div class="ink-actions">
          <button type="button" data-op="cancel">キャンセル</button>
          <button type="submit" data-op="apply">原稿に反映</button>
        </div>
      </form>
    </dialog>`

  const find = selector => container.querySelector(selector)
  const view = find('.ink-view')
  const caption = (op, text) => find('[data-op=' + op + '] span').textContent = text
  for (const button of container.querySelectorAll('[data-part]')) {
    const preview = button.firstChild.getContext('2d')
    if (button.dataset.part === 'plain') {
      preview.textAlign = 'center'
      preview.font = '900 92px "Hiragino Sans","Yu Gothic",sans-serif'
      preview.fillText('あ', 92, 102)
      preview.font = '900 58px "Hiragino Sans","Yu Gothic",sans-serif'
      preview.fillText('ァ', 168, 98)
    } else {
      const sample = parts.create(button.dataset.part, ' ', 120, 70)
      sample.scale = .86
      if (sample.kind !== 'shout') sample.y = 62
      preview.lineWidth = 5
      parts.draw(preview, sample)
    }
  }
  // The samples are drawn by the same code, in the same colour, as the stamp on the paper.
  let sampled
  function sampleStamps() {
    if (sampled === ink) return
    sampled = ink
    for (const button of container.querySelectorAll('[data-sfx]')) {
      const sample = button.firstChild, { width:w, height:h } = sample
      const item = parts.create('sfx', button.dataset.sfx, w / 2, h / 2)
      const box = parts.bounds(item)
      item.scale = Math.min(w / box.width, h / box.height)
      item.ink = ink
      sample.getContext('2d').clearRect(0, 0, w, h)
      parts.draw(sample.getContext('2d'), item)
    }
  }
  const paper = find('#paper')
  let zoomed, panning
  function centerView() {
    view.scrollLeft = (selected ? selected.x / width : .5) * paper.clientWidth - view.clientWidth / 2
    view.scrollTop = (selected ? selected.y / height : .5) * paper.clientHeight - view.clientHeight / 2
  }
  const { width, height } = paper
  // The real lines are too fine to read at this size, so each sample is a bolder drawing of its effect.
  const samples = {
    none:c => { c.strokeStyle = '#cabfb2'; c.moveTo(44, 74); c.lineTo(76, 16); c.stroke() },
    focus:c => {
      for (let i = 0; i < 22; i++) {
        const angle = i * Math.PI / 11, near = 27 + i * 5 % 3 * 5
        c.beginPath()
        c.moveTo(60 + near * 1.25 * Math.cos(angle), 45 + near * Math.sin(angle))
        for (const side of [-.075, .075]) c.lineTo(60 + 90 * Math.cos(angle + side), 45 + 90 * Math.sin(angle + side))
        c.fill()
      }
    },
    speed:c => {
      for (let i = 0; i < 8; i++) for (const side of [0, 120]) {
        const y = 8 + i * 10.5, length = 30 + Math.abs(i - 3.5) * 6 + i * 7 % 4 * 3
        c.beginPath()
        c.moveTo(side, y - 2.5)
        c.lineTo(side ? side - length : length, y)
        c.lineTo(side, y + 2.5)
        c.fill()
      }
    },
    flash:c => {
      for (let i = 0; i < 18; i++) {
        const angle = i * Math.PI / 9
        c.moveTo(60 + 21 * Math.cos(angle), 45 + 21 * Math.sin(angle))
        c.lineTo(60 + (i % 2 ? 33 : 41) * Math.cos(angle), 45 + (i % 2 ? 33 : 41) * Math.sin(angle))
      }
      c.stroke()
    }
  }
  for (const button of container.querySelectorAll('[data-effect]')) {
    const sample = document.createElement('canvas')
    sample.width = 120
    sample.height = 90
    sample.setAttribute('aria-hidden', 'true')
    const preview = sample.getContext('2d')
    preview.lineWidth = 3.5
    samples[button.dataset.effect](preview)
    button.prepend(sample)
  }
  const ctx = paper.getContext('2d', { alpha:false })
  const raster = document.createElement('canvas')
  raster.width = width
  raster.height = height
  const layer = raster.getContext('2d', { alpha:false, willReadFrequently:true })
  const pen = window.createInk(layer)
  const brush = find('#brush')
  const picker = find('#ink-color')
  const center = find('.ink-center')
  const toggleCenter = find('[data-op=center]')
  let showCenter = true
  const frame = find('.ink-selection')
  const edits = find('.ink-edit')
  const dialog = find('dialog')
  const dialogue = find('#dialogue')
  const vertical = find('#vertical')
  const tail = find('#tail')
  const controls = container.querySelectorAll('button,input,textarea,select')
  const undo = [], redo = []
  // Colours that have gone onto a sheet, so the dropper can return them exactly.
  const used = new Set([...container.querySelectorAll('[data-ink]')].map(el => el.dataset.ink))
  let locked, mode, ink, revision, gesture, items, selected, effect, editing, lastTap, lastPen, lastInk, beforeDropper, shown
  const hasTail = part => ['normal','thought'].includes(part.kind)
  const clamp = (n, min, max) => Math.max(min, Math.min(n, max))

  function render() {
    ctx.drawImage(raster, 0, 0)
    // A shape being dragged lies where it will end up: on the ink, under effects and parts.
    if (gesture?.to) window.drawShape(ctx, gesture.tool, gesture.p, gesture.to, ink, Number(brush.value))
    parts.effect(ctx, effect.mode, effect.x, effect.y, effect.ink)
    for (const item of items) parts.draw(ctx, item)
    center.hidden = locked || panning || mode === 'dropper' || effect.mode !== 'focus' || !showCenter
    if (!center.hidden) {
      center.style.left = effect.x * 100 / width + '%'
      center.style.top = effect.y * 100 / height + '%'
    }
    frame.hidden = !selected || locked
    if (!frame.hidden) {
      const box = parts.bounds(selected)
      for (const key of ['left','width']) frame.style[key] = box[key] * 100 / width + '%'
      for (const key of ['top','height']) frame.style[key] = box[key] * 100 / height + '%'
    }
    placeEdits()
  }

  // Beside the paper's tools, the actions float next to the selected part: below, above,
  // right or left of it, wherever they cover neither the part nor its resize handle.
  function placeEdits() {
    edits.classList.toggle('moving', !!gesture?.changed)
    if (edits.hidden || frame.hidden || getComputedStyle(edits).position !== 'absolute') return
    const desk = edits.parentElement.getBoundingClientRect()
    const area = view.getBoundingClientRect()
    const box = frame.getBoundingClientRect()
    const { offsetWidth:w, offsetHeight:h } = edits
    const gap = 20
    let best
    for (const [x, y] of [[box.left, box.bottom + gap], [box.left, box.top - h - gap],
      [box.right + gap, box.top], [box.left - w - gap, box.top]]) {
      const left = clamp(x, area.left + 6, area.right - w - 10)
      const top = clamp(y, area.top + 6, area.bottom - h - 10)
      const cover = (l, t, r, b) => Math.max(0, Math.min(left + w, r) - Math.max(left, l)) *
        Math.max(0, Math.min(top + h, b) - Math.max(top, t))
      const cost = cover(box.left, box.top, box.right, box.bottom) +
        1000 * cover(box.right - 16, box.bottom - 16, box.right + 16, box.bottom + 16)
      if (!best || cost < best.cost) best = { cost, left, top }
    }
    edits.style.left = best.left - desk.left + 'px'
    edits.style.top = best.top - desk.top + 'px'
  }
  view.onscroll = placeEdits
  new ResizeObserver(placeEdits).observe(view)

  const openTab = name => container.dataset.tab = name

  function sync() {
    const size = Number(brush.value)
    // Selecting a part opens the tab it came from.
    if (selected && selected !== shown) openTab(selected.kind === 'sfx' ? 'sfx' : 'bubble')
    shown = selected
    sampleStamps()
    for (const el of controls) {
      const d = el.dataset
      el.disabled = locked || !!gesture || (d.op === 'undo' && !undo.length) || (d.op === 'redo' && !redo.length)
      if (d.effect) el.setAttribute('aria-pressed', d.effect === effect.mode)
      if (d.ink) el.setAttribute('aria-pressed', d.ink === ink)
      if (d.tab) el.setAttribute('aria-pressed', d.tab === container.dataset.tab)
      if (d.mode) el.setAttribute('aria-pressed', d.mode === mode)
      if (d.size) el.setAttribute('aria-pressed', Number(d.size) === (size <= 4 ? 3 : size <= 11 ? 7 : 16))
    }
    if (picker.value !== ink) picker.value = ink
    find('#brush-value').textContent = size + 'px'
    toggleCenter.hidden = effect.mode !== 'focus'
    caption('center', showCenter ? '中心点を隠す' : '中心点を表示')
    edits.hidden = !selected || locked
    if (selected) {
      find('.ink-edit strong').textContent = '選んだ' + (selected.kind === 'sfx' ? '擬音' : selected.kind === 'plain' ? '文字' : '吹き出し')
      find('[data-op=vertical]').hidden = selected.kind === 'sfx'
      caption('vertical', selected.vertical ? '横書き' : '縦書き')
      find('[data-op=tail]').hidden = !hasTail(selected)
      caption('tail', 'しっぽ ' + tails[selected.tail])
    }
    caption('zoom', zoomed ? '全体' : '拡大')
    find('[data-op=zoom]').setAttribute('aria-label', zoomed ? '全体表示' : '2倍に拡大')
    find('[data-op=pan]').setAttribute('aria-label', '表示移動')
    find('[data-op=pan]').hidden = !zoomed
    find('[data-op=pan]').setAttribute('aria-pressed', panning)
    paper.classList.toggle('movable', panning || mode === 'select')
    find('.ink-help').textContent = locked ? '' : panning ? 'ドラッグで表示を移動。「移動」をもう一度押すと編集に戻ります。' : !center.hidden ? '青い点をドラッグして移動。点の上に描くときは「中心点を隠す」。' : selected ? '「小さく」「大きく」か右下の丸で拡縮。ドラッグで移動。'
      : mode === 'select' ? '擬音や吹き出しをタップして、サイズや文字を変えられます。'
      : mode === 'dropper' ? '拾いたい色をタップします。拾うと直前のペン・バケツ・図形に戻ります。'
      : shapes[mode] ? `ドラッグして${shapes[mode]}を描きます。`
      : mode === 'bucket' ? '線で囲んだ場所をタップして塗ります。'
      : mode === 'gpen' ? 'Gペンは筆圧や描く速さで線の太さが変わります。' : 'セリフや擬音は「選択」で編集できます。'
    placeEdits()
  }

  function whitePage() {
    layer.fillStyle = 'white'
    layer.fillRect(0, 0, width, height)
    selected = null
    items = []
    effect = { mode:'none' }
    showCenter = true
  }

  function reset() {
    if (dialog.open) dialog.close()
    dialogue.value = ''
    lastTap = gesture = editing = null
    zoomed = panning = false
    view.classList.remove('zoomed')
    revision = 0
    locked = false
    ink = '#151219'
    mode = lastPen = lastInk = beforeDropper = 'gpen'
    openTab('draw')
    brush.value = sizes.gpen
    undo.length = redo.length = 0
    whitePage()
    render()
    sync()
  }

  // Store pixels only for commands that change the ink layer. A gesture is one step.
  function snapshot(withPixels) {
    return { pixels:withPixels ? layer.getImageData(0, 0, width, height) : null,
      items:structuredClone(items), effect:{ ...effect } }
  }
  function record(before) {
    undo.push(before)
    if (undo.length > 24) undo.shift()
    redo.length = 0
    revision++
    used.add(ink)
  }
  function restore(from, to) {
    if (!from.length) return
    const step = from.pop()
    to.push(snapshot(!!step.pixels))
    if (step.pixels) layer.putImageData(step.pixels, 0, 0)
    items = step.items
    if (effect.mode !== step.effect.mode) showCenter = true
    effect = step.effect
    selected = null
    revision++
  }

  function fit(item) {
    const { width:w, height:h } = parts.bounds(item)
    item.scale *= Math.min(1, (width - 12) / w, (height - 12) / h)
    const box = parts.bounds(item)
    item.x = clamp(item.x, box.width/2 + 6, width - box.width/2 - 6)
    item.y = clamp(item.y, box.height/2 + 6, height - box.height/2 - 6)
  }
  function add(kind, text) {
    const offset = (items.length % 4) * 30
    const item = parts.create(kind, text, (kind === 'sfx' ? 230 : 540) - offset, 155 + offset)
    item.ink = ink === '#ffffff' ? '#151219' : ink
    items.push(item)
    mode = 'select'
    selected = item
    return item
  }
  function edit(kind, target) {
    editing = { kind, target }
    find('#ink-title').textContent = bubbles[kind] || '擬音スタンプ'
    dialogue.value = target?.text || ''
    vertical.checked = target?.vertical || false
    vertical.parentElement.hidden = kind === 'sfx'
    tail.parentElement.hidden = !hasTail({ kind })
    tail.value = target?.tail || (tail.parentElement.hidden ? 'none' : 'bl')
    dialog.showModal()
    dialogue.focus()
    dialogue.select()
  }
  find('form').onsubmit = event => {
    event.preventDefault()
    if (locked || gesture || !editing || !dialog.open) return
    const text = dialogue.value.trim()
    if (!text) return dialogue.focus()
    record(snapshot(false))
    const item = editing.target || add(editing.kind, text)
    Object.assign(item, { text, vertical:vertical.checked, tail:tail.value })
    fit(item)
    dialog.close()
    if (zoomed) centerView()
    render()
    sync()
  }
  function next(options, value) {
    const keys = Object.keys(options)
    return keys[(keys.indexOf(value) + 1) % keys.length]
  }
  function choose(tool) {
    selected = null
    if (tool === 'dropper' && mode !== 'dropper') beforeDropper = mode
    mode = tool
    if (!['select','dropper'].includes(mode)) lastPen = mode
    if (!['select','dropper','eraser'].includes(mode)) lastInk = mode
    if (sizes[mode]) brush.value = sizes[mode]
  }
  // Keep the chosen width when the dropper was only a detour from the same tool.
  function leaveDropper() {
    const width = brush.value
    choose(lastInk)
    if (beforeDropper === lastInk) brush.value = width
  }
  function chooseInk(color) {
    ink = color
    if (mode === 'dropper') leaveDropper()
    else if (['eraser','select'].includes(mode)) choose('gpen')
  }
  // The colour under a tap, read from the sheet as it will be submitted. Fingers miss
  // thin lines, so a tap on bare paper takes the nearest colour within reach.
  function colorAt(p, reach) {
    const image = ctx.getImageData(0, 0, width, height).data
    const x = clamp(Math.floor(p.x), 0, width - 1), y = clamp(Math.floor(p.y), 0, height - 1)
    const strength = (x, y) => {
      const i = (y * width + x) * 4
      return 765 - image[i] - image[i + 1] - image[i + 2]
    }
    let found = { x, y }
    if (strength(x, y) < 24) {
      let near = reach * reach + 1
      for (let v = Math.max(0, y - reach); v <= Math.min(height - 1, y + reach); v++) {
        for (let u = Math.max(0, x - reach); u <= Math.min(width - 1, x + reach); u++) {
          const d = (u - x) ** 2 + (v - y) ** 2
          if (d < near && strength(u, v) >= 24) {
            near = d
            found = { x:u, y:v }
          }
        }
      }
    }
    // Edges are blended with the paper: take the strongest of the pixels around.
    let best = found, flat = true
    const same = (i, j) => image[i] === image[j] && image[i + 1] === image[j + 1] && image[i + 2] === image[j + 2]
    for (let v = Math.max(0, found.y - 1); v <= Math.min(height - 1, found.y + 1); v++) {
      for (let u = Math.max(0, found.x - 1); u <= Math.min(width - 1, found.x + 1); u++) {
        if (strength(u, v) > strength(best.x, best.y)) best = { x:u, y:v }
        flat &&= same((v * width + u) * 4, (found.y * width + found.x) * 4)
      }
    }
    const i = (best.y * width + best.x) * 4
    const rgb = [...image.subarray(i, i + 3)]
    // Thin lines never quite reach their full colour. A solid patch is already exact.
    let match = '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join(''), gap = 17
    for (const color of flat ? [] : used) {
      const off = Math.max(...rgb.map((n, c) => Math.abs(n - Number.parseInt(color.slice(1 + c * 2, 3 + c * 2), 16))))
      if (off < gap) [match, gap] = [color, off]
    }
    return match
  }
  picker.oninput = () => {
    if (locked || gesture) {
      picker.value = ink
      return
    }
    panning = false
    lastTap = null
    chooseInk(picker.value)
    render()
    sync()
  }
  brush.oninput = sync
  for (const button of container.querySelectorAll('button[type=button]')) button.onclick = () => {
    if (locked || gesture) return
    lastTap = null
    const { mode:tool, ink:color, op, size, part, sfx, effect:choice, tab } = button.dataset
    if (op === 'pan') panning = !panning
    else panning = false
    if (tab) {
      openTab(tab)
      // Drawing and arranging parts are separate tabs, so each one is ready to use when opened.
      if (tab === 'bubble' || tab === 'sfx') mode = 'select'
      if (tab === 'draw' && mode === 'select') {
        mode = lastPen
        selected = null
      }
    } else if (op === 'zoom') {
      zoomed = !zoomed
      view.classList.toggle('zoomed', zoomed)
      centerView()
    } else if (tool === 'dropper' && mode === 'dropper') leaveDropper()
    else if (tool) choose(tool)
    else if (color) chooseInk(color)
    else if (size) brush.value = size
    else if (part) return edit(part, null)
    else if (sfx) {
      record(snapshot(false))
      fit(add('sfx', sfx))
      if (zoomed) centerView()
    } else if (op === 'cancel') return dialog.close()
    else if (op === 'undo') restore(undo, redo)
    else if (op === 'redo') restore(redo, undo)
    else if (op === 'clear') {
      record(snapshot(true))
      whitePage()
    } else if (choice) {
      if (choice === effect.mode) return
      record(snapshot(false))
      effect = { mode:choice, x:width/2, y:height/2, ink:ink === '#ffffff' ? '#151219' : ink }
      if (choice === 'focus') showCenter = true
    } else if (op === 'center') showCenter = !showCenter
    else if (selected && op !== 'pan') {
      if (op === 'edit') return edit(selected.kind, selected)
      record(snapshot(false))
      if (op === 'grow' || op === 'shrink') {
        selected.scale = clamp(selected.scale * (op === 'grow' ? 1.25 : .8), .45, 2.5)
      }
      if (op === 'vertical') selected.vertical = !selected.vertical
      if (op === 'tail') selected.tail = next(tails, selected.tail)
      if (op === 'delete') {
        items.splice(items.indexOf(selected), 1)
        selected = null
      } else fit(selected)
    }
    render()
    sync()
  }

  function point(e) {
    const rect = paper.getBoundingClientRect()
    return {
      x:(e.clientX - rect.left) * width / rect.width, y:(e.clientY - rect.top) * height / rect.height,
      pressure:e.pressure, time:e.timeStamp, pointerType:e.pointerType
    }
  }
  function hit(item, p) {
    const b = parts.bounds(item)
    return Math.abs(item.x - p.x) <= b.width/2 && Math.abs(item.y - p.y) <= b.height/2
  }
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

  center.onpointerdown = paper.onpointerdown = e => {
    if (locked || gesture || dialog.open || e.button !== 0 || !e.isPrimary) return
    const p = point(e)
    const start = { id:e.pointerId, p, changed:false }
    if (panning) {
      gesture = { ...start, type:'pan', x:e.clientX + view.scrollLeft, y:e.clientY + view.scrollTop }
    } else if (e.currentTarget === center) {
      gesture = { ...start, type:'center', before:snapshot(false) }
    } else if (mode === 'select') {
      const box = selected && parts.bounds(selected)
      const resize = box && distance(p, { x:box.left + box.width, y:box.top + box.height }) <= 17 * width / paper.clientWidth
      if (!resize) selected = items.findLast(item => hit(item, p))
      if (selected) {
        gesture = { ...start, type:resize ? 'resize' : 'move', item:{ ...selected }, before:snapshot(false) }
      } else lastTap = null
    } else if (mode === 'dropper') {
      chooseInk(colorAt(p, Math.round(6 * width / paper.clientWidth)))
    } else if (mode === 'bucket') {
      const before = snapshot(true)
      if (pen.fill(p, ink)) record(before)
    } else if (shapes[mode]) {
      gesture = { ...start, type:'shape', tool:mode, x:e.clientX, y:e.clientY, to:null }
    } else {
      gesture = { ...start, type:'ink', before:snapshot(true), changed:true }
      pen.begin(p, mode, ink, Number(brush.value))
      revision++
    }
    if (gesture) paper.setPointerCapture(e.pointerId)
    render()
    sync()
  }
  function move(e) {
    if (gesture?.id !== e.pointerId) return
    if (gesture.type === 'pan') {
      view.scrollLeft = gesture.x - e.clientX
      view.scrollTop = gesture.y - e.clientY
      return
    }
    const p = point(e)
    if (gesture.type === 'shape') {
      // Too short on screen is a tap: nothing is shown, and nothing will be drawn.
      const to = Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) < 4 ? null : p
      // The preview is on the sheet that autosave reads, so each change of it counts.
      if (to || gesture.to) revision++
      gesture.to = to
      render()
      return
    }
    const { type, item, p:origin } = gesture
    if (type === 'ink') pen.move(p)
    else if (type === 'center') {
      // Ignore tap jitter and retain the offset where the handle was grabbed.
      if (!gesture.changed && distance(origin, p) < 4 * width / paper.clientWidth) return
      const initial = gesture.before.effect
      effect.x = clamp(initial.x + p.x - origin.x, 0, width)
      effect.y = clamp(initial.y + p.y - origin.y, 0, height)
    } else {
      if (!gesture.changed && distance(origin, p) < 2 * width / paper.clientWidth) return
      selected.x = item.x
      selected.y = item.y
      if (type === 'resize') {
        selected.scale = clamp(item.scale * distance(p, item) / Math.max(1, distance(origin, item)), 0.45, 2.5)
      } else {
        selected.x += p.x - origin.x
        selected.y += p.y - origin.y
      }
      fit(selected)
    }
    gesture.changed = true
    revision++
    render()
  }
  function finish(tap = false, discard = false) {
    if (!gesture) return
    const { type, changed, before, tool, p, to } = gesture
    gesture = null
    if (type === 'ink') pen.end()
    if (to) {
      // An abandoned preview may already have been saved: the clean sheet must be saved over it.
      if (discard) revision++
      else {
        record(snapshot(true))
        window.drawShape(layer, tool, p, to, ink, Number(brush.value))
      }
    }
    if (changed) record(before)
    const now = performance.now()
    const tapped = tap && type === 'move' && !changed
    const doubleTap = tapped && lastTap?.item === selected && now - lastTap.time < 340
    lastTap = tapped && !doubleTap ? { item:selected, time:now } : null
    render()
    sync()
    if (doubleTap) edit(selected.kind, selected)
  }
  paper.onpointermove = move
  paper.onpointerup = e => {
    if (gesture?.id !== e.pointerId) return
    move(e)
    finish(true)
  }
  // A cancelled stroke keeps what is already on the paper. A shape has not been drawn yet.
  paper.onpointercancel = e => {
    if (gesture?.id === e.pointerId) finish(false, gesture.type === 'shape')
  }
  paper.onlostpointercapture = e => {
    if (gesture?.id === e.pointerId) finish()
  }

  reset()
  return {
    reset,
    draft() {
      if (gesture || locked) return null
      return {raster:raster.toDataURL(), items, effect}
    },
    restore(image, draft) {
      this.load(image)
      items = draft.items
      effect = draft.effect
      // A local snapshot can be newer than the server draft: it must not count as untouched.
      revision++
      render()
      sync()
    },
    get revision() { return revision },
    load(image) {
      if (image.width !== width || image.height !== height) throw Error('原稿サイズが一致しません')
      // A server draft is one flattened sheet. Preserve the restore lock until the app releases it.
      const wasLocked = locked
      reset()
      locked = wasLocked
      layer.drawImage(image, 0, 0)
      render()
      sync()
    },
    lock(value) {
      if (value) {
        finish()
        if (dialog.open) dialog.close()
      }
      locked = value
      render()
      sync()
    },
    // Autosaving must not interrupt a stroke. Manual submission, like the clock,
    // must flush its final curve before encoding the PNG.
    png() { return paper.toDataURL('image/png') },
    finishPng() {
      finish()
      return this.png()
    }
  }
}

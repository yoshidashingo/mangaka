// Local drawing surface. Only flattened pixels are exported, never the controls.
window.createStudio = function createStudio(container) {
  container.innerHTML = `
    <div class="ink-tools">
      <div class="ink-row">
        <button type="button" data-mode="pen">ペン</button>
        <button type="button" data-mode="eraser">消しゴム</button>
        <button type="button" data-mode="tone">網点</button>
        <label>太さ <output id="brush-value"></output>
          <input id="brush" aria-label="線の太さ" type="range" min="2" max="34" step="1">
        </label>
      </div>
      <div class="ink-row">
        <button type="button" data-ink="#151219">黒</button>
        <button type="button" data-ink="#d8271b">赤</button>
        <button type="button" data-ink="#ffffff">白</button>
        <button type="button" data-op="undo">↶ 戻す</button>
        <button type="button" data-op="redo">↷ 進む</button>
        <button type="button" data-op="clear">白紙</button>
      </div>
    </div>
    <canvas id="paper" width="800" height="600" aria-label="原稿用紙。指やマウスで描けます"></canvas>
    <div class="ink-extras">
      <div class="ink-row">
        <input type="text" id="dialogue" aria-label="セリフ" maxlength="24" placeholder="セリフを入力">
        <button type="button" data-mode="bubble">吹き出し</button>
      </div>
      <div class="ink-row">
        <button type="button" data-mode="ドン!!">ドン!!</button>
        <button type="button" data-mode="ズコーッ">ズコーッ</button>
        <button type="button" data-mode="!?">!?</button>
        <button type="button" data-mode="focus">集中線</button>
      </div>
    </div>
    <div class="ink-help" role="status"></div>`

  const find = selector => container.querySelector(selector)
  const paper = find('#paper')
  const ctx = paper.getContext('2d', { alpha: false, willReadFrequently: true })
  const brush = find('#brush')
  const dialogue = find('#dialogue')
  const help = find('.ink-help')
  const controls = container.querySelectorAll('button,input')
  const width = paper.width, height = paper.height
  const getPixels = () => ctx.getImageData(0, 0, width, height)
  const restore = pixels => ctx.putImageData(pixels, 0, 0)
  const undo = [], redo = []
  let locked, ink, mode, stroke, revision
  const freehand = () => ['pen', 'eraser', 'tone'].includes(mode)

  function sync() {
    for (const el of controls) {
      const { op, ink: color, mode: tool } = el.dataset
      el.disabled = locked || !!stroke || (op === 'undo' && !undo.length) || (op === 'redo' && !redo.length)
      if (color || tool) el.setAttribute('aria-pressed', color ? ink === color : mode === tool)
    }
    find('#brush-value').textContent = brush.value
    help.textContent = locked ? '' : freehand()
      ? '吹き出しや効果を選んで原稿をタップすると置けます。'
      : '原稿をタップして配置。ドラッグで位置を決めて指を離します。'
  }

  function saveStep(before) {
    undo.push(before)
    if (undo.length > 16) undo.shift()
    redo.length = 0
  }

  function whitePage() {
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, width, height)
  }

  function reset() {
    revision = 0
    stroke = null
    locked = false
    ink = '#151219'
    mode = 'pen'
    brush.value = 6
    dialogue.value = ''
    undo.length = redo.length = 0
    whitePage()
    sync()
  }

  brush.oninput = sync
  for (const button of container.querySelectorAll('button')) button.onclick = () => {
    if (stroke || locked) return
    const { ink: color, mode: tool, op } = button.dataset
    if (color) {
      ink = color
      if (mode === 'eraser') mode = 'pen'
    } else if (tool) {
      if (tool === 'bubble' && !dialogue.value.trim()) {
        dialogue.focus()
        help.textContent = 'セリフを入力して、吹き出しを押してください。'
        return
      }
      mode = mode === tool ? 'pen' : tool
    } else if (op === 'undo' && undo.length) {
      revision++
      redo.push(getPixels())
      restore(undo.pop())
    } else if (op === 'redo' && redo.length) {
      revision++
      undo.push(getPixels())
      restore(redo.pop())
    } else if (op === 'clear') {
      revision++
      saveStep(getPixels())
      whitePage()
    }
    sync()
  }

  function penStyle() {
    if (mode === 'eraser') return 'white'
    if (mode !== 'tone') return ink
    const tile = document.createElement('canvas')
    tile.width = tile.height = 7
    const dot = tile.getContext('2d')
    dot.fillStyle = ink
    dot.beginPath()
    dot.arc(3.5, 3.5, 2, 0, Math.PI * 2)
    dot.fill()
    return ctx.createPattern(tile, 'repeat')
  }

  function stamp(x, y) {
    ctx.save()
    ctx.lineJoin = 'round'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const color = ink === '#ffffff' ? '#151219' : ink
    if (mode === 'bubble') {
      const letters = Array.from(dialogue.value.trim() || '…')
      const lines = []
      while (letters.length) lines.push(letters.splice(0, 8).join(''))
      ctx.font = '900 32px sans-serif'
      const w = Math.max(105, ...lines.map(line => ctx.measureText(line).width + 44))
      const h = 30 + lines.length * 39
      ctx.translate(Math.max(w / 2 + 4, Math.min(width - w / 2 - 4, x)),
        Math.max(h / 2 + 4, Math.min(height - h / 2 - 36, y)))
      ctx.fillStyle = 'white'
      ctx.strokeStyle = '#151219'
      ctx.lineWidth = 5
      ctx.beginPath()
      ctx.roundRect(-w / 2, -h / 2, w, h, 30)
      ctx.fill()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-18, h / 2 - 3)
      ctx.lineTo(-32, h / 2 + 30)
      ctx.lineTo(10, h / 2 - 3)
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = color
      lines.forEach((line, i) => ctx.fillText(line, 0, (i - (lines.length - 1) / 2) * 39))
    } else if (mode === 'focus') {
      ctx.translate(x, y)
      ctx.fillStyle = color
      for (let i = 0; i < 112; i++) {
        ctx.rotate(Math.PI / 56)
        ctx.beginPath()
        ctx.moveTo(125 + (i * 73 % 153), 0)
        ctx.lineTo(1050, -7)
        ctx.lineTo(1050, 7)
        ctx.fill()
      }
    } else {
      ctx.font = 'italic 1000 68px sans-serif'
      const half = ctx.measureText(mode).width / 2 + 20
      ctx.translate(Math.max(half, Math.min(width - half, x)), Math.max(72, Math.min(height - 72, y)))
      ctx.rotate(-0.16)
      ctx.lineWidth = 12
      ctx.strokeStyle = 'white'
      ctx.strokeText(mode, 0, 0)
      ctx.fillStyle = color
      ctx.fillText(mode, 0, 0)
    }
    ctx.restore()
  }

  function paint(event) {
    revision++
    const rect = paper.getBoundingClientRect()
    const x = (event.clientX - rect.left) * width / rect.width
    const y = (event.clientY - rect.top) * height / rect.height
    if (!freehand()) {
      restore(stroke.before)
      stamp(x, y)
      return
    }
    ctx.beginPath()
    if (stroke.x === undefined) {
      ctx.fillStyle = ctx.strokeStyle
      ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2)
      ctx.fill()
    } else {
      ctx.moveTo(stroke.x, stroke.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }
    stroke.x = x
    stroke.y = y
  }

  paper.onpointerdown = event => {
    if (locked || stroke || event.button !== 0 || !event.isPrimary) return
    paper.setPointerCapture(event.pointerId)
    stroke = { id: event.pointerId, before: getPixels() }
    ctx.lineWidth = Math.max(Number(brush.value), mode === 'eraser' ? 22 : mode === 'tone' ? 16 : 2)
    ctx.lineCap = 'round'
    ctx.strokeStyle = penStyle()
    sync()
    paint(event)
  }
  paper.onpointermove = event => {
    if (stroke?.id === event.pointerId) paint(event)
  }
  function finish() {
    if (!stroke) return
    saveStep(stroke.before)
    stroke = null
    if (!freehand()) {
      if (mode === 'bubble') dialogue.value = ''
      mode = 'pen'
    }
    sync()
  }
  paper.onpointerup = event => {
    if (stroke?.id !== event.pointerId) return
    paint(event)
    finish()
  }
  paper.onpointercancel = paper.onlostpointercapture = event => {
    if (stroke?.id === event.pointerId) finish()
  }
  reset()
  return {
    reset,
    get revision() { return revision },
    load(image) {
      if (image.width !== width || image.height !== height) throw Error('原稿サイズが一致しません')
      ctx.drawImage(image, 0, 0)
    },
    lock(value) {
      if (value) finish()
      locked = value
      sync()
    },
    png() { return paper.toDataURL('image/png') }
  }
}

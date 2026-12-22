// The paper always contains exactly what we submit. Handles stay in the DOM.
window.createStudio = function createStudio(container) {
  const parts = window.mangaParts
  const sizes = { gpen:7, marupen:3, marker:16, tone:22, eraser:18 }
  const effects = { none:'オフ', focus:'集中線', speed:'スピード線', flash:'フラッシュ' }
  const tails = { bl:'左下', br:'右下', tl:'左上', tr:'右上', none:'なし' }
  const bubbles = { normal:'丸吹き出し', shout:'叫び', thought:'心の声', plain:'文字のみ' }
  const stamps = ['ドン!!', 'ゴゴゴ…', '！？', 'ドカーン!!', 'シーン…', 'ズコーッ!!']
  function buttons(key, labels) {
    return Object.entries(labels).map(([value, label]) =>
      `<button type="button" data-${key}="${value}">${label}</button>`).join('')
  }
  container.innerHTML = `
    <div class="ink-tools">
      <strong>ペンと塗り</strong>
      <div class="ink-pens">${buttons('mode', {
        gpen:'Gペン', marupen:'丸ペン', marker:'ベタ太', tone:'網点', bucket:'バケツ', eraser:'消しゴム'
      })}</div>
      <div class="ink-colors">${buttons('ink', {'#151219':'黒','#ffffff':'白','#d8271b':'赤'})}</div>
      <div class="ink-sizes">${buttons('size', {3:'細',7:'中',16:'太'})}</div>
      <label>太さ <output id="brush-value" for="brush"></output>
        <input id="brush" aria-label="線の太さ" type="range" min="2" max="34" step="1">
      </label>
      <div class="ink-history">${buttons('op', { undo:'戻す', redo:'進む', clear:'全消し' })}</div>
    </div>
    <div class="ink-desk">
      <div class="ink-page">
        <canvas id="paper" width="800" height="600" aria-label="原稿用紙。指やマウスで描けます"></canvas>
        <div class="ink-selection" hidden></div>
      </div>
      <div class="ink-help" role="status"></div>
      <div class="ink-edit" hidden>
        ${buttons('op', {edit:'文字編集', vertical:'縦書き', tail:'しっぽ', delete:'削除'})}
      </div>
    </div>
    <div class="ink-extras">
      <strong>漫画パーツ</strong>
      ${buttons('mode', {select:'選択・移動'})}
      <div class="ink-bubbles">${buttons('part', bubbles)}</div>
      <strong>擬音スタンプ</strong>
      <div class="ink-stamps">${buttons('sfx', Object.fromEntries(stamps.map(s => [s,s])))}</div>
      ${buttons('op', {effect:'効果なし', center:'集中線の中心を移動'})}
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
  const paper = find('#paper')
  const { width, height } = paper
  const ctx = paper.getContext('2d', { alpha:false })
  const raster = document.createElement('canvas')
  raster.width = width
  raster.height = height
  const layer = raster.getContext('2d', { alpha:false, willReadFrequently:true })
  const pen = window.createInk(layer)
  const brush = find('#brush')
  const frame = find('.ink-selection')
  const dialog = find('dialog')
  const dialogue = find('#dialogue')
  const vertical = find('#vertical')
  const tail = find('#tail')
  const controls = container.querySelectorAll('button,input,textarea,select')
  const undo = [], redo = []
  let locked, mode, ink, revision, gesture, items, selected, effect, editing, lastTap
  const hasTail = part => ['normal','thought'].includes(part.kind)
  const clamp = (n, min, max) => Math.max(min, Math.min(n, max))

  function render() {
    ctx.drawImage(raster, 0, 0)
    parts.effect(ctx, effect.mode, effect.x, effect.y, effect.ink)
    for (const item of items) parts.draw(ctx, item)
    frame.hidden = !selected || locked
    if (!frame.hidden) {
      const box = parts.bounds(selected)
      for (const key of ['left','width']) frame.style[key] = box[key] * 100 / width + '%'
      for (const key of ['top','height']) frame.style[key] = box[key] * 100 / height + '%'
    }
  }

  function sync() {
    const size = Number(brush.value)
    for (const el of controls) {
      const d = el.dataset
      el.disabled = locked || !!gesture || (d.op === 'undo' && !undo.length) || (d.op === 'redo' && !redo.length)
      if (d.ink) el.setAttribute('aria-pressed', d.ink === ink)
      if (d.mode) el.setAttribute('aria-pressed', d.mode === mode)
      if (d.size) el.setAttribute('aria-pressed', Number(d.size) === (size <= 4 ? 3 : size <= 11 ? 7 : 16))
    }
    find('#brush-value').textContent = size + 'px'
    find('[data-op=effect]').textContent = '効果線 ↻ ' + effects[effect.mode]
    find('[data-op=effect]').setAttribute('aria-pressed', effect.mode !== 'none')
    find('[data-op=center]').hidden = effect.mode !== 'focus'
    find('[data-op=center]').setAttribute('aria-pressed', mode === 'center')
    find('.ink-edit').hidden = !selected || locked
    if (selected) {
      find('[data-op=vertical]').hidden = selected.kind === 'sfx'
      find('[data-op=vertical]').textContent = selected.vertical ? '横書き' : '縦書き'
      find('[data-op=tail]').hidden = !hasTail(selected)
      find('[data-op=tail]').textContent = 'しっぽ ' + tails[selected.tail]
    }
    paper.classList.toggle('movable', mode === 'select' || mode === 'center')
    find('.ink-help').textContent = locked ? '' : selected ? 'ドラッグで移動、右下の丸で拡縮。ダブルタップで文字編集。'
      : mode === 'select' ? '原稿のパーツを選んで移動・編集できます。'
      : mode === 'center' ? '集中線の中心をタップまたはドラッグしてください。'
      : mode === 'bucket' ? '線で囲んだ場所をタップして塗ります。'
      : mode === 'gpen' ? 'Gペンは筆圧や描く速さで線の太さが変わります。' : 'セリフや擬音は「選択・移動」で編集できます。'
  }

  function whitePage() {
    layer.fillStyle = 'white'
    layer.fillRect(0, 0, width, height)
    selected = null
    items = []
    effect = { mode:'none' }
    if (mode === 'center') mode = 'select'
  }

  function reset() {
    if (dialog.open) dialog.close()
    dialogue.value = ''
    lastTap = gesture = editing = null
    revision = 0
    locked = false
    ink = '#151219'
    mode = 'gpen'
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
  }
  function restore(from, to) {
    if (!from.length) return
    const step = from.pop()
    to.push(snapshot(!!step.pixels))
    if (step.pixels) layer.putImageData(step.pixels, 0, 0)
    items = step.items
    effect = step.effect
    selected = null
    if (mode === 'center') mode = 'select'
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
    render()
    sync()
  }
  function next(options, value) {
    const keys = Object.keys(options)
    return keys[(keys.indexOf(value) + 1) % keys.length]
  }
  function choose(tool) {
    selected = null
    mode = tool
    if (sizes[mode]) brush.value = sizes[mode]
  }
  brush.oninput = sync
  for (const button of container.querySelectorAll('button[type=button]')) button.onclick = () => {
    if (locked || gesture) return
    lastTap = null
    const { mode:tool, ink:color, op, size, part, sfx } = button.dataset
    if (tool) choose(tool)
    else if (color) {
      ink = color
      if (['eraser','select','center'].includes(mode)) choose('gpen')
    } else if (size) brush.value = size
    else if (part) return edit(part, null)
    else if (sfx) {
      record(snapshot(false))
      fit(add('sfx', sfx))
    } else if (op === 'cancel') return dialog.close()
    else if (op === 'undo') restore(undo, redo)
    else if (op === 'redo') restore(redo, undo)
    else if (op === 'clear') {
      record(snapshot(true))
      whitePage()
    } else if (op === 'effect') {
      record(snapshot(false))
      effect = { mode:next(effects, effect.mode), x:width/2, y:height/2, ink:ink === '#ffffff' ? '#151219' : ink }
      if (mode === 'center') mode = 'select'
    } else if (op === 'center') choose('center')
    else if (selected) {
      if (op === 'edit') return edit(selected.kind, selected)
      record(snapshot(false))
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

  paper.onpointerdown = e => {
    if (locked || gesture || dialog.open || e.button !== 0 || !e.isPrimary) return
    const p = point(e)
    const start = { id:e.pointerId, p, changed:false }
    if (mode === 'select') {
      const box = selected && parts.bounds(selected)
      const resize = box && distance(p, { x:box.left + box.width, y:box.top + box.height }) <= 13 * width / paper.clientWidth
      if (!resize) selected = items.findLast(item => hit(item, p))
      if (selected) {
        gesture = { ...start, type:resize ? 'resize' : 'move', item:{ ...selected }, before:snapshot(false) }
      } else lastTap = null
    } else if (mode === 'center') {
      gesture = { ...start, type:'center', before:snapshot(false), changed:true }
      effect.x = p.x
      effect.y = p.y
      revision++
    } else if (mode === 'bucket') {
      const before = snapshot(true)
      if (pen.fill(p, ink)) record(before)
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
    const p = point(e)
    const { type, item, p:origin } = gesture
    if (type === 'ink') pen.move(p)
    else if (type === 'center') {
      effect.x = clamp(p.x, 0, width)
      effect.y = clamp(p.y, 0, height)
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
  function finish(tap = false) {
    if (!gesture) return
    const { type, changed, before } = gesture
    gesture = null
    if (type === 'ink') pen.end()
    if (type === 'center') mode = 'select'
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
  paper.onpointercancel = paper.onlostpointercapture = e => {
    if (gesture?.id === e.pointerId) finish()
  }

  reset()
  return {
    reset,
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

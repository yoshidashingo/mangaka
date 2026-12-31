// An outline spanned by the two ends of a drag, at one width all the way round.
// The preview and the finished stroke both come from here, so they cannot differ.
window.drawShape = function drawShape(ctx, kind, from, to, color, size) {
  ctx.save()
  ctx.strokeStyle = color
  ctx.lineWidth = size
  ctx.lineCap = 'round'
  ctx.lineJoin = 'miter'
  ctx.beginPath()
  if (kind === 'line') {
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(to.x, to.y)
  } else if (kind === 'rect') {
    ctx.rect(from.x, from.y, to.x - from.x, to.y - from.y)
  } else {
    ctx.ellipse((from.x + to.x) / 2, (from.y + to.y) / 2,
      Math.abs(to.x - from.x) / 2, Math.abs(to.y - from.y) / 2, 0, 0, Math.PI * 2)
  }
  ctx.stroke()
  ctx.restore()
}

// Only the opaque ink layer is editable by brushes and the bucket.
window.createInk = function createInk(ctx) {
  const patterns = new Map()
  let stroke

  function tone(color) {
    if (!patterns.has(color)) {
      const tile = document.createElement('canvas')
      tile.width = tile.height = 9
      const dots = tile.getContext('2d')
      dots.fillStyle = color
      for (const [center, radius] of [[2.5, 1.55], [7, 1.35]]) {
        dots.beginPath()
        dots.arc(center, center, radius, 0, Math.PI * 2)
        dots.fill()
      }
      patterns.set(color, ctx.createPattern(tile, 'repeat'))
    }
    return patterns.get(color)
  }

  function begin(point, mode, color, size) {
    const style = mode === 'eraser' ? '#ffffff' : mode === 'tone' ? tone(color) : color
    const radius = mode === 'marupen' ? Math.max(1.1, size * 0.42) : size * 0.48
    stroke = { mode, size, style, width: size, last: point, start: point }
    ctx.save()
    ctx.fillStyle = style
    ctx.beginPath()
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  function segment(to) {
    const { start, last, width, style } = stroke
    ctx.save()
    ctx.lineCap = 'round'
    ctx.strokeStyle = style
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(start.x, start.y)
    ctx.quadraticCurveTo(last.x, last.y, to.x, to.y)
    ctx.stroke()
    ctx.restore()
    stroke.start = to
  }

  function move(point) {
    if (!stroke) return
    const { last, mode, size } = stroke
    const distance = Math.hypot(point.x - last.x, point.y - last.y)
    if (!distance) return
    if (mode === 'gpen') {
      // A mouse normally reports 0.5 while pressed. Use speed on devices without pressure.
      const velocity = distance / Math.max(1, point.time - last.time)
      const factor = point.pressure > 0 && point.pressure !== 0.5
        ? 0.4 + point.pressure * 1.45
        : Math.max(0.35, 1.28 - velocity * 0.36)
      stroke.width = stroke.width * 0.58 + Math.max(1.3, size * factor) * 0.42
    } else if (mode === 'marupen') {
      stroke.width = Math.max(1.4, size * 0.62)
    }
    segment({ x: (last.x + point.x) / 2, y: (last.y + point.y) / 2 })
    stroke.last = point
  }

  function end() {
    // The midpoint curve trails the pointer by half a segment.
    if (stroke && stroke.start !== stroke.last) segment(stroke.last)
    stroke = null
  }

  function fill(point, color) {
    const { width, height } = ctx.canvas
    const x = Math.floor(point.x), y = Math.floor(point.y)
    if (!(x >= 0 && x < width && y >= 0 && y < height)) return false
    const image = ctx.getImageData(0, 0, width, height)
    const pixels = image.data
    const seed = y * width + x
    const [r, g, b] = pixels.subarray(seed * 4, seed * 4 + 3)
    const rgb = Number.parseInt(color.slice(1), 16)
    const red = rgb >> 16, green = (rgb >> 8) & 255, blue = rgb & 255
    if (Math.abs(red - r) < 12 && Math.abs(green - g) < 12 && Math.abs(blue - b) < 12) return false

    // Mark before enqueueing to bound the queue even when filling the whole page.
    const count = width * height
    const seen = new Uint8Array(count)
    const queue = new Uint32Array(count)
    let tail = 0
    function visit(index) {
      if (seen[index]) return
      seen[index] = 1
      const i = index * 4
      if (Math.abs(pixels[i] - r) <= 38 && Math.abs(pixels[i + 1] - g) <= 38 &&
          Math.abs(pixels[i + 2] - b) <= 38) {
        pixels[i] = red
        pixels[i + 1] = green
        pixels[i + 2] = blue
        pixels[i + 3] = 255
        queue[tail++] = index
      }
    }
    visit(seed)
    for (let head = 0; head < tail; head++) {
      const index = queue[head]
      if (index % width > 0) visit(index - 1)
      if (index % width < width - 1) visit(index + 1)
      if (index >= width) visit(index - width)
      if (index + width < count) visit(index + width)
    }
    ctx.putImageData(image, 0, 0)
    return true
  }

  return { begin, move, end, fill }
}

// Editable manga objects. Drawing and PNG export use the same geometry.
window.mangaParts = (() => {
  const turn = Math.PI * 2
  const black = '#111111'
  const font = '"Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
  const hasTail = part => part.kind === 'normal' || part.kind === 'thought'

  function create(kind, text, x, y) {
    const part = { kind, text, x, y, scale: 1, vertical: false, tail: 'none' }
    if (hasTail(part)) part.tail = 'bl'
    return part
  }

  function size(part) {
    if (part.kind === 'sfx') return [216, 88]
    return part.vertical ? [125, 220] : [220, 125]
  }

  function bounds(part) {
    const [w, h] = size(part)
    const factor = part.kind === 'shout' ? 1.13 : part.kind === 'thought' ? 1.08 : 1
    // Keep the drag and scale origin fixed when the tail changes sides.
    const tail = hasTail(part) && part.tail !== 'none' ? 62 : 0
    const width = (w * factor + 4) * part.scale
    const height = Math.max(h * factor + 4, h + tail) * part.scale
    return { left: part.x - width / 2, top: part.y - height / 2, width, height }
  }

  function bubble(ctx, part, rx, ry) {
    if (part.kind === 'plain') return
    ctx.fillStyle = '#fff'
    ctx.strokeStyle = black
    ctx.lineWidth = 3.2
    ctx.beginPath()
    if (part.kind === 'normal') {
      ctx.ellipse(0, 0, rx, ry, 0, 0, turn)
    } else {
      const shout = part.kind === 'shout'
      const steps = shout ? 36 : 96
      for (let i = 0; i < steps; i++) {
        const angle = i * turn / steps
        const radius = shout ? (i % 2 ? 0.84 : 1.13) : 1 + 0.08 * Math.abs(Math.sin(angle * 6))
        ctx.lineTo(rx * radius * Math.cos(angle), ry * radius * Math.sin(angle))
      }
      ctx.closePath()
    }
    ctx.fill()
    ctx.stroke()
    if (!hasTail(part) || part.tail === 'none') return

    ctx.save()
    ctx.scale(part.tail.endsWith('r') ? 1 : -1, part.tail.startsWith('t') ? -1 : 1)
    if (part.kind === 'thought') {
      for (const [x, y, radius] of [[rx * 0.5, ry + 10, 7], [rx * 0.7, ry + 23, 4.5]]) {
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, turn)
        ctx.fill()
        ctx.stroke()
      }
    } else {
      ctx.beginPath()
      ctx.moveTo(16, ry - 7)
      ctx.lineTo(44, ry + 28)
      ctx.lineTo(-6, ry - 4)
      ctx.fill()
      ctx.stroke()
      ctx.beginPath()
      ctx.ellipse(0, 0, rx - 1.6, ry - 1.6, 0, 0, turn)
      ctx.fill()
    }
    ctx.restore()
  }

  function lettering(ctx, part) {
    const plain = part.kind === 'plain'
    const [length, breadth] = plain ? [208, 116] : part.kind === 'shout' ? [130, 70] : [154, 82]
    const lines = (part.text || '…').split('\n').map(line => Array.from(line))
    const advance = part.vertical ? 1.08 : 1
    // Preserve explicit line/column breaks. Wrap long lines at the largest fitting size.
    let pixels = plain ? 26 : 17
    let rows
    do {
      const limit = Math.floor(length / (pixels * advance))
      rows = []
      for (const line of lines) {
        if (!line.length) rows.push([])
        for (let i = 0; i < line.length; i += limit) rows.push(line.slice(i, i + limit))
      }
      if ((rows.length * 1.3 - 0.3) * pixels <= breadth) break
      pixels--
    } while (pixels > 1)
    ctx.font = `900 ${pixels}px ${font}`
    ctx.fillStyle = part.ink || black
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 6
    function write(text, x, y) {
      if (plain) ctx.strokeText(text, x, y, length)
      ctx.fillText(text, x, y, length)
    }
    rows.forEach((row, index) => {
      const offset = (index - (rows.length - 1) / 2) * pixels * 1.3
      if (!part.vertical) return write(row.join(''), 0, offset)
      row.forEach((letter, i) => {
        ctx.save()
        ctx.translate(-offset, (i - (row.length - 1) / 2) * pixels * advance)
        if ('ー〜…（）「」『』【】'.includes(letter)) ctx.rotate(Math.PI / 2)
        write(letter, 0, 0)
        ctx.restore()
      })
    })
  }

  function draw(ctx, part) {
    ctx.save()
    ctx.translate(part.x, part.y)
    ctx.scale(part.scale, part.scale)
    ctx.lineJoin = 'round'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const [w, h] = size(part)
    if (part.kind === 'sfx') {
      const text = part.text.replace(/\n/g, ' ')
      ctx.rotate(-0.1)
      ctx.font = `900 44px ${font}`
      ctx.lineWidth = 9
      ctx.strokeStyle = '#fff'
      ctx.strokeText(text, 0, 0, w - 22)
      ctx.lineWidth = 4
      ctx.strokeStyle = black
      ctx.strokeText(text, 2, 2, w - 22)
      ctx.fillStyle = part.ink || '#e52521'
      ctx.fillText(text, 0, 0, w - 22)
    } else {
      bubble(ctx, part, w / 2, h / 2)
      lettering(ctx, part)
    }
    ctx.restore()
  }

  function effect(ctx, mode, x = ctx.canvas.width / 2, y = ctx.canvas.height / 2, color = black) {
    if (mode === 'none') return
    const { width, height } = ctx.canvas
    ctx.save()
    ctx.fillStyle = ctx.strokeStyle = color
    if (mode === 'speed') {
      // Fade the lines, not the underlying drawing.
      const fade = ctx.createRadialGradient(x, y, 95, x, y, 270)
      fade.addColorStop(0, 'transparent')
      fade.addColorStop(1, color)
      ctx.strokeStyle = fade
      ctx.lineWidth = 2.4
      ctx.beginPath()
      for (let row = 18; row < height; row += 16) {
        ctx.moveTo(0, row)
        ctx.lineTo(width, row)
      }
      ctx.stroke()
    } else {
      const focus = mode === 'focus'
      const count = focus ? 84 : 56
      const outer = Math.hypot(width, height) + 2
      ctx.translate(x, y)
      ctx.lineWidth = 2.2
      for (let i = 0; i < count; i++) {
        ctx.beginPath()
        if (focus) {
          const spread = outer * (0.011 + (i * 13 % 7) * 0.0022)
          ctx.moveTo(175 + (i * 37 % 68), 0)
          ctx.lineTo(outer, -spread)
          ctx.lineTo(outer, spread)
          ctx.fill()
        } else {
          ctx.moveTo(210 + (i % 2) * 32, 0)
          ctx.lineTo(285 + (i * 19 % 40), 0)
          ctx.stroke()
        }
        ctx.rotate(turn / count)
      }
    }
    ctx.restore()
  }

  return { create, bounds, draw, effect }
})()

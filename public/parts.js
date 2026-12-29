// Editable manga objects. Drawing and PNG export use the same geometry.
window.mangaParts = (() => {
  const turn = Math.PI * 2
  const black = '#111111'
  const font = '"Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif'
  const hasTail = part => part.kind === 'normal' || part.kind === 'thought'

  // Each stamp has its own artwork. `art` is kept on the part, so the look
  // survives when the player rewrites the letters.
  const red = '#ca211a', yellow = '#ffdd1f', white = '#fff'
  const mark = /[!！?？]/
  const looks = {
    'ドン!!': { size:[240, 162], area:[214, 122], stretch:1.42, tilt:-.09, shadow:8, color:c => mark.test(c) ? yellow : red,
      each:c => mark.test(c) ? { y:-.03, scale:1.08 } : {} },
    'ゴゴゴ': { size:[240, 132], area:[204, 88], stretch:1.12, tilt:-.02, shadow:6, color:() => red,
      each:(c, i, n) => ({ y:i % 2 ? .05 : -.02, scale:.88 + .24 * i / Math.max(1, n - 1), turn:i % 2 ? .05 : -.07 }),
      strokes:'M-108-50l9 13M106-64l-11 11l9 11M-106 40l11 9l-11 9' },
    '！？': { size:[200, 150], area:[124, 122], stretch:1.2, tilt:.06, skew:-.2, shadow:7,
      color:(c, i) => /[?？]/.test(c) || !mark.test(c) && i % 2 ? yellow : red,
      strokes:'M-91-32l25 11M-91 8l24 2M91-44l-22 11M91 20l-24-7' },
    'ドカーン!!': { size:[252, 168], area:[202, 64], stretch:1.3, tilt:.02, shadow:4, burst:true,
      color:c => mark.test(c) || c === 'ー' ? yellow : white,
      each:(c, i) => ({ y:i % 2 ? .06 : -.07, turn:i % 2 ? .06 : -.09 }) },
    'シーン…': { size:[216, 84], area:[196, 40], thin:true },
    'ズコーッ!!': { size:[240, 158], area:[216, 60], stretch:1.12, tilt:.42, shadow:5,
      color:(c, i) => mark.test(c) ? red : [yellow, white, red][i % 3],
      each:(c, i) => ({ y:i % 2 ? .08 : -.06, turn:i % 2 ? .1 : -.16 }),
      strokes:'M-112-66l13 5M-116-38l14 4M22 68l80 9' }
  }
  const stamps = Object.keys(looks)

  function create(kind, text, x, y) {
    const part = { kind, text, x, y, scale: 1, vertical: false, tail: 'none' }
    if (hasTail(part)) part.tail = 'bl'
    if (kind === 'sfx') part.art = text
    return part
  }

  // Drafts saved before the artwork existed have only their text.
  const look = part => looks[part.art] || looks[part.text.replace('…', '')] || looks[part.text] || looks['ドン!!']

  function size(part) {
    if (part.kind === 'sfx') return look(part).size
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

  // Heavy hand-cut letters in a 100 x 100 box, so that a stamp looks the same on
  // every device. [x1, y1, x2, y2, width] is a straight bar.
  const bar = ([x1, y1, x2, y2, width]) => {
    const n = width / 2 / Math.hypot(x2 - x1, y2 - y1), dx = (y2 - y1) * n, dy = (x1 - x2) * n
    return `M${x1 + dx} ${y1 + dy}L${x2 + dx} ${y2 + dy}L${x2 - dx} ${y2 - dy}L${x1 - dx} ${y1 - dy}Z`
  }
  const letters = {
    ド:[[24, 2, 24, 99, 21], [28, 42, 78, 64, 21], [52, 6, 62, 26, 11], [74, -1, 84, 19, 11]],
    ン:[[8, 15, 38, 34, 20], 'M76 8L97 18Q76 84 20 98L8 79Q58 66 76 8Z'],
    ゴ:[[8, 29, 82, 29, 20], [72, 22, 72, 97, 21], [4, 87, 80, 87, 20], [66, 0, 73, 15, 10], [87, -4, 95, 11, 10]],
    カ:[[5, 32, 94, 32, 19], 'M76 28L95 28Q94 78 82 97L50 97L48 79L69 79Q76 62 76 28Z', 'M34 2L54 2Q56 72 20 99L5 84Q36 62 34 2Z'],
    ー:[[4, 50, 96, 50, 22]],
    ズ:[[8, 25, 78, 25, 19], 'M58 18L80 24Q64 78 14 98L3 81Q46 62 58 18Z', [52, 62, 88, 93, 19], [72, -3, 79, 12, 10], [91, -7, 99, 8, 10]],
    コ:[[8, 24, 88, 24, 20], [78, 16, 78, 95, 21], [4, 85, 86, 85, 20]],
    ッ:[[12, 44, 22, 66, 14], [40, 39, 49, 61, 14], 'M72 38L91 44Q84 88 36 99L27 84Q64 74 72 38Z'],
    '!':['M8 1L44 1L37 67L15 67Z', [15, 88, 37, 88, 22]],
    '?':['M4 34Q6 1 44 1Q84 1 84 33Q84 56 57 61L56 69L32 69L32 46Q59 45 59 33Q59 22 44 22Q29 22 28 34Z', [32, 89, 56, 89, 22]]
  }
  letters['！'] = letters['!']
  letters['？'] = letters['?']
  const spans = { '!':47, '！':47, '?':84, '？':84, ' ':40 }
  let shapes
  const shape = letter => {
    shapes ??= Object.fromEntries(Object.entries(letters).map(([key, pieces]) =>
      [key, pieces.map(piece => new Path2D(typeof piece === 'string' ? piece : bar(piece)))]))
    return shapes[letter]
  }

  // Use as many rows as gives the largest letters. A line break is always kept.
  function arrange(text, [width, height], stretch = 1) {
    const lines = text.split('\n').map(line => Array.from(line)).filter(line => line.length)
    const total = row => row.reduce((sum, letter) => sum + (spans[letter] || 88), 0)
    let best
    for (let split = 1; split <= 4; split++) {
      const rows = lines.flatMap(line => {
        const n = Math.ceil(line.length / split)
        return Array.from({ length:Math.ceil(line.length / n) }, (_, i) => line.slice(i * n, i * n + n))
      })
      const scale = Math.min(width / Math.max(...rows.map(total)), height / (rows.length * 110 - 10) / stretch)
      if (!best || scale > best.scale * 1.2) best = { rows, scale, total }
    }
    return best
  }

  function star(ctx, points, rx, ry, inner, color) {
    ctx.beginPath()
    for (let i = 0; i < points * 2; i++) {
      const angle = i * Math.PI / points - Math.PI / 2
      const radius = i % 2 ? inner : 1 - (i * 5 % 3) * .07
      ctx.lineTo(rx * radius * Math.cos(angle), ry * radius * Math.sin(angle))
    }
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }

  function stamp(ctx, part) {
    const art = look(part)
    // Black is the pen's resting colour, so it leaves the artwork as designed.
    const ink = part.ink && !['#151219', '#ffffff'].includes(part.ink) && part.ink
    const { rows, scale, total } = arrange(part.text, art.area, art.stretch)
    if (art.thin) {
      ctx.font = `300 ${Math.min(40, scale * 100)}px ${font}`
      ctx.lineWidth = 7
      ctx.strokeStyle = white
      ctx.fillStyle = ink || black
      rows.forEach((row, i) => {
        const y = (i - (rows.length - 1) / 2) * scale * 110
        ctx.strokeText(row.join(''), 0, y, art.area[0])
        ctx.fillText(row.join(''), 0, y, art.area[0])
      })
      return
    }
    ctx.lineJoin = 'miter'
    ctx.miterLimit = 3
    ctx.strokeStyle = black
    if (art.burst) {
      const [w, h] = art.size
      star(ctx, 15, w * .49, h * .49, .7, black)
      star(ctx, 15, w * .455, h * .45, .69, yellow)
      star(ctx, 11, w * .32, h * .33, .62, ink || red)
    }
    if (art.strokes) {
      ctx.lineWidth = 4
      ctx.stroke(new Path2D(art.strokes))
    }
    ctx.rotate(art.tilt)
    const tall = art.stretch || 1
    if (art.skew) ctx.transform(1, 0, art.skew, 1, 0, 0)
    ctx.font = `900 100px ${font}`
    // Letters without a hand-cut shape turn the whole stamp to the font, never half of it.
    const cut = rows.flat().every(letter => letter === ' ' || letters[letter])
    const placed = []
    let index = 0
    const count = rows.flat().length
    rows.forEach((row, r) => {
      let x = -total(row) / 2
      for (const letter of row) {
        const span = spans[letter] || 88
        const { y = 0, scale:grow = 1, turn:angle = 0 } = art.each?.(letter, index, count) || {}
        placed.push({ letter, span, angle, grow, x:(x + span / 2) * scale,
          y:((r - (rows.length - 1) / 2) * 110 + y * 100) * scale * tall, color:art.color(letter, index) })
        x += span
        index++
      }
    })
    function paint(item, color, width, shift) {
      ctx.save()
      ctx.translate(item.x + shift, item.y + shift)
      ctx.rotate(item.angle)
      ctx.scale(scale * item.grow, scale * item.grow * tall)
      ctx.fillStyle = color
      ctx.lineWidth = width / scale
      if (cut && item.letter !== ' ') {
        ctx.translate(-item.span / 2, -50)
        for (const piece of shape(item.letter)) {
          if (width) ctx.stroke(piece)
          ctx.fill(piece)
        }
      } else {
        if (width) ctx.strokeText(item.letter, 0, 0)
        ctx.fillText(item.letter, 0, 0)
      }
      ctx.restore()
    }
    const outline = Math.max(3, Math.min(11, scale * 14))
    for (let shift = art.shadow; shift > 0; shift -= 2) for (const item of placed) paint(item, black, outline, shift)
    for (const item of placed) {
      paint(item, black, outline, 0)
      paint(item, item.color === red && ink || item.color, 0, 0)
    }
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
      stamp(ctx, part)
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

  return { stamps, create, bounds, draw, effect }
})()

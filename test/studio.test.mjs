import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const asset = file => join(import.meta.dirname, '..', 'public', file)
const digest = png => createHash('sha256').update(png).digest('hex')

test('作画スタジオ', async t => {
  const browser = await chromium.launch({ executablePath: process.env.MANGAKA_CHROMIUM || undefined })
  t.after(() => browser.close())
  const page = await browser.newPage({ viewport: { width: 1280, height: 1200 }, hasTouch: true })
  page.setDefaultTimeout(3000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/*', route => route.abort())
  await page.setContent('<main><section id="work"><div id="studio"></div></section></main>')
  for (const file of ['style.css', 'studio.css']) await page.addStyleTag({ path: asset(file) })
  for (const file of ['ink.js', 'parts.js', 'studio.js']) await page.addScriptTag({ path: asset(file) })
  await page.evaluate(() => { window.editor = window.createStudio(document.querySelector('#studio')) })

  const paper = page.locator('#paper')
  const selection = page.locator('.ink-selection')
  const op = name => page.click('[data-op="' + name + '"]')
  const mode = name => page.click('[data-mode="' + name + '"]')
  const png = async () => digest(await page.evaluate(() => editor.png()))
  const reset = () => page.evaluate(() => editor.reset())
  const blank = await png()
  const pixel = (x, y) => paper.evaluate((c, [x, y]) =>
    [...c.getContext('2d').getImageData(x, y, 1, 1).data], [x, y])

  async function drag(x, y, dx, dy) {
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + dx, y + dy, { steps: 15 })
    await page.mouse.up()
  }

  await t.test('Gペンは筆圧または速度で強弱がつき、丸ペンとベタ太は線幅が一定', async () => {
    // Fixed samples avoid timing-dependent expectations on CI.
    const [light, heavy, slow, fast, fine, fine2, bold, bold2] = await page.evaluate(() => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      const ink = createInk(ctx)
      function thickness(tool, pressure, delta) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        const point = i => ({ x: 10 + i * 10, y: 60, pressure, time: i * delta })
        ink.begin(point(0), tool, '#151219', 16)
        for (let i = 1; i <= 24; i++) ink.move(point(i))
        ink.end()
        return ctx.getImageData(180, 30, 1, 60).data.filter((v, i) => i % 4 === 3 && v > 127).length
      }
      return [thickness('gpen', .1, 8), thickness('gpen', .9, 8), thickness('gpen', .5, 50),
        thickness('gpen', .5, 1), thickness('marupen', .9, 8), thickness('marupen', .1, 1),
        thickness('marker', .1, 8), thickness('marker', .9, 1)]
    })
    assert.ok(light > 0 && heavy > light)
    assert.ok(fast > 0 && slow > fast)
    assert.ok(fine > 0 && fine < bold)
    assert.equal(fine, fine2)
    assert.equal(bold, bold2)
    assert.equal(bold, 16)
  })

  await t.test('ペンと太さを選び、閉じた線の内側だけを塗って取り消せる', async () => {
    await reset()
    assert.equal(await page.inputValue('#brush'), '7')
    for (const [tool, size] of [['marupen', 3], ['gpen', 7], ['eraser', 18], ['tone', 22], ['marker', 16]]) {
      await mode(tool)
      assert.equal(await page.inputValue('#brush'), String(size))
    }
    for (const size of ['3', '7', '16']) {
      await page.click('[data-size="' + size + '"]')
      assert.equal(await page.inputValue('#brush'), size)
    }
    const box = await paper.boundingBox()
    const move = (x, y) => page.mouse.move(box.x + box.width * x, box.y + box.height * y, { steps: 16 })
    await move(.25, .25)
    await page.mouse.down()
    for (const [x, y] of [[.75, .25], [.75, .75], [.25, .75], [.25, .25]]) await move(x, y)
    await page.mouse.up()
    const outline = await png()
    assert.notEqual(outline, blank)
    await mode('bucket')
    await page.click('[data-ink="#d8271b"]')
    await paper.click()
    assert.deepEqual(await pixel(400, 300), [216, 39, 27, 255])
    assert.deepEqual(await pixel(60, 60), [255, 255, 255, 255])
    const red = await png()
    await op('undo')
    assert.equal(await png(), outline)
    await op('redo')
    assert.equal(await png(), red)
    await mode('eraser')
    await paper.click()
    assert.deepEqual(await pixel(400, 300), [255, 255, 255, 255])
    await op('clear')
    await mode('tone')
    await paper.click()
    const dots = await paper.evaluate(c => [...c.getContext('2d').getImageData(394, 294, 12, 12).data]
      .filter((v, i) => i % 4 === 1 && v < 128).length)
    assert.ok(dots > 0 && dots < 100)
  })

  await t.test('吹き出しを移動・拡縮・編集しても、選択枠は原稿に混ざらない', async () => {
    await reset()
    const variants = new Set()
    for (const kind of ['shout', 'plain', 'thought', 'normal']) {
      await page.click('[data-part="' + kind + '"]')
      await page.fill('#dialogue', 'まさか！')
      await op('apply')
      const bubble = await png()
      assert.notEqual(bubble, blank)
      variants.add(bubble)
      if (kind !== 'normal') await op('delete')
    }
    assert.equal(variants.size, 4)
    const original = await png()
    const box = await selection.boundingBox()
    await drag(box.x + box.width / 2, box.y + box.height / 2, -80, 65)
    const moved = await png()
    assert.notEqual(moved, original)
    const next = await selection.boundingBox()
    assert.ok(next.x < box.x && next.y > box.y)
    await drag(next.x + next.width, next.y + next.height, 30, 20)
    assert.ok((await selection.boundingBox()).width > next.width)
    await op('undo')
    assert.equal(await png(), moved)
    await mode('select')
    await paper.click({ position: { x: 5, y: 5 } })
    assert.equal(await selection.isVisible(), false)
    assert.equal(await png(), moved)
    await page.mouse.click(next.x + next.width / 2, next.y + next.height / 2)
    assert.equal(await png(), moved)
    await op('edit')
    await page.fill('#dialogue', 'あっ！')
    await op('apply')
    let last = moved
    for (const action of ['vertical', 'tail', 'delete']) {
      const changed = await png()
      assert.notEqual(changed, last)
      last = changed
      await op(action)
    }
    assert.equal(await png(), blank)
    await op('undo')
    assert.equal(await png(), last)
  })

  await t.test('擬音6種と3つの背景効果を合成し、締切後は固定、下書きはPNGから復元', async () => {
    await reset()
    const stamps = page.locator('[data-sfx]')
    assert.equal(await stamps.count(), 6)
    const variants = new Set()
    for (const stamp of await stamps.all()) {
      await reset()
      await stamp.click()
      assert.notEqual(await png(), blank)
      variants.add(await png())
    }
    assert.equal(variants.size, 6)
    const stamp = await png()
    const frames = new Set()
    for (let i = 0; i < 4; i++) {
      await op('effect')
      frames.add(await png())
    }
    assert.equal(frames.size, 4)
    assert.equal(await png(), stamp)
    await op('effect')
    const combined = await png()
    await op('center')
    await paper.click({ position: { x: 40, y: 80 } })
    assert.notEqual(await png(), combined)
    await op('undo')
    assert.equal(await png(), combined)
    await op('clear')
    assert.equal(await png(), blank)
    await op('undo')
    assert.equal(await png(), combined)
    await page.click('[data-part="normal"]')
    await page.fill('#dialogue', '未確定の文字')
    await page.evaluate(() => editor.lock(true))
    assert.equal(await page.isVisible('#dialogue'), false)
    assert.equal(await page.isDisabled('[data-op=clear]'), true)
    await paper.click()
    assert.equal(await png(), combined)
    assert.equal(digest(await paper.evaluate(c => c.toDataURL())), combined)
    await page.evaluate(async () => {
      const image = new Image()
      image.src = editor.png()
      await image.decode()
      editor.reset()
      editor.load(image)
    })
    assert.equal(await png(), combined)
    assert.equal(await page.evaluate(() => editor.revision), 0)
    assert.equal(await selection.isVisible(), false)
  })

  await t.test('描画中の下書き保存で線を切らず、脱稿・締切では終点まで確定する', async () => {
    for (const manual of [true, false]) {
      await reset()
      await mode('marker')
      const box = await paper.boundingBox()
      const move = x => page.mouse.move(box.x + box.width*x, box.y + box.height/2)
      await move(.15)
      await page.mouse.down()
      await move(.45)
      assert.notEqual(await png(), blank)
      await move(.75)
      const final = await page.evaluate(manual => {
        if (manual) return editor.finishPng()
        editor.lock(true)
        return editor.png()
      }, manual)
      await page.mouse.up()
      assert.deepEqual(await pixel(599, 300), [21, 18, 25, 255])
      assert.equal(await png(), digest(final))
      await page.evaluate(() => editor.lock(false))
      await op('undo')
      assert.equal(await png(), blank)
    }
  })

  await t.test('320px幅でも横にはみ出さず、タップした位置に描画できる', async () => {
    await page.setViewportSize({ width: 320, height: 640 })
    await reset()
    await page.tap('[data-mode="marker"]')
    await paper.tap()
    assert.deepEqual(await pixel(400, 300), [21, 18, 25, 255])
    await page.locator('[data-sfx]').first().tap()
    assert.ok(await selection.isVisible())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
  assert.deepEqual(errors, [])
})

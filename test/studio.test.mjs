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
  // Narrow screens keep the tools behind four tabs. Wide screens show them all.
  const open = async name => {
    const tab = page.locator('button[data-tab="' + name + '"]')
    if (await tab.isVisible()) await tab.click()
  }
  const mode = async name => {
    if (name !== 'select') await open('draw')
    await page.click('[data-mode="' + name + '"]')
  }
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
    const current = page.locator('[data-effect][aria-pressed=true]')
    assert.equal(await current.getAttribute('data-effect'), 'none')
    const samples = await page.locator('[data-effect] canvas').evaluateAll(nodes => nodes.map(c => c.toDataURL()))
    assert.equal(samples.length, 4)
    assert.equal(new Set(samples).size, 4)
    for (const key of ['flash','speed','focus','none']) {
      await page.click('[data-effect=' + key + ']')
      assert.equal(await current.getAttribute('data-effect'), key)
      frames.add(await png())
    }
    assert.equal(frames.size, 4)
    assert.equal(await png(), stamp)
    await op('undo')
    assert.equal(await current.getAttribute('data-effect'), 'focus')
    await op('redo')
    assert.equal(await current.getAttribute('data-effect'), 'none')
    await page.click('[data-effect=focus]')
    const combined = await png()
    const point = page.locator('.ink-center')
    const handle = await point.boundingBox()
    await point.click()
    assert.equal(await png(), combined)
    await drag(handle.x + 14, handle.y + 14, -90, -50)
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

  await t.test('端末の下書きは線・確定文字・擬音・効果を分離し、入力途中と履歴を除外する', async () => {
    await reset()
    const box = await paper.boundingBox()
    await drag(box.x+50,box.y+50,40,40)
    const ink = await png()
    assert.notEqual(ink,blank)
    await page.click('[data-part=thought]')
    await page.fill('#dialogue','確定')
    await op('apply')
    await page.locator('[data-sfx]').first().click()
    await page.click('[data-effect=focus]')
    const finished = await png()
    await page.click('[data-part=plain]')
    await page.fill('#dialogue','書きかけ')
    const draft = await page.evaluate(()=>editor.draft())
    assert.deepEqual(draft.items.map(item=>item.kind),['thought','sfx'])
    assert.ok(!JSON.stringify(draft).includes('書きかけ'))
    await op('cancel')
    await reset()
    await page.evaluate(async data=>{
      const image=await createImageBitmap(await (await fetch(data.raster)).blob())
      editor.restore(image,data)
      image.close()
    },draft)
    assert.equal(await png(),finished)
    assert.ok(await page.evaluate(()=>editor.revision > 0), '復元した下書きは未編集扱いにしない')
    assert.ok(await page.locator('[data-op=undo]').isDisabled())
    await page.click('[data-effect=none]')
    await mode('select')
    for (const [x,y] of [[200,185],[540,155]]) {
      await paper.click({position:{x:x*box.width/800,y:y*box.height/600}})
      await op('delete')
    }
    assert.equal(await png(),ink)
  })

  await t.test('タッチ模擬で見本の選択・集中線の微動と移動・周囲の作画・提出を区別する', async () => {
    const cdp = await page.context().newCDPSession(page)
    try {
      for (const width of [320,390,768]) {
        await page.setViewportSize({width,height:850})
        await reset()
        await open('effect')
        for (const effect of ['speed','flash','none','focus']) {
          const button = page.locator('[data-effect='+effect+']')
          await button.tap()
          assert.equal(await button.getAttribute('aria-pressed'),'true')
        }
        const point = page.locator('.ink-center')
        await paper.evaluate(c=>c.scrollIntoView({block:'center'}))
        const initial = await point.boundingBox()
        const x = initial.x + initial.width/2, y = initial.y + initial.height/2
        async function swipe(startX, startY, dx, dy) {
          const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent',{type,touchPoints})
          await touch('touchStart',[{x:startX,y:startY}])
          for(let i=1;i<=4;i++) await touch('touchMove',[{x:startX+dx*i/4,y:startY+dy*i/4}])
          // Hold still before lifting: a fast release counts as a fling, and Chromium
          // then swallows the click of the next tap.
          await page.waitForTimeout(150)
          await touch('touchMove',[{x:startX+dx,y:startY+dy}])
          await touch('touchEnd',[])
        }
        const original = await png()
        await swipe(x,y,2,1)
        assert.equal(await png(),original)
        await swipe(x,y,48,24)
        const moved = await png()
        assert.notEqual(moved,original)
        const handle = await point.boundingBox()
        assert.ok(Math.abs(handle.x-initial.x-48)<2 && Math.abs(handle.y-initial.y-24)<2)
        await swipe(x-50,y,100,0)
        assert.deepEqual(await point.boundingBox(),handle)
        assert.notEqual(await png(),moved)
        await page.locator('[data-op=undo]').tap()
        assert.equal(await png(),moved)
        await page.locator('[data-op=center]').tap()
        assert.ok(await point.isHidden())
        assert.equal(digest(await page.evaluate(()=>editor.finishPng())),moved)
      }
    } finally {
      await cdp.detach()
      await page.setViewportSize({width:1280,height:1200})
      await reset()
    }
  })

  await t.test('集中線の点だけをドラッグし、ペン・やり直し・提出画像を保つ', async () => {
    await reset()
    await page.click('[data-effect=focus]')
    const point = page.locator('.ink-center')
    const box = await paper.boundingBox()
    const x = box.x + box.width / 2, y = box.y + box.height / 2
    const original = await png()
    await drag(x, y, 2, 1)
    assert.equal(await png(), original)
    await drag(x, y, 60, 30)
    const moved = await png()
    assert.notEqual(moved, original)
    await op('undo')
    assert.equal(await png(), original)
    await op('redo')
    assert.equal(await png(), moved)
    const handle = await point.boundingBox()
    assert.ok(Math.abs(handle.x + handle.width/2 - x - 60) < 1)
    await drag(x, y + 30, 120, 0)
    assert.deepEqual(await point.boundingBox(), handle)
    assert.notEqual(await png(), moved)
    await op('undo')
    assert.equal(await png(), moved)
    await op('center')
    assert.ok(await point.isHidden())
    assert.equal(await png(), moved)
    await page.mouse.click(x + 60, y + 30)
    assert.notEqual(await png(), moved)
    await op('undo')
    assert.equal(await png(), moved)
    await page.click('[data-effect=speed]')
    assert.ok(await point.isHidden())
    await op('undo')
    assert.ok(await point.isVisible())
    const submitted = await page.evaluate(() => editor.finishPng())
    await page.evaluate(() => editor.lock(true))
    assert.ok(await point.isHidden())
    assert.equal(digest(submitted), moved)
    assert.equal(await png(), moved)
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
    await open('effect')
    for (const key of ['speed','flash','focus','none']) {
      const button = page.locator('[data-effect=' + key + ']')
      await button.tap()
      assert.equal(await button.getAttribute('aria-pressed'), 'true')
      assert.ok(await button.evaluate(b => b.scrollWidth <= b.clientWidth))
    }
    await open('draw')
    await page.tap('[data-mode="marker"]')
    await paper.tap()
    assert.deepEqual(await pixel(400, 300), [21, 18, 25, 255])
    await open('sfx')
    await page.locator('[data-sfx]').first().tap()
    assert.ok(await selection.isVisible())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })
  await t.test('320px幅の2倍表示で原稿を移動し、青・緑・黄で描いて戻せる', async () => {
    await reset()
    await mode('marker')
    const view = page.locator('.ink-view')
    const undo = page.getByRole('button', { name:/戻す/ })
    await op('zoom')
    await op('pan')
    await view.scrollIntoViewIfNeeded()
    const box = await view.boundingBox()
    assert.equal((await paper.boundingBox()).width, box.width * 2)
    const x = box.x + box.width / 2, y = box.y + box.height / 2
    await drag(x, y, -60, -40)
    const moved = await paper.boundingBox()
    assert.ok(moved.x + moved.width / 2 < x - 55 && moved.y + moved.height / 2 < y - 35)
    assert.equal(await png(), blank)
    assert.equal(await page.evaluate(() => editor.revision), 0)
    assert.ok(await undo.isDisabled())
    await op('pan')
    for (const [name, rgb] of [['青',[21,90,203]], ['緑',[20,118,72]], ['黄',[255,224,80]]]) {
      await page.getByRole('button', { name, exact:true }).tap()
      await view.scrollIntoViewIfNeeded()
      const rect = await paper.boundingBox()
      await page.touchscreen.tap(rect.x + rect.width * .625, rect.y + rect.height * .6)
      assert.deepEqual(await pixel(500, 360), [...rgb,255])
      await undo.tap()
      assert.equal(await png(), blank)
    }
    await op('redo')
    const painted = await png()
    await op('zoom')
    assert.equal(await png(), painted)
    assert.equal((await paper.boundingBox()).width, box.width)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  })

  await t.test('4タブは1つずつ開き、広い画面では全部の道具が原稿の左右に出て、編集状態が残る', async () => {
    await reset()
    const groups = ['draw', 'bubble', 'sfx', 'effect']
    const visible = async () => {
      const shown = []
      for (const name of groups) if (await page.locator('[data-group=' + name + ']').isVisible()) shown.push(name)
      return shown
    }
    for (const name of groups) {
      await open(name)
      assert.deepEqual(await visible(), [name])
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    await open('sfx')
    await page.locator('[data-sfx]').first().tap()
    const stamped = await png()
    await page.setViewportSize({ width:1440, height:810 })
    assert.deepEqual(await visible(), groups)
    assert.equal(await png(), stamped)
    // At every edge the actions stay on the paper, clear of the part and its handle.
    const view = await page.locator('.ink-view').boundingBox()
    for (const [u, v] of [[0,0],[1,0],[0,1],[1,1],[.5,.5]]) {
      const from = await selection.boundingBox()
      const x = from.x + from.width / 2, y = from.y + from.height / 2
      await drag(x, y, view.x + view.width * u - x, view.y + view.height * v - y)
      const part = await selection.boundingBox(), menu = await page.locator('.ink-edit').boundingBox()
      assert.ok(menu.x >= part.x + part.width || menu.x + menu.width <= part.x ||
        menu.y >= part.y + part.height || menu.y + menu.height <= part.y)
      assert.ok(menu.x >= view.x && menu.y >= view.y && menu.x + menu.width <= view.x + view.width &&
        menu.y + menu.height <= view.y + view.height)
    }
    await page.setViewportSize({ width:320, height:640 })
    assert.ok(await selection.isVisible())
    assert.deepEqual(await visible(), ['sfx'])
  })

  await t.test('ピンクと自由色で描き、塗り、元に戻し、次の原稿では黒に戻る', async () => {
    await reset()
    const picker = page.getByLabel('自由色')
    await mode('marker')
    await page.getByRole('button', { name:'ピンク' }).tap()
    assert.equal(await picker.inputValue(), '#ff86b8')
    await paper.tap()
    assert.deepEqual(await pixel(400, 300), [255,134,184,255])
    const pink = await png()
    await mode('bucket')
    await picker.fill('#6743bb')
    assert.equal(await page.locator('[data-ink][aria-pressed=true]').count(), 0)
    await paper.tap({position:{x:10,y:10}})
    assert.deepEqual(await pixel(40, 40), [103,67,187,255])
    assert.deepEqual(await pixel(400, 300), [255,134,184,255])
    await op('undo')
    assert.equal(await png(), pink)
    await mode('eraser')
    await picker.fill('#123456')
    assert.equal(await page.getAttribute('[data-mode=gpen]', 'aria-pressed'), 'true')
    await page.evaluate(() => editor.lock(true))
    assert.ok(await picker.isDisabled())
    await reset()
    assert.equal(await picker.inputValue(), '#151219')
    assert.equal(await png(), blank)
  })

  await t.test('スポイトは原稿の色を拾い、何も描かずに直前のペンかバケツへ戻る', async () => {
    await reset()
    const picker = page.getByLabel('自由色')
    const dropper = page.getByRole('button', { name:'スポイト' })
    const pressed = name => page.getAttribute('[data-mode=' + name + ']', 'aria-pressed')
    await mode('marker')
    await picker.fill('#6743bb')
    await paper.tap()
    await mode('marupen')
    await picker.fill('#d86a10')
    const box = await paper.boundingBox()
    await drag(box.x + 40, box.y + 40, 100, 0)
    const drawn = await png()
    const tapAt = (x, y) => paper.tap({ position:{ x:x * box.width / 800, y:y * box.height / 600 } })

    // A tap a little off a thin line still takes its colour, and the width is kept.
    await page.click('[data-size="16"]')
    await dropper.tap()
    assert.equal(await dropper.getAttribute('aria-pressed'), 'true')
    await tapAt(400, 300)
    assert.equal(await picker.inputValue(), '#6743bb')
    assert.equal(await pressed('marupen'), 'true')
    assert.equal(await page.inputValue('#brush'), '16')
    assert.equal(await png(), drawn)

    await mode('bucket')
    await mode('eraser')
    await dropper.tap()
    await page.mouse.click(box.x + 90, box.y + 43)
    assert.equal(await picker.inputValue(), '#d86a10')
    assert.equal(await pressed('bucket'), 'true', '消しゴムではなく色を使う道具に戻る')
    assert.equal(await png(), drawn)

    // Bare paper gives white. Pressing the dropper again leaves without picking.
    await dropper.tap()
    await tapAt(700, 500)
    assert.equal(await picker.inputValue(), '#ffffff')
    await dropper.tap()
    await dropper.tap()
    assert.equal(await pressed('bucket'), 'true')
    assert.equal(await picker.inputValue(), '#ffffff')

    // A solid patch is taken as it is, even when it is close to a known colour (a reloaded draft).
    await page.evaluate(async () => {
      const sheet = Object.assign(document.createElement('canvas'), { width:800, height:600 })
      const c = sheet.getContext('2d')
      c.fillStyle = 'white'
      c.fillRect(0, 0, 800, 600)
      c.fillStyle = '#202020'
      c.fillRect(300, 200, 200, 200)
      editor.load(sheet)
    })
    await dropper.tap()
    await tapAt(400, 300)
    assert.equal(await picker.inputValue(), '#202020')
    await reset()
    await mode('marker')
    await picker.fill('#6743bb')
    await paper.tap()

    // The effect handle must not take the tap, and effect lines can be picked too.
    await picker.fill('#155acb')
    await open('effect')
    await page.click('[data-effect=focus]')
    await open('draw')
    await dropper.tap()
    assert.ok(await page.locator('.ink-center').isHidden())
    const combined = await png()
    await tapAt(400, 300)
    assert.equal(await picker.inputValue(), '#6743bb')
    assert.equal(await png(), combined)
    await page.evaluate(() => editor.lock(true))
    assert.ok(await dropper.isDisabled())
  })

  const red = [216,39,27,255], white = [255,255,255,255]
  const shapes = ['line', 'rect', 'ellipse']
  // Page coordinates of a point given in the 800 x 600 pixels of the sheet.
  const spot = async (x, y) => {
    const box = await paper.boundingBox()
    return [box.x + x * box.width / 800, box.y + y * box.height / 600]
  }
  const press = async (...at) => {
    await page.mouse.move(...await spot(...at))
    await page.mouse.down()
  }
  const pull = async (...at) => page.mouse.move(...await spot(...at), { steps:4 })
  const release = () => page.mouse.up()

  await t.test('直線・四角・丸は、押した位置と離した位置で決まる輪郭だけを、今の色と太さで描く', async () => {
    await page.setViewportSize({ width:1280, height:1200 })
    const expected = {
      // Past both ends within the half width, but not in the corners of a square end.
      line:{ on:[[190,142],[300,225],[400,300],[610,457]], off:[[179,152],[400,200],[250,400]] },
      // The outer corners are filled: they are not rounded.
      rect:{ on:[[186,136],[613,463],[400,150],[200,300],[600,300],[400,450]], off:[[230,180],[400,300],[170,300]] },
      ellipse:{ on:[[400,150],[200,300],[600,300],[400,450],[541,406],[259,194]], off:[[205,155],[400,300],[595,445]] }
    }
    for (const name of shapes) for (const [from, to] of [[[200,150],[600,450]], [[600,450],[200,150]]]) {
      await reset()
      await mode(name)
      await page.click('[data-ink="#d8271b"]')
      await page.fill('#brush', '34')
      await press(...from)
      await pull(...to)
      await release()
      for (const at of expected[name].on) assert.deepEqual(await pixel(...at), red, name + ' ' + at)
      for (const at of expected[name].off) assert.deepEqual(await pixel(...at), white, name + ' ' + at)
    }
    await page.click('[data-ink="#ffffff"]')
    await mode('line')
    await press(400, 100)
    await pull(400, 500)
    await release()
    assert.deepEqual(await pixel(400, 150), white)
  })

  await t.test('図形の太さは筆圧で変わらず、Gペンは変わる', async () => {
    const cdp = await page.context().newCDPSession(page)
    const drawn = async (name, force) => {
      await reset()
      await mode(name)
      const [x, y] = await spot(200, 200)
      const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
      await touch('touchStart', [{ x, y, force }])
      for (let i = 1; i <= 8; i++) await touch('touchMove', [{ x:x + i * 20, y:y + i * 10, force }])
      await touch('touchEnd', [])
      return png()
    }
    for (const name of shapes) assert.equal(await drawn(name, .1), await drawn(name, .9))
    assert.notEqual(await drawn('gpen', .1), await drawn('gpen', .9))
    await cdp.detach()
  })

  await t.test('ドラッグ中の図形は確定後と同じに見え、前の形を残さず、1回で取り消しとやり直しができる', async () => {
    await reset()
    await page.click('[data-effect=speed]')
    await page.locator('[data-sfx]').first().click()
    const base = await png()
    for (const name of shapes) {
      await mode(name)
      await press(100, 80)
      await pull(700, 550)
      const wide = await png()
      await pull(400, 300)
      const shown = await png()
      assert.notEqual(shown, base)
      assert.notEqual(shown, wide)
      await release()
      assert.equal(await png(), shown)
      await op('undo')
      assert.equal(await png(), base)
      // The same shape without the detour leaves the same sheet.
      await press(100, 80)
      await pull(400, 300)
      await release()
      assert.equal(await png(), shown)
      await op('undo')
      await op('redo')
      assert.equal(await png(), shown)
      await op('undo')
    }
  })

  await t.test('画面上で4px未満の図形は、表示倍率によらず描かず、履歴も変更も残さない', async () => {
    await reset()
    const undo = page.locator('[data-op=undo]')
    for (const zoom of [false, true]) {
      if (zoom) await op('zoom')
      const box = await page.locator('.ink-view').boundingBox()
      const x = Math.round(box.x + box.width / 2), y = Math.round(box.y + box.height / 2)
      for (const name of shapes) {
        await mode(name)
        await page.mouse.move(x, y)
        await page.mouse.down()
        await page.mouse.move(x + 90, y + 60)
        assert.notEqual(await png(), blank)
        await page.mouse.move(x + 3, y)
        await page.mouse.up()
        assert.equal(await png(), blank)
        assert.ok(await undo.isDisabled())
        assert.equal(await page.evaluate(() => editor.revision), 0)
      }
      await mode('line')
      await drag(x, y, 4, 0)
      assert.notEqual(await png(), blank)
      await reset()
    }
  })

  await t.test('図形は原稿の外へ引くと内側だけが残り、拡大中も指の位置に描き、表示移動中は描かない', async () => {
    await reset()
    await mode('rect')
    await press(600, 200)
    await pull(900, 400)
    await release()
    const ink = [21,18,25,255]
    for (const at of [[600,300],[798,200],[798,400]]) assert.deepEqual(await pixel(...at), ink)
    assert.deepEqual(await pixel(798, 300), white, '終点を原稿の端に寄せない')

    await reset()
    await mode('line')
    await op('zoom')
    await op('pan')
    await press(400, 300)
    await pull(450, 330)
    await release()
    assert.equal(await png(), blank)
    await op('pan')
    await press(350, 300)
    await pull(500, 300)
    await release()
    for (const [x, color] of [[340,white],[350,ink],[499,ink],[510,white]]) assert.deepEqual(await pixel(x, 300), color)
  })

  await t.test('図形のドラッグ中に脱稿・締切になると表示中の形で確定し、端末に打ち切られると破棄する', async () => {
    for (const manual of [true, false]) {
      await reset()
      await mode('ellipse')
      await press(200, 150)
      await pull(500, 400)
      const shown = await png()
      const final = await page.evaluate(manual => {
        if (manual) return editor.finishPng()
        editor.lock(true)
        return editor.png()
      }, manual)
      await release()
      assert.notEqual(shown, blank)
      assert.equal(digest(final), shown)
      assert.equal(await png(), shown)
      await page.evaluate(() => editor.lock(false))
      await op('undo')
      assert.equal(await png(), blank)
    }

    const cdp = await page.context().newCDPSession(page)
    const touch = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints })
    const [x, y] = await spot(300, 200)
    const interrupted = async () => {
      const before = await png()
      await touch('touchStart', [{ x, y }])
      await touch('touchMove', [{ x:x + 120, y:y + 90 }])
      // Chromium delivers touch moves with the next frame.
      await page.evaluate(() => new Promise(requestAnimationFrame))
      assert.notEqual(await png(), before)
      const revision = await page.evaluate(() => editor.revision)
      await touch('touchCancel', [])
      assert.equal(await png(), before)
      return revision
    }
    await reset()
    await mode('rect')
    await interrupted()
    assert.ok(await page.locator('[data-op=undo]').isDisabled())
    assert.equal(await page.evaluate(() => editor.revision), 0)
    await drag(x, y, 60, 0)
    // The app saves a sheet only when the revision differs from the one it last sent, which may hold the preview.
    const sent = await interrupted()
    assert.notEqual(await page.evaluate(() => editor.revision), sent)
    await op('undo')
    assert.equal(await png(), blank)
    await cdp.detach()
  })

  await t.test('描いた図形は選べない絵の一部になり、バケツ・消しゴム・下書きに反映される', async () => {
    await reset()
    await mode('ellipse')
    await press(200, 150)
    await pull(600, 450)
    await release()
    const outline = await png()
    await mode('select')
    await paper.click({ position:{ x:(await paper.boundingBox()).width / 4, y:(await paper.boundingBox()).height / 2 } })
    assert.equal(await selection.isVisible(), false)
    await mode('bucket')
    await page.click('[data-ink="#d8271b"]')
    await page.mouse.click(...await spot(400, 300))
    assert.deepEqual(await pixel(400, 300), red)
    assert.deepEqual(await pixel(210, 160), white)
    await op('undo')
    assert.equal(await png(), outline)
    await mode('eraser')
    await page.mouse.click(...await spot(400, 150))
    assert.deepEqual(await pixel(400, 150), white)
    const erased = await png()
    const draft = await page.evaluate(() => editor.draft())
    assert.deepEqual(draft.items, [])
    await reset()
    await page.evaluate(async data => {
      const image = await createImageBitmap(await (await fetch(data.raster)).blob())
      editor.restore(image, data)
    }, draft)
    assert.equal(await png(), erased)
  })

  await t.test('図形の道具は7pxで始まり、色を選んでも変わらず、スポイトや別のタブから戻ってくる', async () => {
    await page.setViewportSize({ width:320, height:640 })
    const help = page.locator('.ink-help')
    for (const [name, label] of [['line','直線'], ['rect','四角'], ['ellipse','丸']]) {
      await reset()
      const tool = page.getByRole('button', { name:label, exact:true })
      const active = async () => {
        assert.equal(await tool.getAttribute('aria-pressed'), 'true')
        assert.equal(await page.locator('.ink-pens [aria-pressed=true]').count(), 1)
        assert.match(await help.innerText(), /ドラッグ/)
      }
      await mode('marker')
      await tool.tap()
      assert.equal(await tool.getAttribute('data-mode'), name)
      assert.equal(await page.inputValue('#brush'), '7')
      await active()
      assert.ok(await tool.evaluate(b => b.scrollWidth <= b.clientWidth))
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      await page.click('[data-size="16"]')
      await page.click('[data-ink="#155acb"]')
      await active()
      await mode('dropper')
      assert.match(await help.innerText(), /図形/)
      await paper.tap()
      await active()
      assert.equal(await page.inputValue('#brush'), '16')
      await open('bubble')
      assert.equal(await tool.isVisible(), false)
      await open('draw')
      await active()
    }
  })

  await t.test('記号を配置したあとに拡縮し、原稿の表示倍率とは独立して取り消せる', async () => {
    await reset()
    await open('sfx')
    await page.locator('[data-sfx="！？"]').tap()
    const original = await png()
    const initial = await selection.boundingBox()
    await op('grow')
    const grown = await png()
    assert.notEqual(grown, original)
    assert.ok((await selection.boundingBox()).width > initial.width)
    await op('zoom')
    assert.equal(await png(), grown)
    await op('shrink')
    assert.equal(await png(), original)
    await op('undo')
    assert.equal(await png(), grown)
    await reset()
    assert.ok(await page.isHidden('[data-op=pan]'))
  })
  assert.deepEqual(errors, [])
})

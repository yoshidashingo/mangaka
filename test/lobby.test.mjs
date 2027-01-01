import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

// The host's pen name matches the anonymous label of seat 1.
const names = ['作者1', 'ゲストA', 'ゲストB', 'ゲストC']
const timeoutTest = process.env.MANGAKA_TIMEOUT_TEST === '1'
const shots = timeoutTest ? undefined : process.env.MANGAKA_SHOTS

async function screenshot(page, name) {
  if (!shots) return
  await mkdir(shots, {recursive:true})
  await page.screenshot({
    path:join(shots, name + '.png'), fullPage:true,
    mask:[page.locator('#invite')], animations:'disabled'
  })
}

// Compare the actual pixels, regardless of PNG compression or how images are served.
async function pixels(locator) {
  return locator.evaluate(async node => {
    const image = node instanceof HTMLImageElement
    if (image) await node.decode()
    const canvas = document.createElement('canvas')
    canvas.width = image ? node.naturalWidth : node.width
    canvas.height = image ? node.naturalHeight : node.height
    if (canvas.width !== 800 || canvas.height !== 600) throw Error('原稿サイズが不正です')
    const ctx = canvas.getContext('2d')
    ctx.drawImage(node, 0, 0)
    const rgba = ctx.getImageData(0, 0, 800, 600).data
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', rgba)))
  })
}

async function openTab(page, name) {
  const tab = page.locator('button[data-tab=' + name + ']')
  if (await tab.isVisible()) await tab.click()
}

async function draw(page, seat, round) {
  const paper = page.locator('#paper')
  await paper.scrollIntoViewIfNeeded()
  const blank = await pixels(paper)
  const box = await paper.boundingBox()
  const touch = seat ? await page.context().newCDPSession(page) : null
  // Draw a different face per seat and round, using real mouse and touch input.
  async function stroke(points) {
    for (const [i,[u,v]] of points.entries()) {
      const x = box.x + box.width * u, y = box.y + box.height * v
      if (touch) {
        await touch.send('Input.dispatchTouchEvent', {
          type:i ? 'touchMove' : 'touchStart', touchPoints:[{ x, y }]
        })
      } else {
        await page.mouse.move(x, y)
        if (!i) await page.mouse.down()
      }
    }
    if (touch) await touch.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]})
    else await page.mouse.up()
  }
  const cx = 0.42 + 0.08 * seat
  await stroke(Array.from({length:25}, (_,i) => {
    const a = Math.PI * i / 12
    return [cx + 0.232 * Math.cos(a), 0.5 + 0.31 * Math.sin(a)]
  }))
  for (const dx of [-0.09,0.09]) await stroke([[cx+dx,0.38],[cx+dx,0.48]])
  await stroke([[cx-0.11,0.62],[cx,[0, 0.71, 0.55, 0.62][round]],[cx+0.11,0.62]])
  const handDrawn = await pixels(paper)
  assert.notDeepEqual(handDrawn, blank)
  // Keep editable parts selected when submitting. Screens and downloads
  // must match the flattened paper even for auto-submit and restored drafts.
  if (seat === 0) {
    await openTab(page, 'bubble')
    await page.locator('[data-part=normal]').click()
    await page.locator('#dialogue').fill('第' + round + '話！')
    await page.locator('#vertical').check()
    await page.locator('[data-op=apply]').click()
  } else {
    await openTab(page, 'effect')
    await page.locator('[data-effect=focus]').click()
    const point = page.locator('.ink-center')
    await point.scrollIntoViewIfNeeded()
    const handle = await point.boundingBox()
    const x = handle.x + handle.width/2, y = handle.y + handle.height/2
    const before = await pixels(paper)
    await touch.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x,y}]})
    await touch.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:x+40,y:y-24}]})
    // Hold still before lifting: a fast release counts as a fling, and Chromium
    // then swallows the click of the next tap.
    await page.waitForTimeout(150)
    await touch.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:x+40,y:y-24}]})
    await touch.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]})
    assert.ok(Math.abs((await point.boundingBox()).x - handle.x - 40) < 2)
    assert.notDeepEqual(await pixels(paper), before)
    await touch.detach()
    await openTab(page, 'sfx')
    await page.locator('[data-sfx]').nth(seat).tap()
  }
  assert.ok(await page.locator('.ink-selection').isVisible())
  const result = await pixels(paper)
  assert.notDeepEqual(result, handDrawn)
  return result
}

async function save(page, panels, missingIndex = -1) {
  // Compare the actual export draw calls to the displayed prompts, including wrapped lines.
  await page.evaluate(() => {
    window.exportedLines = []
    const proto = CanvasRenderingContext2D.prototype
    const original = proto.fillText
    proto.fillText = function (text, x, y, ...args) {
      if (this.font.includes('26px')) window.exportedLines.push({text, x, y})
      return original.call(this, text, x, y, ...args)
    }
    window.restoreText = () => { proto.fillText = original }
  })
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#save').click()])
  const exported = await page.evaluate(() => { window.restoreText(); return window.exportedLines })
  const prompts = await page.locator('#board .instruction').allTextContents()
  const bytes = await readFile(await download.path())
  assert.match(download.suggestedFilename(), /\.png$/i)
  assert.equal(bytes.subarray(0,8).toString('hex'), '89504e470d0a1a0a')
  const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20)
  assert.ok(width >= 600 && height >= 600)
  // Decode the saved file. Check the actual image at every panel position,
  // independent of device font rasterization, PNG metadata and compression.
  const result = await page.evaluate(async ({encoded, count}) => {
    const png = Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
    const image = await createImageBitmap(new Blob([png],{type:'image/png'}))
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height
    const ctx = canvas.getContext('2d', {willReadFrequently:true})
    ctx.drawImage(image,0,0)
    const cols = count === 4 ? 2 : 3
    const digest = async (...rect) => Array.from(new Uint8Array(
      await crypto.subtle.digest('SHA-256', ctx.getImageData(...rect).data)))
    const checks = []
    const ink = (...rect) => ctx.getImageData(...rect).data.some((v,i) => i%4 === 0 && v < 80)
    const labels = [ink(0,0,image.width,130)]
    for (let i=0; i<count; i++) {
      const x=30 + i%cols*820, y=140 + Math.floor(i/cols)*(image.height-150)/Math.ceil(count/cols)
      checks.push(await digest(x, y, 800, 600))
      labels.push(ink(x,y+601,800,48), ink(x,y+656,800,34))
    }
    return {checks, labels}
  }, {encoded:bytes.toString('base64'), count:panels.length})
  for (const [i, expected] of panels.entries()) {
    const cols = panels.length === 4 ? 2 : 3
    const stride = (height - 150) / Math.ceil(panels.length / cols)
    const top = 140 + Math.floor(i / cols) * stride
    const lines = exported.filter(p => p.x === 430 + i % cols * 820 && p.y >= top + 655 && p.y < top + stride)
    assert.equal(lines.map(p => p.text).join(''), prompts[i])
    if (i === missingIndex) assert.notDeepEqual(result.checks[i], expected)
    else assert.deepEqual(result.checks[i], expected)
  }
  assert.deepEqual(result.labels, Array(2*panels.length+1).fill(true))
  return {width, height, checkedPanels:result.checks.length}
}

// Only the second round's final seat loses its automatic submission. Block
// retries too, so its image can only be recovered from the last stored draft.
async function trackSubmissions(pages) {
  let savedDraft
  const rounds = [1,2].map(() => pages.map(() => ({
    manual:0, automatic:0, attempts:0, drafts:0, blocked:0
  })))
  for (const [i, page] of pages.entries()) {
    await page.route('**/auto', async route => {
      const {round} = route.request().postDataJSON()
      const stats = rounds[round - 1][i]
      stats.attempts++
      // Hold one submission beyond the former two-second client timeout.
      if (i === 1 && round === 1) await new Promise(resolve => setTimeout(resolve, 2500))
      if (i === 2 && round === 2) {
        stats.blocked++
        return route.abort('failed')
      }
      return route.fallback()
    })
    page.on('response', response => {
      const action = new URL(response.url()).pathname.split('/').at(-1)
      if (!['draft','submit','auto'].includes(action) || !response.ok()) return
      const request = response.request()
      if (request.method() !== 'POST') return
      const {round, png, game} = request.postDataJSON()
      if (game === 2) return
      const stats = rounds[round - 1][i]
      if (action === 'draft') {
        stats.drafts++
        if (round === 2 && i === 2) savedDraft = png
      } else if (action === 'submit') stats.manual++
      else stats.automatic++
    })
  }
  function verify() {
    for (const [r, row] of rounds.entries()) {
      for (const [i, stats] of row.entries()) {
        const manual = r === i
        const fallback = r === 1 && i === 2
        assert.equal(stats.manual, Number(manual))
        assert.equal(stats.automatic, Number(!manual && !fallback))
        if (r === 0 && i === 1) assert.equal(stats.attempts, 1, '遅い自動提出を途中でやり直さない')
        if (manual) assert.equal(stats.attempts, 0, '手動提出済みの原稿は自動送信しない')
        if (fallback) {
          assert.ok(stats.drafts > 0 && stats.blocked > 0)
          assert.equal(stats.attempts, stats.blocked)
        }
      }
    }
    console.log('6コマの提出経路を確認（手動2、自動3、下書きから回収1）')
  }
  return {verify, restore: expected => restoreDraft(pages[2], expected, () => savedDraft)}
}

async function restoreDraft(page, expected, savedDraft) {
  // A previous stroke may have triggered an earlier save. Wait for the
  // acknowledgement that includes the last stroke before reloading.
  const png = await page.locator('#paper').evaluate(c => c.toDataURL())
  if (savedDraft() !== png) await page.waitForResponse(response =>
    new URL(response.url()).pathname.endsWith('/draft') && response.ok() &&
    response.request().method() === 'POST' && response.request().postDataJSON().png === png)
  const saved = page.locator('#draftStatus').filter({hasText:'下書き保存済み'})
  await saved.waitFor()
  await page.reload()
  await page.locator('#work[data-round="2"]').waitFor()
  await saved.waitFor()
  assert.deepEqual(await pixels(page.locator('#paper')), expected)
  // A real user gesture after reload enables Web Audio again.
  await page.locator('#hidePrompt').click()
}

// Observe the real Web Audio graph without replacing browser APIs.
async function observeAudio(page) {
  const client = await page.context().newCDPSession(page)
  let tones = 0, bursts = 0
  const contexts = new Map()
  const update = ({context}) => contexts.set(context.contextId, context.contextState)
  client.on('WebAudio.contextCreated', update)
  client.on('WebAudio.contextChanged', update)
  client.on('WebAudio.audioNodeCreated', ({node}) => {
    if (/Oscillator/i.test(node.nodeType)) tones++
    if (/BufferSource/i.test(node.nodeType)) bursts++
  })
  await client.send('WebAudio.enable')
  return count => {
    assert.equal(tones, count, '各コマ1回の発振音')
    assert.equal(bursts, count, '各コマ1回のノイズ')
    assert.ok([...contexts.values()].includes('running'), 'AudioContextが再生中')
    tones = bursts = 0
  }
}

async function watchShow(pages, panels, audio, rotation=0) {
  await Promise.all(pages.map(async (page, seat) => {
    await page.locator('#show').waitFor()
    assert.ok(await page.locator('#next').isHidden())
    const images = page.locator('#reel .revealed img')
    assert.equal(await images.count(), 0)
    for (const [i, panel] of panels.entries()) {
      await page.waitForFunction(number => {
        const s = document.getElementById('spotlight')
        return s?.dataset.panel === String(number) && s.getClientRects().length > 0
      }, i + 1)
      assert.equal(await page.locator('#reel li:not(.revealed)').count(), panels.length - i - 1)
      assert.equal(await page.locator('#reel [aria-current=true] b').innerText(), String(i + 1))
      assert.equal(await page.locator('#credit .like:visible').count(), rotation && seat === 1 ? 0 : 3)
      assert.equal(await page.locator('#save:visible:enabled').count(), 0)
      assert.equal(await images.count(), i + 1)
      assert.deepEqual(await pixels(page.locator('#spotlight img')), panel)
      assert.deepEqual(await pixels(images.nth(i)), panel)
      const seatShown = String((i+rotation) % pages.length)
      assert.equal(await page.locator('.band-author .face').getAttribute('data-seat'), seatShown)
      // One device hides the instructions on the first panel, and the next panel keeps them hidden.
      const stagePrompt = page.locator('#credit .order .instruction')
      if (seat === 1 && i === 1) {
        assert.ok(await stagePrompt.isHidden())
        assert.equal(await page.locator('#stageInstructions').innerText(), '指示を表示')
      } else assert.ok(await stagePrompt.isVisible())
      if (seat === 1 && i < 2) await page.locator('#stageInstructions').click()
    }
    await page.locator('#save:enabled').waitFor()
    for (const [i, panel] of panels.entries()) {
      assert.deepEqual(await pixels(page.locator('#board .revealed img').nth(i)), panel)
      assert.equal(await page.locator('#board .face').nth(i).getAttribute('data-seat'), String((i+rotation) % pages.length))
      assert.ok((await page.locator('#board figcaption').nth(i).innerText()).endsWith(names[(i+rotation) % pages.length]))
    }
    assert.ok(await page.locator('#spotlight').isHidden())
    assert.ok(await page.locator('#next').isHidden())
    audio[seat](panels.length)
  }))
  console.log(panels.length + 'コマの自動上映・一覧・Web Audioノード数を全席で確認')
}

async function play(pages, origin, count, newPage) {
  const n = pages.length
  const seats = names.map((name, i) => i < n ? name : '空席')
  const prefix = n === 3 ? String(count) : n + 'p-' + count
  let url = origin
  for (const [i, page] of pages.entries()) {
    // Do not print the invite if navigation fails.
    await page.goto(url).catch(() => assert.fail('入室画面に移動できません'))
    await page.locator('#name').fill(names[i])
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
    assert.ok(await page.locator('#rules').isHidden())
    await page.locator('#rulesHome').click()
    assert.equal(await page.locator('#rules li:visible').count(), 5)
    await page.locator('#rulesClose').click()
    if (i === 0) await screenshot(page, prefix + '-entry')
    await page.locator('#go').click()
    await page.locator('#lobby').waitFor()
    assert.ok(!new URL(page.url()).hash)
    if (i === 0) {
      url = await page.locator('#invite').inputValue()
      assert.ok(url.startsWith(page.url() + '#invite=') && /\?room=[a-f0-9]{64}#invite=[a-f0-9-]+$/.test(url))
      assert.ok(await page.locator('#start').isDisabled())
    } else {
      assert.ok(await page.locator('#invite').isHidden())
    }
  }

  const [host, guest] = pages
  const lastSeat = host.locator('#seats b').nth(n - 1)
  await lastSeat.filter({hasText:names[n - 1]}).waitFor()
  if (n === 3 && count === 3) {
    // The invited guest frees the seat and switches to a fresh browser profile.
    await ready(host)
    await ready(guest)
    await host.locator('#ready[aria-pressed=true]').waitFor()
    await guest.locator('#ready[aria-pressed=true]').waitFor()
    const old = pages[2]
    old.once('dialog', dialog => dialog.accept())
    await old.locator('#leave').click()
    await old.locator('#left').waitFor()
    assert.equal(await old.locator('#left').getByRole('button').count(), 0)
    await lastSeat.filter({hasText:'空席'}).waitFor()
    for (const page of [host, guest]) {
      await page.locator('#ready[aria-pressed=false]').waitFor()
      assert.ok(await page.locator('#start').isDisabled())
      assert.equal(await page.locator('#panelCount').inputValue(), '4')
    }
    const browser = old.context().browser()
    await old.context().close()
    const fresh = pages[2] = await newPage(browser, 2)
    await fresh.goto(url).catch(() => assert.fail('再入室画面に移動できません'))
    await fresh.locator('#name').fill(names[2])
    await fresh.locator('#go').click()
    await fresh.locator('#lobby').waitFor()
    assert.ok(!new URL(fresh.url()).hash)
    assert.ok(await fresh.locator('#invite').isHidden())
    await lastSeat.filter({hasText:names[2]}).waitFor()
    console.log('ゲストの明示退出・準備解除・別プロファイルからの招待URL再参加を確認')
  }
  const returning = pages.at(-1)
  assert.ok(await host.locator('#start').isDisabled(), '入室だけでは開始できない')
  assert.match(await guest.locator('#nextStep').innerText(), /あなたも/)
  assert.ok(await guest.locator('#duration').isDisabled())
  if (n === 4 && !timeoutTest) {
    assert.equal(await host.locator('#duration').inputValue(), '120')
    await host.locator('#duration').selectOption('90')
    await guest.waitForFunction(() => document.querySelector('#duration').value === '90')
  }
  const length = host.locator('#lobby #panelCount')
  const choices = n === 3 ? ['6','3'] : n === 2 ? ['4','6'] : ['4']
  assert.deepEqual(await length.locator('option').evaluateAll(opts => opts.map(o => o.value)), choices)
  assert.equal(await length.inputValue(), choices[0])
  if (String(count) !== choices[0]) await length.selectOption(String(count))
  const card = host.locator('#cards button').nth(1)
  let title = await card.locator('b').textContent()
  await host.locator('#choose').click()
  await card.click()
  await host.locator('#decide').click()
  for (const other of pages.slice(1)) {
    assert.equal(await other.locator('#panelCount:visible:enabled').count(), 0)
    assert.equal(await other.locator('#cards button:visible:enabled').count(), 0)
  }
  for (const page of pages) {
    await page.locator('#current').filter({hasText:title}).waitFor()
    assert.equal(await page.locator('#format').innerText(), n+'人で全'+count+'コマ（1人'+count/n+'枚）')
    await page.locator('#nextStep').filter({hasText:"準備完了"}).waitFor()
    assert.deepEqual(await page.locator('#seats b').allTextContents(), seats)
    assert.ok(await page.locator('#start').isDisabled())
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
  }
  async function ready(page) {
    const [response] = await Promise.all([
      page.waitForResponse(r => new URL(r.url()).pathname.endsWith('/ready') && r.request().method() === 'POST'),
      page.locator('#ready').click()
    ])
    assert.ok(response.ok())
  }
  for (const page of pages.slice(0, -1)) await ready(page)
  const seatsReady = flags => async response => {
    if (response.request().method() !== 'GET' || !new URL(response.url()).pathname.startsWith('/api/rooms/')) return false
    const state = await response.json().catch(() => null)
    return state?.ready?.slice(0, n).join() === flags.join()
  }
  await host.waitForResponse(seatsReady(pages.map(p => p !== returning)))
  assert.ok(await host.locator('#start').isDisabled(), '全員が準備完了するまで開始できない')
  await ready(returning)
  await host.locator('#start:enabled').waitFor()
  assert.equal(await host.locator('#seats .prepared small').count(), n)
  assert.match(await host.locator('#seats .me small').innerText(), /✓ 準備完了/)
  for (const page of pages.slice(1)) assert.ok(await page.locator('#start').isDisabled())
  await Promise.all([
    returning.waitForResponse(seatsReady(pages.map(() => true))),
    returning.reload()
  ])
  await returning.locator('#lobby').waitFor()
  assert.equal(await returning.locator('.me b').innerText(), names[n - 1])
  assert.equal(await returning.locator('#current').innerText(), title)
  assert.ok(await returning.locator('#picker').isHidden())
  if (n === 4) {
    // Real duration, including a vote change, a reload and one abstention.
    title = await host.locator('#cards button b').nth(2).textContent()
    await host.locator('#openVote').click()
    await Promise.all(pages.map(async (page, seat) => {
      await page.locator('#voteTime').waitFor()
      assert.ok(await page.locator('#start').isDisabled())
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      if (seat === 3) return
      const choose = async id => {
        await page.locator('#cards button').nth(id).click()
        await page.locator('#cards button[aria-pressed=true] b').filter({
          hasText:await page.locator('#cards button b').nth(id).innerText()
        }).waitFor()
      }
      await choose(seat === 0 ? 2 : 0)
      if (seat === 1) {
        await choose(2)
        await page.reload()
        await page.locator('#cards button[aria-pressed=true] b').filter({hasText:title}).waitFor()
      }
    }))
    await screenshot(guest, 'vote-mobile')
    await screenshot(host, 'vote')
    await Promise.all(pages.map(page => page.locator('#current').filter({hasText:title}).waitFor({timeout:26000})))
    await host.locator('#start:enabled').waitFor()
    for (const page of pages) {
      await page.locator('#result').waitFor()
      assert.ok(await page.locator('#picker').isHidden(), '投票が終わると待合室に戻る')
      assert.equal(await page.locator('#winner').innerText(), title)
      assert.match(await page.locator('#outcome').innerText(), /2票/)
      await page.locator('#art[data-status=ready]').waitFor()
      assert.ok(await page.locator('#art').evaluate(c=>c.toDataURL().length>8000))
      assert.ok((await page.innerText('#description')).trim())
    }
    for (const page of pages) assert.equal(await page.locator('#cards button:enabled').count(), 0)
    console.log('4人の20秒投票、変更・再読込・棄権・最多票と全員の確定お題を確認')
  }
  const audio = await Promise.all(pages.map(observeAudio))
  const submissions = timeoutTest ? await trackSubmissions(pages) : null
  await screenshot(host, prefix + '-lobby')
  await host.locator('#start').click()

  const instructions = await Promise.all(pages.map(async page => {
    await page.locator('#reading').waitFor()
    assert.ok(await page.locator('#work').isHidden())
    assert.equal(await page.locator('#readTopic').innerText(), title)
    return page.locator('#readPrompt').innerText()
  }))
  assert.equal(new Set(instructions).size, n)
  const panels = []
  for (let r = 1; r <= count / n; r++) {
    const prompts = new Set(), deadlines = new Set()
    await Promise.all(pages.map(async (page, i) => {
      await page.locator('#work[data-round="' + r + '"]').waitFor()
      await page.locator('#prompt').waitFor()
      assert.equal(await page.locator('#topic').innerText(), title)
      const number = n * (r - 1) + i + 1
      assert.equal(await page.locator('#role').innerText(), count === 3 ? '序破急'[i] : count === 4 ? '起承転結'[number - 1] : number + 'コマ目')
      prompts.add(await page.locator('#prompt').innerText())
      deadlines.add(await page.evaluate(() => state.deadline))
      panels[number - 1] = await draw(page, i, r)
    }))
    assert.ok(prompts.size === n && !prompts.has(''))
    assert.ok(deadlines.size === 1 && !deadlines.has(null))
    if (r === 1) {
      await screenshot(host, prefix + '-draw')
      await screenshot(guest, prefix + '-mobile')
    }
    if (timeoutTest) {
      await pages[r - 1].locator('#submit').click()
      if (r === 2) await submissions.restore(panels[5])
    } else {
      await Promise.all(pages.map(p => p.locator('#submit').click()))
    }
  }

  await watchShow(pages, panels, audio)
  submissions?.verify()
  await screenshot(host, prefix + '-show')
  assert.equal(await host.locator('#spoilers').count(), 0)
  assert.equal(await host.locator('#save').innerText(), 'PNGで保存')
  assert.equal(await host.locator('#continue').innerText(), '続ける')
  const row = page => page.locator('#board .reactions').first()
  assert.deepEqual(await row(guest).locator('button').allTextContents(), ['👍','👏','😆'])
  await row(guest).getByRole('button', {name:'拍手'}).click()
  await row(host).locator('.received').filter({hasText:'👏'}).waitFor()
  await row(guest).locator('[aria-pressed=true]').filter({hasText:'👏'}).waitFor()
  assert.equal(await row(guest).locator('button:enabled').count(), 0)
  assert.doesNotMatch(await row(host).innerText(), /[0-9]/)
  await guest.locator('#toggleReactions').click()
  assert.ok(await row(guest).isHidden())
  assert.ok(await row(host).isVisible())
  // Hiding the instructions stays on this device, and the saved picture keeps them.
  const instruction = page => page.locator('#board .instruction').first()
  await guest.locator('#toggleInstructions').click()
  assert.equal(await guest.locator('#toggleInstructions').innerText(), '指示を表示')
  assert.ok(await instruction(guest).isHidden())
  assert.ok(await instruction(host).isVisible())
  const hiddenSave = await save(guest, panels)
  await guest.locator('#toggleInstructions').click()
  assert.ok(await instruction(guest).isVisible())
  assert.deepEqual(await save(guest, panels), hiddenSave)
  const saved = await Promise.all(pages.map(async page => {
    assert.ok(await page.locator('#board .instruction').first().isVisible())
    await page.locator('#board .instruction').nth(count - 1).waitFor()
    assert.equal(await page.locator('#board .instruction').count(), count)
    return save(page, panels)
  }))
  for (const file of saved) {
    assert.deepEqual(file, saved[0])
    assert.equal(file.width, count === 4 ? 1680 : 2500)
    const extra = (file.height - 150) / (count === 3 ? 1 : 2) - 680
    assert.ok(extra > 0 && extra % 36 === 0)
  }
  if (n === 3 && count === 3) {
    // Simulate an unreadable second panel on one device only.
    await guest.route(/\/panel\/1\?game=1$/, route => route.fulfill({
      contentType:'image/png', body:'unreadable'
    }))
    await guest.reload()
    await guest.locator('#board .panel-art').nth(1).filter({hasText:'原稿を受信できませんでした'}).waitFor()
    await save(guest, panels, 1)
  }
  const room = host.url()
  await Promise.all(pages.map(p => p.locator('#continue').click()))
  await host.locator('#start:enabled').waitFor()
  for (const [i, page] of pages.entries()) {
    await page.locator('#lobby').waitFor()
    assert.ok(page.url() === room, '同じ部屋のロビーに戻る')
    assert.equal(await page.locator('#format').innerText(), n+'人で全'+count+'コマ（1人'+count/n+'枚）')
    await page.locator('#nextStep').filter({hasText:"準備完了"}).waitFor()
    assert.deepEqual(await page.locator('#seats b').allTextContents(), seats)
    assert.equal(await page.locator('#start').isEnabled(), i === 0)
    if (i !== 0) assert.equal(await page.locator('#end:visible:enabled').count(), 0)
  }
  if (n === 3 && count === 6) {
    // Try the short story in the same room, with new prompts and blank canvases.
    await length.selectOption('3')
    await host.locator('#choose').click()
    await host.locator('#free #keyword').fill('放課後')
    await host.locator('#free button').click()
    await host.locator('#decide').filter({hasText:'このお題にする'}).click()
    await Promise.all(pages.map(async p => {
      await p.locator('#current').filter({hasText:'放課後の大波乱'}).waitFor()
      assert.equal(await p.locator('#panelCount').inputValue(), '3')
    }))
    await host.locator('#start').click()
    const short = await Promise.all(pages.map(async (p,i) => {
      await p.locator('#work[data-round="1"]').waitFor()
      assert.equal(await p.locator('#role').innerText(), '序破急'[(i+2)%3])
      assert.equal(await p.locator('#topic').innerText(), '放課後の大波乱')
      assert.ok(await p.locator('#paper').evaluate(c =>
        c.getContext('2d').getImageData(0,0,800,600).data.every(v => v === 255)))
      return draw(p, i, 1)
    }))
    await Promise.all(pages.map(p => p.locator('#submit').click()))
    short.push(short.shift())
    await watchShow(pages, short, audio, 1)
    await Promise.all(pages.map(p => save(p, short)))
    await guest.locator('#continue').click()
    await guest.locator('#lobby').waitFor()
    assert.ok(await returning.locator('#show').isVisible())
  }
  host.once('dialog', dialog => dialog.accept())
  await host.locator('#end').click()
  await Promise.all(pages.map(p => p.locator('#ended').waitFor()))
  console.log(count + 'コマの' + n + '人分の作画・公開画像と保存PNGを照合', saved[0])
}

const scenarios = timeoutTest ? [[3,6]] : [[4,4], [3,6], [3,3], [2,4], [2,6]]
for (const [n, count] of scenarios) {
  const title = timeoutTest ? '独立Chromium 3台で手動・時間切れ自動提出・下書き復元と回収・上映・PNG保存' :
    '独立Chromium ' + n + '台で招待・主催者のお題変更・復帰・作画・提出・上映・PNG保存・継続・解散 ' + count + 'コマ'
  test(title, async t => {
    const port = Number(process.env.MANGAKA_TEST_PORT)
    assert.ok(Number.isInteger(port) && port > 0 && port <= 65535, 'MANGAKA_TEST_PORT が必要です')
    const origin = 'http://127.0.0.1:' + port
    const errors = []
    const pages = []
    async function newPage(browser, i) {
      const width = [1280, 320, 390, 768][i]
      const context = await browser.newContext({viewport:{width,height:920}, hasTouch:i > 0})
      await context.route('**/*', route => new URL(route.request().url()).origin === origin
        ? route.continue() : route.abort())
      const page = await context.newPage()
      page.setDefaultTimeout(timeoutTest ? 25000 : 15000)
      page.on('pageerror', () => errors.push(i))
      return page
    }
    for (let i = 0; i < n; i++) {
      const browser = await chromium.launch({executablePath:process.env.MANGAKA_CHROMIUM || undefined})
      t.after(() => browser.close())
      pages.push(await newPage(browser, i))
    }
    await play(pages, origin, count, newPage)
    assert.deepEqual(errors, [])
  })
}

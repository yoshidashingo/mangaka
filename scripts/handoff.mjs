import assert from 'node:assert/strict'
import { fork, spawn } from 'node:child_process'
import { once } from 'node:events'
import { join } from 'node:path'

import { root, withStage } from './stage.mjs'

// The pinned Wrangler reports the port it actually bound via IPC.
// Test only that child, even when the usual development port is busy.
async function serve(cwd, env, check) {
  const child = fork(join(root, 'node_modules/wrangler/bin/wrangler.js'), [
    'dev', '--local', '--ip', '127.0.0.1', '--port', '0', '--inspector-port', '0',
    '--persist-to', join(cwd, 'state'), '--log-level', 'warn'
  ], { cwd, env })
  const exited = once(child, 'exit')
  try {
    const ready = once(child, 'message', { signal: AbortSignal.timeout(30000) })
    const [message] = await Promise.race([ready, exited])
    const { event, ip, port } = JSON.parse(message ?? '{}')
    assert.equal(event, 'DEV_SERVER_READY')
    assert.equal(ip, '127.0.0.1')
    assert.ok(Number.isInteger(port) && port > 0 && port <= 65535)
    return await check(`http://127.0.0.1:${port}`, port)
  } finally {
    child.kill('SIGTERM')
    await exited
  }
}

import {chromium} from 'playwright-core'
import {writeFile,readFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
await withStage(async (cwd,env)=>{
  const file=join(cwd,'src/worker.js')
  const source=await readFile(file,'utf8')
  await writeFile(file,source.replace('const roundMs = 90_000','const roundMs = 24_000'))
  await serve(cwd,env,async origin=>{
    const browser=await chromium.launch()
    const errors=[]
    async function open(url,ctx){
      const p=await (ctx || await browser.newContext({viewport:{width:375,height:900}})).newPage()
      p.setDefaultTimeout(16000)
      p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
      await p.goto(url)
      return p
    }
    try {
      const host=await open(origin)
      await host.fill('#name','A')
      await host.click('#go')
      await host.waitForSelector('#lobby')
      const number=(await host.innerText('#roomNo')).replace(/\D/g,'')
      assert.equal(number.length,8)
      const guest=await open(origin)
      await guest.fill('#name','同名')
      await guest.fill('#number',number)
      await guest.click('#go')
      await guest.waitForSelector('#lobby')
      const guestCtx=guest.context()
      await guest.close()
      const back=await open(origin,guestCtx)
      await back.locator('#returns button').first().click()
      await back.waitForSelector('#lobby')
      assert.equal(await back.innerText('.me b'),'同名')
      await host.locator('#membership summary').click()
      await host.fill('#rename','ペンネーム')
      await host.uncheck('#creditName')
      await host.click('#profile')
      await host.locator('.me b').filter({hasText:'ペンネーム'}).waitFor()
      await host.click('#transfer')
      await host.waitForSelector('#qr')
      const url=await host.inputValue('#moveURL')
      const qr=await host.locator('#qr').evaluate(c=>c.toDataURL())
      await writeFile(join(cwd,'code.png'),Buffer.from(qr.split(',')[1],'base64'))
      const decoded=execFileSync('/usr/bin/swift',['-e',`import CoreImage
let img=CIImage(contentsOf:URL(fileURLWithPath: CommandLine.arguments[1]))!
let reader=CIDetector(ofType:CIDetectorTypeQRCode,context:nil,options:nil)!
print((reader.features(in:img).first as? CIQRCodeFeature)?.messageString ?? "")`,join(cwd,'code.png')],{encoding:'utf8'}).trim()
      assert.ok(url===decoded,'QR decode')
      const dest=await open(url)
      await dest.click('#claim')
      await dest.waitForSelector('#lobby')
      await host.waitForSelector('#ended')
      assert.equal(await dest.innerText('.me b'),'ペンネーム')
      console.log('OK: number join / closed-tab recovery / QR decode (CoreImage) / host transfer / revoked source')
      await dest.selectOption('#duration','90')
      await dest.click('#choose')
      await dest.fill('#keyword','月面書店')
      await dest.click('#free button')
      await dest.click('#decide')
      await dest.click('#openVote')
      await dest.waitForSelector('#voteTime')
      await back.waitForSelector('#voteTime')
      await dest.locator('#cards button').nth(6).click()
      await back.locator('#cards button').nth(1).click()
      for(const p of [dest,back]){
        await p.waitForSelector('#result')
        assert.match(await p.innerText('#outcome'),/抽選/)
        assert.equal(await p.innerText('#winner'),await dest.innerText('#winner'))
        await p.click('#ready')
      }
      await back.locator('#result').screenshot({path:'../result-current.png'})
      await dest.click('#start')
      await back.waitForSelector('#reading')
      await back.locator('#reading').screenshot({path:'../reading-current.png'})
      await back.waitForSelector('#work')
      const deadline=await back.evaluate(()=>state.deadline)
      await back.click('button[data-tab=bubble]')
      await back.click('[data-part=normal]')
      await back.fill('#dialogue','テスト')
      await back.click('[data-op=apply]')
      await back.click('button[data-tab=effect]')
      await back.click('[data-effect=focus]')
      await back.locator('[data-group=effect]').screenshot({path:'../tools-current.png'})
      await back.click('button[data-tab=draw]')
      await back.locator('.ink-tools').screenshot({path:'../pens-current.png'})
      await back.locator('.ink-page').screenshot({path:'../center-current.png'})
      await back.locator('#draftStatus').filter({hasText:'下書き保存済み'}).waitFor()
      await back.waitForFunction(()=>state.deadline-serverNow()<=20400)
      console.log('draft metadata',await back.evaluate(()=>[readLocal(draftKey())?.seq,state.draftSeq,readLocal(draftKey())?.data?.effect?.mode,Math.round((state.deadline-serverNow())/1000)]))
      await back.reload()
      await back.waitForSelector('#work')
      await back.waitForSelector('.ink-center')
      assert.equal(await back.evaluate(()=>state.deadline),deadline)
      await back.click('button[data-tab=effect]')
      await back.click('[data-op=center]')
      await back.click('[data-mode=select]')
      const paper=await back.locator('#paper').boundingBox()
      await back.click('#paper',{position:{x:paper.width*540/800,y:paper.height*155/600}})
      await back.waitForSelector('.ink-selection')
      await back.click('[data-op=edit]')
      assert.equal(await back.inputValue('#dialogue'),'テスト')
      await back.click('[data-op=cancel]')
      const bounds=await back.locator('.ink-selection').boundingBox()
      await back.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2)
      await back.mouse.down()
      await back.mouse.move(bounds.x+bounds.width/2+30,bounds.y+bounds.height/2+20,{steps:4})
      await back.mouse.up()
      assert.ok((await back.locator('.ink-selection').boundingBox()).x>bounds.x+20)
      await back.click('#submit')
      await back.waitForSelector('#finish[data-sent=true]')
      assert.ok(await back.evaluate(()=>!Object.keys(localStorage).some(k=>k.startsWith('mk-draft:'))))
      console.log('OK: tie / both results / ready / reading / editable text, movement, focus and unchanged deadline / draft cleanup')
      assert.deepEqual(errors,[])
    } finally { await browser.close() }
  })
})
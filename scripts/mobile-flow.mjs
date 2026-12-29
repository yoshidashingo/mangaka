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
await withStage((cwd,env)=>serve(cwd,env,async origin=>{
 const browser=await chromium.launch()
 try {
 const pages=[]
 for(const width of [320,375,390,768]){
 const page=await browser.newPage({hasTouch:true,isMobile:true,viewport:{width,height:820}})
 pages.push(page)
 page.setDefaultTimeout(15000)
 await page.goto(pages.length===1?origin:await pages[0].inputValue('#invite'))
 await page.fill('#name','作家'+width)
 await page.tap('#go')
 await page.waitForSelector('#lobby')
 assert.equal(await page.inputValue('#duration'),'120')
 }
 const host=pages[0]
 await host.tap('#openVote')
 await Promise.all(pages.map(async p=>{await p.waitForSelector('#voteTime');await p.locator('#cards button').nth(4).tap()}))
 for(const page of pages){
 await page.waitForSelector('#art[data-status=ready]')
 assert.match(await page.innerText('#outcome'),/4票/)
 assert.ok(await page.isDisabled('#start'))
 await page.tap('#ready')
 }
 await host.waitForSelector('#start:enabled')
 await host.tap('#start')
 const reading=await Promise.all(pages.map(async p=>{
 await p.waitForSelector('#reading')
 assert.ok(await p.isHidden('#work'))
 return p.evaluate(()=>[state.readUntil,state.prompt,document.getElementById('readTopic').innerText])}))
 assert.equal(new Set(reading.map(r=>r[0])).size,1)
 assert.equal(new Set(reading.map(r=>r[1])).size,4)
 assert.equal(new Set(reading.map(r=>r[2])).size,1)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)assert.ok(!(await pages[i].innerText('body')).includes(reading[j][1]))
 await Promise.all(pages.map(async p=>{
 await p.waitForSelector('#work')
 const end=await p.evaluate(()=>state.deadline)
 assert.equal(end-reading[0][0],120000)
 await p.tap('button[data-tab=bubble]')
 await p.tap('[data-part=shout]')
 await p.fill('#dialogue','出発！')
 await p.tap('[data-op=apply]')
 await p.tap('button[data-tab=effect]')
 await p.tap('[data-effect=focus]')
 await p.waitForSelector('.ink-center')
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }))
 console.log('OK 4 touch contexts: join, unanimous vote, all ready, shared reading, private prompts, full 120s, shout bubble, focus handle')
 }finally{await browser.close()}
}))

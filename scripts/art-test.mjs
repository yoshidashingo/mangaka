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
 try{
 const pages=await Promise.all([1280,320,390,768].map(width=>browser.newPage({viewport:{width,height:850}})))
 const images=new Set()
 for(let n=0;n<8;n++){
 const call=async(path,body,token)=>{
 const res=await fetch(origin+'/api/rooms'+path,{method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,headers:token?{Authorization:'Bearer '+token}:{}})
 assert.equal(res.status,200,path);return res.json()}
 const h=await call('',{name:'主催'})
 const room='/'+h.room,tokens=[h.token]
 for(let i=1;i<4;i++)tokens.push((await call(room+'/join',{name:'参加'+i,invite:h.invite})).token)
 if(n>=6)await call(room+'/theme',{keyword:'月面書店'},h.token)
 await call(room+'/ballot',{},h.token)
 const ballot=(await call(room,null,h.token)).ballot.id
 for(let i=0;i<4;i++)await call(room+'/vote',{ballot,id:n===7?(i<2?2:6):n},tokens[i])
 const view=await call(room,null,h.token)
 const pngs=await Promise.all(pages.map(async(p,i)=>{
 p.setDefaultTimeout(7000)
 await p.addInitScript(({room,token})=>sessionStorage.setItem('manga:'+room,JSON.stringify({token})),{room:h.room,token:tokens[i]})
 const url=origin+'/?room='+h.room
 await p.goto(url)
 await p.waitForSelector('#art[data-status=ready]')
 assert.equal(await p.innerText('#winner'),view.theme.title)
 assert.equal(await p.innerText('#description'),view.theme.sub)
 assert.equal(await p.innerText('#outcome'),n===7?'お題決定！ 2票（同票のため抽選）':'お題決定！ 4票')
 for(const id of ['winner','description','outcome','art'])assert.ok(await p.isVisible('#'+id))
 const data=await p.evaluate(()=>{
 const c=document.querySelector('#art'),b=c.getBoundingClientRect()
 return [c.toDataURL(),b.left,b.right,innerWidth,b.width]})
 assert.ok(data[0].length>8000 && data[1]>=0 && data[2]<=data[3] && data[4]>100,JSON.stringify(data.slice(1)))
 if(n>=6 || i===1)await p.locator('#result').screenshot({path:'../art-'+n+'-'+i+'.png'})
 return data[0]
 }))
 assert.equal(new Set(pngs).size,1)
 if(n<6)images.add(pngs[0])
 if(n===6)assert.ok([...images][0]===pngs[0])
 console.log(n,view.theme.title,'4 seats OK')
 if(n===7){
 const p=await browser.newPage()
 p.setDefaultTimeout(7000)
 await p.addInitScript(({room,token})=>sessionStorage.setItem('manga:'+room,JSON.stringify({token})),{room:h.room,token:h.token})
 let unlock
 const hold=new Promise(r=>unlock=r)
 await p.route('**/themeimage.webp',async r=>{await hold;await r.abort()})
 await p.goto(origin+'/?room='+h.room,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#art[data-status=loading]',{state:'attached'})
 assert.match(await p.innerText('#artState'),/読み込んで/)
 unlock()
 await p.waitForSelector('#artRetry')
 assert.match(await p.innerText('#artState'),/読み込めません/)
 await p.unroute('**/themeimage.webp')
 await p.click('#artRetry')
 await p.waitForSelector('#art[data-status=ready]')
 assert.ok(await p.locator('#art').evaluate(c=>c.toDataURL())===pngs[0])
 console.log('loading, failed, retry OK')
 }
 }
 assert.equal(images.size,6)
 }finally{await browser.close()}
}))

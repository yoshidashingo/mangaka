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

import {readFile,writeFile} from 'node:fs/promises'
await withStage(async (cwd,env)=>{
 const path=join(cwd,'src/worker.js')
 await writeFile(path,(await readFile(path,'utf8')).replace("const reportEmail = ''","const reportEmail = 'test@example.invalid'").replace('listingEnabled = false','listingEnabled = true'))
 await serve(cwd,env,async origin=>{
 const call=async(path,body,token,status=200)=>{
 const r=await fetch(origin+'/api/'+path,{method:body?'POST':'GET',body:body&&JSON.stringify(body),headers:token?{Authorization:'Bearer '+token}:{}})
 assert.equal(r.status,status,path)
 if(r.ok)return r.json()}
 const list=async()=>(await call('open')).rooms
 await call('rooms',{name:'private'})
 assert.deepEqual(await list(),[])
 const host=await call('rooms',{name:'host',public:true,device:'host'})
 const path='rooms/'+host.room
 const [row]=await list()
 assert.deepEqual(Object.keys(row).sort(),['count','elapsed','number'])
 const joinSeat=(name,status)=>call('number',{name,device:name,number:row.number},undefined,status)
 const a=await joinSeat('A')
 const b=await joinSeat('B')
 await joinSeat('C')
 assert.deepEqual(await list(),[])
 const view=()=>call(path,undefined,host.token)
 const release=async index=>call(path+'/release',{game:1,id:(await view()).release[index]},host.token)
 await release(1)
 await joinSeat('A',403)
 assert.equal((await list())[0].count,3)
 await release(2)
 for(const token of [host.token,b.token])await call(path+'/ready',{ready:true,game:1},token)
 await call(path+'/start',{game:1},host.token)
 assert.deepEqual(await list(),[])
 await joinSeat('D',409)
 console.log('OK private, listed fields, full, kick, banned rejoin, started')
 })
})

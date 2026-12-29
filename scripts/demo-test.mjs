import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
try {
 const page=await browser.newPage()
 const errors=[]
 await page.route(/^https?:/,r=>r.abort())
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto(new URL('../demo/practice.html',import.meta.url).href)
 let prompt=''
 page.on('dialog',async d=>{prompt=d.message();await d.dismiss()})
 await page.evaluate(()=>{
 state.playStyle='cpu';state.currentTheme={id:'custom',title:'月面書店'};state.totalPanels=3;startGameSession()
 })
 assert.match(prompt,/見本/)
 assert.equal(await page.evaluate(()=>state.currentTheme.id),'custom')
 const result=await page.evaluate(async()=>{
 launchInstantFullDemo()
 const cpu=state.panelsData.map(p=>p.authorName)
 const unique=new Set(state.panelsData.map(p=>p.imageDataUrl)).size
 const printed=[]
 const orig=CanvasRenderingContext2D.prototype.fillText
 CanvasRenderingContext2D.prototype.fillText=function(s,...args){printed.push(s);return orig.call(this,s,...args)}
 const url=await buildCompositeMangaDataUrl()
 state.players[0]='自分'
 initPanelsArray()
 document.querySelector('#auto-comments').checked=false
 return [cpu,unique,url.startsWith('data:image/png'),printed.filter(s=>s.includes('CPU見本')).length,state.panelsData[0].authorName,sampleCredit(state.panelsData[0])]
 })
 assert.deepEqual(result,[Array(4).fill('CPU見本'),4,true,5,'作者 自分','代筆見本'])
 assert.deepEqual(errors,[])
 console.log('OK unsupported prompt declined, 4 unique samples, CPU credits on PNG, human/substitute labels')
} finally {await browser.close()}

// Re-encode local, supplied sprite sheets for the static asset bundle, preserving aspect and alpha.
import {chromium} from 'playwright-core'
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
const dir = process.argv[2]
if (!dir) throw Error('Specify the image directory from main')
const browser = await chromium.launch({executablePath:process.env.MANGAKA_CHROMIUM || undefined})
try {
  const page = await browser.newPage()
  for (const [name,width] of Object.entries({background:1600,logo:900,icon:480,themeimage:960,canvas:1400,badge:640})) {
    const png = await readFile(resolve(dir, name+'.png'))
    const encoded = await page.evaluate(async ({url,width}) => {
      const img = new Image()
      img.src=url
      await img.decode()
      const sheet=document.createElement('canvas')
      sheet.width=width
      sheet.height=Math.round(width*img.height/img.width)
      const ctx=sheet.getContext('2d')
      ctx.imageSmoothingQuality='high'
      ctx.drawImage(img,0,0,width,sheet.height)
      return sheet.toDataURL('image/webp',0.89)
    }, {url:'data:image/png;base64,'+png.toString('base64'),width})
    if (!encoded.startsWith('data:image/webp;base64,')) throw Error('WebP required')
    const data=Buffer.from(encoded.split(',')[1],'base64')
    console.log(name,createHash('sha256').update(png).digest('hex').slice(0,10), data.length)
    await writeFile(new URL('../public/'+name+'.webp',import.meta.url), data)
  }
} finally {await browser.close()}

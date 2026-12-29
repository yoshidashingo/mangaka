// The page has no build step, so a renamed id would only fail in a real browser.
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = name => readFileSync(new URL('../public/' + name, import.meta.url), 'utf8')
const all = (source, pattern) => [...source.matchAll(pattern)].map(match => match[1])

const html = read('index.html')
const ids = all(html, /\sid="([^"]+)"/g)
const scripts = readdirSync(new URL('../public/', import.meta.url)).filter(name => name.endsWith('.js'))
  .map(name => [name, read(name)])
const created = scripts.flatMap(([, source]) => [
  ...all(source, /\sid="([^"$]+)"/g), ...all(source, /\.id = '([^']+)'/g), ...all(source, /\bbutton\('([^']+)'/g)
])

test('スクリプトが参照するidは、画面にあるかスクリプトが作る', () => {
  const known = new Set([...ids, ...created])
  let checked = 0
  for (const [name, source] of scripts) {
    const used = [
      ...all(source, /(?:\$|getElementById|\btext)\('([^']+)'/g),
      ...all(source, /for \(const id of \[([^\]]+)\]/g).flatMap(list => all(list, /'([^']+)'/g)),
      ...all(source, /querySelector(?:All)?\('([^']+)'/g).flatMap(selector => all(selector, /#([\w-]+)/g))
    ]
    checked += used.length
    for (const id of used) assert.ok(known.has(id), name + ' が使う #' + id + ' がありません')
  }
  assert.ok(checked > 100)
})

test('idは重複せず、ラベル・説明・図形の参照先がある', () => {
  assert.equal(new Set(ids).size, ids.length)
  for (const id of all(html, /\s(?:for|aria-describedby|aria-labelledby)="([^"]+)"/g))
    assert.ok(ids.includes(id), '#' + id + ' がありません')
})

test('CSPで動かない書き方をしない', () => {
  assert.doesNotMatch(html, /\sstyle="|\son\w+="|<style|<script(?![^>]*\ssrc=)/)
  for (const [name, source] of scripts) if (name !== 'qr.js') assert.doesNotMatch(source, /<[^>`]*\sstyle=/, name)
  // img-src allows only 'self' and blob:, including backgrounds.
  for (const name of ['style.css', 'studio.css', 'screening.css']) assert.doesNotMatch(read(name), /url\(["']?data:/)
})

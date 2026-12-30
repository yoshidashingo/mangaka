import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { codekbProblem } from '../scripts/codekb-gate.mjs'

const root = resolve(import.meta.dirname, '..')

// .git のない写し(Factory の検証など)では履歴を確かめられないため、飛ばす。
test('版を上げたら CodeKB も作り直している', { skip: !existsSync(join(root, '.git')) }, () => {
  assert.equal(codekbProblem(root), null)
})

test('CodeKB の確認は、作り直しの漏れと手書きの修正を止める', t => {
  const repo = mkdtempSync(join(tmpdir(), 'mangaka-codekb-'))
  t.after(() => rmSync(repo, { recursive: true, force: true }))
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com',
    '-c', 'commit.gpgsign=false', ...args], { cwd: repo, encoding: 'utf8', stdio: 'pipe' }).trim()
  const write = (path, text) => writeFileSync(join(repo, path), text)
  const release = version => {
    write('package.json', JSON.stringify({ version }))
    git('add', '-A')
    git('commit', '-qm', version)
    return git('rev-parse', 'HEAD')
  }
  const names = Array.from({ length: 8 }, (_, i) => `doc${i}.md`)
  const save = (revision, text) => {
    const documents = Object.fromEntries(names.map(name => {
      write(`codekb/docs/${name}`, text)
      return [name, createHash('sha256').update(text).digest('hex')]
    }))
    write('codekb/docs/reverse-engineering-timestamp.md',
      '```json\n' + JSON.stringify({ revision, documents }, null, 2) + '\n```\n')
  }

  git('init', '-q')
  mkdirSync(join(repo, 'codekb/docs'), { recursive: true })
  const first = release('0.0.5')
  save(first, 'a\n')
  assert.equal(codekbProblem(repo), null)

  const second = release('0.0.6')
  assert.match(codekbProblem(repo), /0\.0\.5 の時点のまま/)
  save(second, 'b\n')
  assert.equal(codekbProblem(repo), null)

  write('codekb/docs/doc0.md', '日付だけ直した\n')
  assert.match(codekbProblem(repo), /保存した内容と違います/)
})

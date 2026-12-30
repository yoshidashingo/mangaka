// 版を上げたのに CodeKB を作り直していない状態を止める。モデルは呼ばない。
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// この仕組みを入れた時点で配信を進めていた版。次の版からは対象。
const EXEMPT = '0.0.4'
const DOCS = 'codekb/docs'
const RECORD = 'reverse-engineering-timestamp.md'
const HOW = '手順は docs/deployment.md の「版を上げるときの CodeKB」を見てください。'

export function codekbProblem(root) {
  const read = path => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n')
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: 'pipe' })
  const version = JSON.parse(read('package.json')).version
  if (version === EXEMPT) return null
  try {
    const record = JSON.parse(read(`${DOCS}/${RECORD}`).match(/^```json\n([\s\S]*?)\n```$/m)[1])
    if (!/^[0-9a-f]{40}$/.test(record.revision)) return `CodeKB の対象コミットが読めません。${HOW}`
    const documents = Object.entries(record.documents)
    if (documents.length !== 8) return `CodeKB の文書の記録が8件ではありません。${HOW}`
    for (const [name, sha256] of documents) {
      if (createHash('sha256').update(read(`${DOCS}/${name}`)).digest('hex') !== sha256) {
        return `CodeKB の ${name} が保存した内容と違います(手で直した文書は使えません)。${HOW}`
      }
    }
    git('merge-base', '--is-ancestor', record.revision, 'HEAD')
    const documented = JSON.parse(git('show', `${record.revision}:package.json`)).version
    if (documented !== version) {
      return `版は ${version} ですが、CodeKB は ${documented} の時点のままです。${HOW}`
    }
  } catch (error) {
    return `CodeKB を確認できません(${error.message.split('\n')[0]})。浅い clone なら全履歴を取得してください。${HOW}`
  }
  return null
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const problem = codekbProblem(resolve(import.meta.dirname, '..'))
  if (problem) console.error(problem)
  process.exitCode = problem ? 1 : 0
}

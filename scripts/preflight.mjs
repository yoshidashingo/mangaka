import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { codekbProblem } from './codekb-gate.mjs'
import { root, withStage } from './stage.mjs'

if (process.argv.length !== 2) throw Error('preflight does not accept arguments')
const problem = codekbProblem(root)
if (problem) throw Error(problem)

await withStage((stage, env) => {
  const result = spawnSync(process.execPath, [
    join(root, 'node_modules/wrangler/bin/wrangler.js'), 'deploy', '--dry-run', '--config', 'wrangler.jsonc'
  ], { cwd: stage, stdio: 'inherit', env })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
})

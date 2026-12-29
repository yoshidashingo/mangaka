// Deploys the checked-out commit to the public trial URL.
// Usage: CLOUDFLARE_ACCOUNT_ID=... npm run release
import { spawnSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildInfo, root, withStage } from './stage.mjs'

if (process.argv.length !== 2) throw Error('release does not accept arguments')
if (!process.env.CLOUDFLARE_ACCOUNT_ID) throw Error('Set CLOUDFLARE_ACCOUNT_ID to the account that owns the Worker.')
const build = buildInfo()
if (build.dirty) throw Error('public/ or src/ has uncommitted changes. Commit them first.')

await withStage(stage => {
  // The trial is served from workers.dev, which the checked-in config turns off.
  const file = join(stage, 'wrangler.jsonc')
  const config = JSON.parse(readFileSync(file, 'utf8'))
  writeFileSync(file, JSON.stringify({ ...config, workers_dev: true, preview_urls: false }))
  console.log(`Deploying build ${build.label}`)
  // Either of these would make Wrangler deploy under another Worker name.
  const env = { ...process.env, WRANGLER_SEND_METRICS: 'false' }
  delete env.CLOUDFLARE_ENV
  delete env.WRANGLER_CI_OVERRIDE_NAME
  const result = spawnSync(process.execPath, [
    join(root, 'node_modules/wrangler/bin/wrangler.js'), 'deploy', '--config', 'wrangler.jsonc'
  ], { cwd: stage, stdio: 'inherit', env })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
})

import { lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { isDeepStrictEqual } from 'node:util'

export const root = resolve(import.meta.dirname, '..')
const assets = ['_headers', 'app.js', 'background.webp', 'badge.webp', 'canvas.webp', 'icon.webp', 'index.html', 'ink.js', 'logo.webp', 'parts.js', 'qr.js', 'screening.css', 'screening.js', 'studio.css', 'studio.js', 'style.css', 'themeimage.webp']
for (const dir of ['src', 'public']) {
  if (!lstatSync(join(root, dir)).isDirectory()) throw Error(`Expected a directory, not a link: ${dir}`)
}
if (!isDeepStrictEqual(readdirSync(join(root, 'public')).sort(), assets)) {
  throw Error(`Expected exactly these files in public/: ${assets.join(', ')}`)
}

function read(path) {
  const file = join(root, path)
  if (!lstatSync(file).isFile()) throw Error(`Expected a regular file: ${path}`)
  return readFileSync(file)
}

// Restrict this local check to the reviewed configuration, including nested keys.
const config = JSON.parse(read('wrangler.jsonc').toString('utf8'))
if (!isDeepStrictEqual(config, {
  name: 'mangaka',
  main: 'src/worker.js',
  workers_dev: false,
  preview_urls: false,
  compatibility_date: '2026-09-01',
  version_metadata: { binding: 'VERSION' },
  assets: { directory: 'public' },
  durable_objects: { bindings: [{ name: 'ROOM', class_name: 'Room' }] },
  migrations: [{ tag: 'v1', new_sqlite_classes: ['Room'] }]
})) throw Error('Unexpected Wrangler configuration. Review changes before updating preflight.')

export async function withStage(run) {
  const stage = mkdtempSync(join(tmpdir(), 'mangaka-preflight-'))
  try {
    for (const dir of ['public', 'src']) mkdirSync(join(stage, dir))
    writeFileSync(join(stage, 'wrangler.jsonc'), JSON.stringify(config))
    for (const file of [config.main, 'src/panel-plan.mjs', ...assets.map(name => 'public/' + name)]) {
      writeFileSync(join(stage, file), read(file))
    }

    // No inherited account, auth token, user config, or deployment arguments.
    const env = {
      PATH: process.env.PATH, SystemRoot: process.env.SystemRoot,
      HOME: stage, USERPROFILE: stage, APPDATA: stage, XDG_CONFIG_HOME: stage,
      CI: 'true', WRANGLER_SEND_METRICS: 'false'
    }
    await run(stage, env)
  } finally {
    rmSync(stage, { recursive: true, force: true })
  }
}

import assert from 'node:assert/strict'
import { fork, spawn } from 'node:child_process'
import { once } from 'node:events'
import { join } from 'node:path'
import { readFile, writeFile } from 'node:fs/promises'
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

async function runTests(port, ...files) {
  const runner = spawn(process.execPath, [
    '--test', '--test-timeout=300000', ...files
  ], {
    cwd: root, stdio: 'inherit',
    env: { ...process.env, MANGAKA_TEST_PORT: String(port) }
  })
  assert.equal((await once(runner, 'exit'))[0], 0)
}

await withStage(async (cwd, env) => {
  // Shorten only the disposable stage. The mixed-submission run keeps
  // full-length screenings, the regular suite keeps full drawing deadlines.
  const timeoutTest = process.env.MANGAKA_TIMEOUT_TEST === '1'
  const worker = join(cwd, 'src/worker.js')
  const source = await readFile(worker, 'utf8')
  const duration = timeoutTest ? /^const drawingTime = state => state.seconds === 120 \? 120_000 : roundMs$/gm : /^const panelMs = 3600$/gm
  assert.equal(source.match(duration)?.length, 1, '想定した時間の定義がありません')
  await writeFile(worker, source.replace(duration, timeoutTest ? 'const drawingTime = () => 9_000' : 'const panelMs = 1800'))
  if (timeoutTest) return serve(cwd, env, (_, port) => runTests(port, 'test/lobby.test.mjs'))
  const host = await serve(cwd, env, async (url, port) => {
    await runTests(port, 'test/room.test.mjs', 'test/lobby.test.mjs')
    const res = await fetch(url + '/api/rooms', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '再起動テスト' })
    })
    assert.equal(res.status, 200)
    return res.json()
  })
  await serve(cwd, env, async url => {
    const res = await fetch(url + '/api/rooms/' + host.room, {
      headers: { Authorization: 'Bearer ' + host.token }
    })
    assert.equal(res.status, 200)
    assert.deepEqual((await res.json()).players, ['再起動テスト'])
    console.log('OK: restored room from local SQLite after restart')
  })
})

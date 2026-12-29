import { crc32, deflateSync } from 'node:zlib';
import test from 'node:test';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';

const port = Number(process.env.MANGAKA_TEST_PORT ?? 8787);
assert.ok(Number.isInteger(port) && port > 0 && port <= 65535);
const base = `http://127.0.0.1:${port}`, names = ['主催者', 'ゲストA', 'ゲストB'];
const path = r => `/api/rooms/${encodeURIComponent(r)}`;
async function req(p, method = 'GET', token, body) {
  const headers = { accept: 'application/json' };
  if (token) headers.authorization = `Bearer ${token}`;
  if (body !== undefined) headers['content-type'] = 'application/json';
  const r = await fetch(base + p, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  assert.match(r.headers.get('content-type') ?? '', /application\/json/i);
  return { status: r.status, ok: r.ok, data: await r.json() };
}
async function ok(p, m, t, b) {
  const x = await req(p, m, t, b);
  assert.ok(x.ok);
  return x.data;
}
async function no(p, m, t, b) {
  const x = await req(p, m, t, b);
  assert.ok(x.status >= 400 && x.status < 500);
}
async function make() {
  const x = await ok('/api/rooms', 'POST', null, { name: names[0] });
  for (const k of ['room', 'token', 'invite']) assert.equal(typeof x[k], 'string');
  for (const k of ['room', 'token', 'invite']) assert.ok(x[k].length >= 24);
  return x;
}
async function join(r, invite, name) {
  const x = await ok(`${path(r)}/join`, 'POST', null, { name, invite });
  assert.equal(typeof x.token, 'string');
  assert.ok(x.token.length >= 24);
  return x.token;
}
function theme(x) {
  assert.deepEqual(Object.keys(x).sort(), ['art', 'sub', 'title']);
  for (const k of ['title', 'sub', 'art']) assert.equal(typeof x?.[k], 'string');
  assert.ok(x.title.trim() && x.sub.trim());
  assert.match(x.art, /\p{Extended_Pictographic}/u);
}
async function views(r, tokens, players, started = false) {
  const xs = await Promise.all(tokens.map(t => ok(path(r), 'GET', t)));
  xs.forEach((x, i) => {
    assert.ok(Number.isSafeInteger(x.version) && x.version >= 0);
    assert.deepEqual(x.players, players);
    assert.equal(x.seat, i);
    assert.ok([6,7].includes(x.themes.length));
    x.themes.forEach(theme); theme(x.theme);
    if (started) {
      assert.equal(x.phase, 'reading');
      assert.equal(x.deadline, null);
      assert.ok(Number.isSafeInteger(x.readUntil));
      assert.equal(typeof x.role, 'string'); assert.ok(x.role);
      assert.equal(typeof x.prompt, 'string'); assert.ok(x.prompt);
    } else {
      assert.equal(x.deadline, null);
      assert.ok(!Object.hasOwn(x, 'role') && !Object.hasOwn(x, 'prompt'));
    }
  });
  assert.equal(new Set(xs.map(x => x.version)).size, 1);
  assert.equal(new Set(xs.map(x => JSON.stringify(x.theme))).size, 1);
  return xs;
}

test('T01 招待、4席、復帰、認証と公開範囲', async () => {
  const h = await make(), a = await join(h.room, h.invite, names[1]), b = await join(h.room, h.invite, names[2]);
  assert.equal(new Set([h.token, h.invite, a, b]).size, 4);
  const tokens = [h.token, a, b], xs = await views(h.room, tokens, names);
  for (const x of xs) for (const secret of [h.token, h.invite, a, b]) assert.ok(!JSON.stringify(x).includes(secret));
  assert.deepEqual((await views(h.room, tokens, names)).map(x => x.seat), [0, 1, 2]);
  tokens.push(await join(h.room, h.invite, '4人目'));
  await no(`${path(h.room)}/join`, 'POST', null, { name: '5人目', invite: h.invite });
  await no(path(h.room));
  await views(h.room, tokens, [...names, '4人目']);
  for (const p of ['/', '/app.js', '/style.css']) {
    const r = await fetch(base + p, { redirect: 'manual' });
    assert.equal(r.status, 200);
    const body = await r.text();
    for (const secret of [h.token, h.invite, a, b]) assert.ok(!body.includes(secret));
  }
  for (const p of ['/reference/mangaka_ni_narou.html', '/reference/mangaka_ni_narou%20.html', '/docs/knowledge/README.md'])
    assert.equal((await fetch(base + p, { redirect: 'manual' })).status, 404);
});

test('T01 参加人数ごとに標準のコマ数に戻り、主催者だけが選択できる', async () => {
  const h = await make(), p = path(h.room);
  async function check(options, count = options[0] ?? null) {
    const view = await ok(p, 'GET', h.token);
    assert.deepEqual(view.panelOptions, options);
    assert.equal(view.panelCount, count);
    for (const key of ['ready', 'submitted', 'continuing']) assert.equal(view[key].length, view.players.length);
  }
  await check([]);
  await ok(p + '/ready', 'POST', h.token, {ready:true});
  await no(p + '/start', 'POST', h.token, {});
  await no(p + '/length', 'POST', h.token, {panelCount:4});
  const guest = await join(h.room, h.invite, 'A');
  await check([4,6]);
  await no(p + '/length', 'POST', guest, {panelCount:6});
  await no(p + '/length', 'POST', h.token, {panelCount:3});
  await ok(p + '/length', 'POST', h.token, {panelCount:6});
  await check([4,6], 6);
  await ok(p + '/length', 'POST', h.token, {panelCount:4});
  await join(h.room, h.invite, 'B');
  await check([6,3]);
  await ok(p + '/length', 'POST', h.token, {panelCount:3});
  await check([6,3], 3);
  await join(h.room, h.invite, 'C');
  await check([4]);
  await no(p + '/length', 'POST', h.token, {panelCount:6});
  await no(p + '/length', 'POST', h.token, {panelCount:3});
  assert.deepEqual((await ok(p, 'GET', guest)).ready, [false,false,false,false]);
});

test('T02 主催者のみお題変更、競合、全員準備後の開始、共通締切と本人の指示', async () => {
  const h = await make(), a = await join(h.room, h.invite, names[1]);
  await views(h.room, [h.token, a], names.slice(0, 2));
  await no(`${path(h.room)}/start`, 'POST', h.token, {});
  const b = await join(h.room, h.invite, names[2]), ts = [h.token, a, b];
  let xs = await views(h.room, ts, names);
  assert.deepEqual(xs[0].ready, [false,false,false]);
  const readyPath = path(h.room) + '/ready';
  await no(readyPath, 'POST', h.token, {ready:'true'});
  await no(readyPath, 'POST', null, {ready:true});
  await no(readyPath, 'POST', h.token, {ready:true, game:2});
  await ok(readyPath, 'POST', a, {ready:true, seat:0, game:1});
  assert.deepEqual((await ok(path(h.room), 'GET', b)).ready, [false,true,false]);
  await ok(readyPath, 'POST', b, {ready:true});
  await no(path(h.room) + '/start', 'POST', h.token, {});
  await ok(readyPath, 'POST', h.token, {ready:true});
  await ok(readyPath, 'POST', a, {ready:false});
  await no(path(h.room) + '/start', 'POST', h.token, {});
  await ok(readyPath, 'POST', a, {ready:true});
  await no(`${path(h.room)}/start`, 'POST', a, {});
  const cards = xs[0].themes, id = cards.findIndex(x => JSON.stringify(x) !== JSON.stringify(xs[0].theme));
  assert.ok(id >= 0);
  let v = xs[0].version;
  await ok(`${path(h.room)}/theme`, 'POST', h.token, { id });
  xs = await views(h.room, ts, names);
  assert.ok(xs[0].version > v); assert.deepEqual(xs[0].theme, cards[id]);

  const keyword = '文化祭';
  await no(`${path(h.room)}/theme`, 'POST', b, { keyword });
  await ok(`${path(h.room)}/theme`, 'POST', h.token, { keyword });
  xs = await views(h.room, ts, names);
  assert.ok(xs[0].theme.title.includes(keyword));
  assert.equal(xs[0].themes.length,7)
  assert.deepEqual(xs[0].themes[6],xs[0].theme)
  const picks = cards.map((_, i) => i).filter(i => JSON.stringify(cards[i]) !== JSON.stringify(xs[0].theme));
  const baseVersion = xs[0].version;
  const edits = await Promise.all([
    req(`${path(h.room)}/theme`, 'POST', h.token, { id: picks[0] }),
    req(`${path(h.room)}/theme`, 'POST', h.token, { id: picks[1] }),
  ]);
  assert.ok(edits.every(x => x.ok && Number.isSafeInteger(x.data.version)));
  const winner = edits[0].data.version > edits[1].data.version ? 0 : 1;
  assert.notEqual(edits[0].data.version, edits[1].data.version);
  xs = await views(h.room, ts, names);
  assert.ok(xs[0].version >= baseVersion + 2);
  assert.equal(xs[0].version, Math.max(...edits.map(x => x.data.version)));
  assert.deepEqual(xs[0].theme, cards[picks[winner]]);

  for (const x of xs) assert.deepEqual(x.ready, [true,true,true]);
  const themeAtStart = xs[0].theme, versionAtStart = xs[0].version;
  const started = Date.now();
  const starts = await Promise.all([
    req(`${path(h.room)}/start`, 'POST', h.token, {}),
    req(`${path(h.room)}/start`, 'POST', h.token, {}),
  ]);
  assert.equal(starts.filter(x => x.ok).length, 1);
  assert.equal(starts.filter(x => x.status >= 400 && x.status < 500).length, 1);
  const begun = await views(h.room, ts, names, true), readUntil = begun[0].readUntil;
  await no(readyPath, 'POST', a, {ready:false});
  assert.ok(begun[0].version > versionAtStart);
  assert.ok(readUntil >= started + 10_000 && readUntil <= Date.now() + 10_000);
  assert.deepEqual(begun[0].theme, themeAtStart);
  assert.ok(begun.every(x => x.readUntil === readUntil));
  assert.equal(new Set(begun.map(x => JSON.stringify(x.theme))).size, 1);
  const prompts = begun.map(x => x.prompt);
  assert.deepEqual(new Set(begun.map(x => x.role)), new Set(['1コマ目', '2コマ目', '3コマ目']));
  assert.equal(new Set(prompts).size, 3);
  for (const x of begun) for (const p of prompts) if (p !== x.prompt) assert.ok(!JSON.stringify(x).includes(p));
  await no(`${path(h.room)}/theme`, 'POST', b, { id: 0 });
  const final = await views(h.room, ts, names, true);
  assert.ok(final.every(x => x.version === begun[0].version && x.readUntil === readUntil && JSON.stringify(x.theme) === JSON.stringify(begun[0].theme)));
  for (const p of ['/', '/app.js', '/style.css']) {
    const html = await fetch(base + p).then(r => r.text());
    for (const secret of prompts) assert.ok(!html.includes(secret));
  }
});

test('T08-A ヘルスチェック、静的ヘッダーと配信範囲', async () => {
  const health = await fetch(base + '/api/health');
  assert.equal(health.status, 200);
  const { ok, release, version } = await health.json();
  assert.match(release, /^\d+\.\d+\.\d+$/);
  assert.equal(ok, true);
  assert.equal(typeof version.id, 'string');
  assert.ok(!Number.isNaN(Date.parse(version.timestamp)));
  assert.equal(health.headers.get('cache-control'), 'no-store');
  const home = await fetch(base + '/');
  assert.equal(home.headers.get('referrer-policy'), 'no-referrer');
  assert.match(home.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  for (const p of ['/_headers', '/wrangler.jsonc', '/src/worker.js', '/test/room.test.mjs', '/.env'])
    assert.equal((await fetch(base + p, { redirect: 'manual' })).status, 404, p);
});

// Construct a tiny valid single-colour PNG using only built-in Node modules.
function drawing(shade, width = 800) {
  const chunk = (type, data) => {
    const block = Buffer.alloc(12 + data.length);
    block.writeUInt32BE(data.length, 0);
    block.write(type, 4, 'ascii');
    data.copy(block, 8);
    block.writeUInt32BE(crc32(block.subarray(4, -4)), block.length - 4);
    return block;
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width);
  header.writeUInt32BE(600, 4);
  header[8] = 8;
  const scan = Buffer.alloc(600 * (width + 1), shade);
  for (let y = 0; y < 600; y++) scan[y * (width + 1)] = 0;
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header),
    chunk('IDAT', deflateSync(scan)), chunk('IEND', Buffer.alloc(0))
  ]);
}

// Check just inside each server-scheduled interval, without a reveal request.
function waitForSlot(view, index) {
  return wait(Math.max(0, view.showAt + view.panelMs * index + 50 - Date.now()));
}

const asUrl = bytes => 'data:image/png;base64,' + bytes.toString('base64');

for (const [playerCount, panelCount] of [[2,4], [2,6], [3,6], [3,3], [4,4]]) {
  test('T04・T06 ' + playerCount + '人' + panelCount + 'コマを順に公開し、同意後の次話と解散まで確認', async () => {
    const h = await make();
    const p = path(h.room);
    const tokens = [h.token];
    for (let i = 1; i < playerCount; i++) tokens.push(await join(h.room, h.invite, 'ゲスト' + i));
    const state = i => ok(p, 'GET', tokens[i]);
    const post = (act, i, data = {}) => ok(p + '/' + act, 'POST', tokens[i], data);
    const deny = (act, i, data = {}) => no(p + '/' + act, 'POST', tokens[i], data);
    const images = Array.from({length:panelCount}, (_, i) => drawing(i + 1));
    const prompts = [];
    await deny('theme', 1, {id:1});
    await deny('theme', 1, {keyword:'候補'});
    await deny('duration', 1, {seconds:120});
    await deny('duration', 0, {seconds:360});
    await post('duration', 0, {seconds:120});
    assert.equal((await state(1)).seconds, 120);
    await post('length', 0, {game:1, panelCount});
    for (let i = 0; i < playerCount; i++) await post('ready', i, {ready:true, game:1});
    await post('start', 0);
    const reading = await state(0);
    assert.equal(reading.phase, 'reading');
    await wait(Math.max(0, reading.readUntil - Date.now() + 25));

    await deny('length', 0, {game:1, panelCount});
    await no(p + '/join', 'POST', null, {name:'追加', invite:h.invite});
    await deny('end', 0);
    await deny('continue', 1);
    await deny('submit', 0, {round:1, png:asUrl(drawing(4, 799))});
    await deny('submit', 0, {round:1, png:asUrl(Buffer.alloc(1024 * 1024 + 1))});
    await deny('submit', 0, {round:1, png:'data:text/plain,hello'});
    for (let round = 1; round <= panelCount / playerCount; round++) {
      const views = await Promise.all(tokens.map((_, i) => state(i)));
      assert.ok(views.every(v => v.deadline > Date.now() + 110000));
      await deny("duration", 0, {seconds:90});
      const roles = tokens.map((_, i) => {
        const index = (round - 1) * playerCount + i;
        return panelCount === 6 ? (index + 1) + 'コマ目' : (panelCount === 4 ? '起承転結' : '序破急')[index];
      });
      assert.deepEqual(views.map(v => v.role), roles);
      for (const [seat, view] of views.entries()) {
        assert.equal(view.phase, 'draw');
        assert.equal(view.round, round);
        assert.deepEqual(view.panels, []);
        assert.ok(view.prompt && !view.prompts);
        for (const other of views) if (view !== other) assert.ok(!JSON.stringify(view).includes(other.prompt));
        prompts.push(view.prompt);
        const index = (round - 1) * playerCount + seat;
        await post('submit', seat, {round, png:asUrl(images[index])});
        await deny('submit', seat, {round, png:asUrl(images[(index + 1) % panelCount])});
        await no(p + '/panel/' + index, 'GET', tokens[seat]);
      }
    }
    const first = await state(1);
    assert.equal(first.phase, 'show');
    assert.equal(first.revealed, 0);
    assert.deepEqual(first.panels, []);
    assert.ok(Number.isSafeInteger(first.showAt) && first.showAt > Date.now());
    assert.ok([1800, 3600].includes(first.panelMs));
    assert.equal(first.showDone, false);
    assert.deepEqual(first.prompts, []);
    await deny('like', 0, {index:0});
    for (const seat of [0,1]) {
      const manual = await req(p + '/reveal', 'POST', tokens[seat], {index:0});
      assert.equal(manual.status, 409);
    }
    for (let index = 0; index < panelCount; index++) {
      await no(p + '/panel/' + index, 'GET', h.token);
      await waitForSlot(first, index);
      const v = await state(playerCount - 1);
      assert.equal(v.showAt, first.showAt);
      assert.equal(v.revealed, index + 1);
      assert.equal(v.panels.length, index + 1);
      assert.equal(v.showDone, false);
      assert.deepEqual(v.prompts, prompts.slice(0, index + 1));
      assert.deepEqual((await state(0)).prompts, v.prompts);
      await deny('like', 0, {index:index+1});
      await post('like', 1, {index});
      await post('like', 1, {index});
      assert.deepEqual((await state(0)).likes[index], {count:1,mine:false});
      assert.deepEqual((await state(1)).likes[index], {count:1,mine:true});
      if (index + 1 === panelCount) {
        await deny('continue', 0);
        await deny('end', 0);
      }
      const res = await fetch(base + p + '/panel/' + index + '?game=1', {headers:{authorization:'Bearer ' + tokens[1]}});
      assert.equal(res.headers.get('content-type'), 'image/png');
      assert.deepEqual(Buffer.from(await res.arrayBuffer()), images[index]);
    }
    await waitForSlot(first, panelCount);
    const finished = await state(0);
    assert.equal(finished.showDone, true);
    assert.deepEqual(finished.prompts, prompts);
    await deny('like', 0, {index:0,reaction:'unknown'});
    await post('like', 0, {index:0,reaction:'😆'});
    await post('like', 0, {index:0,reaction:'👏'});
    if (playerCount > 2) await post('like', 2, {index:0,reaction:'😆'});
    assert.deepEqual((await state(0)).reactions[0], {used:['👍','😆'],mine:'😆'});
    assert.deepEqual((await state(1)).reactions[0], {used:['👍','😆'],mine:'👍'});
    await deny('ready', 1, {ready:true, game:1});
    await deny('end', 1);
    await deny('theme', 0, {id:2});
    await post('continue', 0, {game:1});
    await post('theme', 0, {keyword:'宇宙の食堂'});
    const nextCount = first.panelOptions.find(n => n !== panelCount) ?? panelCount;
    await deny('length', 1, {panelCount:nextCount});
    await post('length', 0, {game:1, panelCount:nextCount});
    for (let i = 2; i < playerCount; i++) await post('continue', i);
    await deny('start', 0);
    const remaining = await state(1);
    assert.equal(remaining.game, 1);
    assert.deepEqual(remaining.continuing, tokens.map((_, i) => i !== 1));
    assert.equal(remaining.panelCount, panelCount);
    assert.equal(remaining.nextPanelCount, nextCount);
    assert.deepEqual(remaining.theme, first.theme);
    assert.ok(remaining.nextTheme.title.includes('宇宙の食堂'));
    assert.deepEqual(remaining.prompts, prompts);
    await post('continue', 1);
    await post('start', 0, {game:1});
    const next = await state(1);
    assert.equal(next.game, 2);
    assert.deepEqual(next.theme, remaining.nextTheme);
    assert.deepEqual(next.panels, []);
    assert.equal(next.revealed, 0);
    assert.equal(next.panelCount, nextCount);
    assert.deepEqual(next.continuing, tokens.map(() => false));
    await deny('submit', 0, {round:1, png:asUrl(images[0])});
    for (let index = 0; index < nextCount; index++) {
      const round = Math.floor(index / playerCount) + 1;
      await post('submit', (index+1) % playerCount, {round, game:2, png:asUrl(images[panelCount - 1 - index % panelCount])});
    }
    await deny('reveal', 0, {index:0, game:1});
    const replay = await state(1);
    assert.equal(replay.revealed, 0);
    assert.deepEqual(replay.likes, []);
    assert.deepEqual(replay.reactions, []);
    await deny('like', 0, {index:0,game:1});
    assert.equal(replay.showDone, false);
    assert.ok(replay.showAt > first.showAt);
    await waitForSlot(replay, nextCount);
    const replayDone = await state(0);
    assert.equal(replayDone.revealed, nextCount);
    assert.deepEqual(replayDone.reactions[0], {used:[],mine:null});
    assert.equal(replayDone.showDone, true);
    await no(p + '/panel/0?game=1', 'GET', tokens[1]);
    const res = await fetch(base + p + '/panel/0?game=2', {headers:{authorization:'Bearer ' + tokens[1]}});
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), images.at(-1));
    await deny('end', 0, {game:1});
    await post('end', 0, {game:2});
    for (const token of tokens) assert.equal((await req(p, 'GET', token)).status, 404);
  });
}

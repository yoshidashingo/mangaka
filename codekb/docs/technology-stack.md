# 技術スタック

## 言語

- **JavaScript** (版は不明): ブラウザー側の `public/app.js` は JavaScript で記述されています。
  - 根拠: [public/app.js:L1-L2](../../public/app.js#L1-L2)
- **JavaScript ES modules** (版は不明): `package.json` はパッケージを ES module として扱う設定です。
  - 根拠: [package.json:L4-L5](../../package.json#L4-L5)
- **Node.js** (\>=22.19.0): `package.json` は Node.js の最低バージョンを 22.19.0 と指定しています。
  - 根拠: [package.json:L5](../../package.json#L5)
- **Python 3** (版は不明): Claude Code のフックは Python 3 のスクリプトです。
  - 根拠: [.claude/hooks/codekb.py:L1-L2](../../.claude/hooks/codekb.py#L1-L2)
- **CSS** (版は不明): `public/style.css` は CSS で記述され、画面幅に応じた調整を含みます。
  - 根拠: [public/style.css:L1-L3](../../public/style.css#L1-L3), [public/style.css:L120-L121](../../public/style.css#L120-L121)
- **HTML** (版は不明): 参照用の `mangaka_ni_narou.html` は HTML 文書で、head 内に style 要素、body 内に画面と script 要素を持ちます。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1407-L1409](../../reference/mangaka_ni_narou.html#L1407-L1409), [reference/mangaka\_ni\_narou.html:L1950](../../reference/mangaka_ni_narou.html#L1950)

## フレームワーク

- **Cloudflare WorkersとSQLite Durable Objects** (版は不明): 資料では Cloudflare Workers が `public/` の配信と API を担当し、1ルームにつき SQLite Durable Object の `Room` を使う構成です。`wrangler.jsonc` は `src/worker.js` をエントリーポイントにし、`ROOM` バインディングを `Room` クラスに結び付けています。
  - 根拠: [docs/deployment.md:L6-L10](../../docs/deployment.md#L6-L10), [wrangler.jsonc:L1-L12](../../wrangler.jsonc#L1-L12), [wrangler.jsonc:L7-L12](../../wrangler.jsonc#L7-L12)

## ライブラリ

- **playwright-core** (版は不明): ロビーと作画スタジオのテストファイルは `playwright-core` から `chromium` を読み込みます。
  - 根拠: [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5), [test/studio.test.mjs:L5](../../test/studio.test.mjs#L5)
- **wrangler** (4.173.0): `package.json` は `wrangler` のバージョンを 4.173.0 としています。
  - 根拠: [package.json:L10-L13](../../package.json#L10-L13)
- **pathlib.Path** (版は不明): Python フックは `pathlib.Path` を import しています。
  - 根拠: [.claude/hooks/codekb.py:L12-L20](../../.claude/hooks/codekb.py#L12-L20)
- **node:test** (版は不明): テストは Node.js の `node:test` から `test` を import しています。
  - 根拠: [test/client.test.mjs:L1-L5](../../test/client.test.mjs#L1-L5)
- **ブラウザー標準 API** (版は不明): 参照 HTML の提示範囲には `AudioContext`、canvas 要素の生成、`FileReader` の生成が記載されています。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2167-L2193](../../reference/mangaka_ni_narou.html#L2167-L2193), [reference/mangaka\_ni\_narou.html:L2641-L2646](../../reference/mangaka_ni_narou.html#L2641-L2646), [reference/mangaka\_ni\_narou.html:L2802-L2805](../../reference/mangaka_ni_narou.html#L2802-L2805)
- **Factory CLI** (0.2.0): Factory の調査記録には、CLI とソースを確認したバージョンとして 0.2.0 が記載されています。
  - 根拠: [docs/knowledge/factory.md:L3-L5](../../docs/knowledge/factory.md#L3-L5)

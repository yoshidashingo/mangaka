# 技術スタック

## 言語

- **HTML内のCSSとJavaScript** (版は不明): `demo/practice.html` と `reference/mangaka_ni_narou.html` は、HTML文書内にCSSのstyleブロックとJavaScriptのscriptブロックを含む。
  - 根拠: [demo/practice.html:L1-L6](../../demo/practice.html#L1-L6), [demo/practice.html:L1951](../../demo/practice.html#L1951), [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1948-L1950](../../reference/mangaka_ni_narou.html#L1948-L1950)
- **ブラウザー側のJavaScriptとCSS** (版は不明): ブラウザー向けのJavaScript実装は `public/parts.js`、`public/qr.js`、`public/screening.js` にあり、CSSは `public/screening.css` と `public/studio.css` にある。
  - 根拠: [public/parts.js:L2](../../public/parts.js#L2), [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L245](../../public/qr.js#L245), [public/screening.js:L2](../../public/screening.js#L2), [public/screening.css:L1-L7](../../public/screening.css#L1-L7), [public/studio.css:L1-L5](../../public/studio.css#L1-L5)
- **JavaScript ESモジュール** (版は不明): `src/worker.js` はJavaScriptのESモジュール構文を使う。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [src/worker.js:L260](../../src/worker.js#L260)
- **Python** (版は不明): CodeKBのコミット確認フックはPythonで実装されている。
  - 根拠: [.claude/hooks/codekb.py:L1-L2](../../.claude/hooks/codekb.py#L1-L2)

## フレームワーク

- **Cloudflare WorkersとDurable Objects** (版は不明): Wrangler設定は `src/worker.js` をWorkerのエントリポイントにし、`public` をアセットとして配信する。互換性日付は `2026-09-01` で、`ROOM` をDurable Objectの `Room` クラスに割り当て、`Room` のv1 SQLiteクラス移行を宣言している。
  - 根拠: [wrangler.jsonc:L3](../../wrangler.jsonc#L3), [wrangler.jsonc:L8](../../wrangler.jsonc#L8), [wrangler.jsonc:L9-L12](../../wrangler.jsonc#L9-L12), [wrangler.jsonc:L12](../../wrangler.jsonc#L12), [wrangler.jsonc:L3-L10](../../wrangler.jsonc#L3-L10)

## ライブラリ

- **ブラウザーAPI** (版は不明): ブラウザー側のJavaScriptはCanvas 2D、AudioContext、Intl.SegmenterなどのブラウザーAPIを使う。
  - 根拠: [public/parts.js:L274-L286](../../public/parts.js#L274-L286), [public/screening.js:L124-L127](../../public/screening.js#L124-L127), [public/screening.js:L436](../../public/screening.js#L436)
- **Node.jsテスト用標準モジュール** (版は不明): テストコードはNode.jsの `node:test` と `node:assert/strict` を使う。
  - 根拠: [test/studio.test.mjs:L1-L5](../../test/studio.test.mjs#L1-L5), [test/room.test.mjs:L1-L4](../../test/room.test.mjs#L1-L4)
- **playwright-coreとChromium** (版は不明): ブラウザーテストは `playwright-core` から `chromium` を読み込み、インストール手順ではChromiumを指定している。
  - 根拠: [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5), [docs/deployment.md:L45-L50](../../docs/deployment.md#L45-L50)
- **Wrangler** (版は不明): デプロイ用のdry-runスクリプトはWranglerを呼び出す。
  - 根拠: [scripts/preflight.mjs:L10-L13](../../scripts/preflight.mjs#L10-L13)
- **Node.js** (\>=22.19.0): デプロイ検証用スクリプトの実行にはNode.js 22.19.0以上が必要と記載されている。
  - 根拠: [docs/deployment.md:L45](../../docs/deployment.md#L45)

# 技術スタック

## 言語

- **HTML・CSS・JavaScript** (版は不明): `demo/practice.html`にはHTML、CSS、JavaScriptが記述されている。
  - 根拠: [demo/practice.html:L1-L6](../../demo/practice.html#L1-L6), [demo/practice.html:L6-L7](../../demo/practice.html#L6-L7), [demo/practice.html:L1951-L1957](../../demo/practice.html#L1951-L1957)
- **JavaScript ES modules** (版は不明): `package.json`はES modules形式を指定し、Workerのエントリーポイントを`.js`ファイルに設定している。
  - 根拠: [package.json:L5-L9](../../package.json#L5-L9), [wrangler.jsonc:L3](../../wrangler.jsonc#L3)
- **Node.jsスクリプト** (版は不明): Node.js組み込みの`node:fs`をimportするES module形式のスクリプトがある。
  - 根拠: [scripts/stage.mjs:L1-L6](../../scripts/stage.mjs#L1-L6)
- **Python** (3): コミットフックはPython 3向けである。
  - 根拠: [.claude/hooks/codekb.py:L1-L3](../../.claude/hooks/codekb.py#L1-L3)
- **Node.js** (\>=22.19.0): package.json の engines.node は \>=22.19.0 を指定しています。
  - 根拠: [package.json:L6](../../package.json#L6)

## フレームワーク

- **Cloudflare Workers** (版は不明): Wrangler設定はWorkerのエントリーポイントを`src/worker.js`とし、`ROOM`という名前で`Room` Durable Objectをバインドしている。
  - 根拠: [wrangler.jsonc:L2-L8](../../wrangler.jsonc#L2-L8), [wrangler.jsonc:L9-L12](../../wrangler.jsonc#L9-L12)
- **Durable Objectマイグレーション** (v1): Wrangler設定には`Room`用のv1マイグレーションがあり、`new_sqlite_classes`に`Room`が指定されている。
  - 根拠: [wrangler.jsonc:L9-L12](../../wrangler.jsonc#L9-L12)
- **WorkerストレージAPI** (版は不明): Workerコードは`ctx.storage.sql`を参照している。
  - 根拠: [src/worker.js:L293-L298](../../src/worker.js#L293-L298)
- **Node.jsテスト** (版は不明): テストはNode.jsの`node:test`をimportしている。
  - 根拠: [test/studio.test.mjs:L1-L5](../../test/studio.test.mjs#L1-L5)
- **CIのNode.js** (24): CodeKBワークフローはNode.js 24を設定している。
  - 根拠: [.github/workflows/codekb.yml:L16-L20](../../.github/workflows/codekb.yml#L16-L20)
- **CSSフレームワーク** (版は不明): CSSのメディアクエリで幅や画面高に応じたレイアウトを定義している。提示箇所から特定のCSSフレームワークは確認できない。
  - 根拠: [public/style.css:L54-L60](../../public/style.css#L54-L60), [public/style.css:L312-L316](../../public/style.css#L312-L316)

## ライブラリ

- **playwright-core** (1.63.0): `package.json`には`playwright-core` 1.63.0が記載されている。
  - 根拠: [package.json:L6-L14](../../package.json#L6-L14)
- **wrangler** (4.173.0): `package.json`には`wrangler` 4.173.0が記載されている。
  - 根拠: [package.json:L11-L14](../../package.json#L11-L14)
- **同梱QRCode実装** (0.12.0): `public/qr.js`は`qrcode-terminal` 0.12.0の`vendor/QRCode`をブラウザー向けに同梱し、内部のQRCodeモジュールを読み込んで`TransferQR`として公開する。
  - 根拠: [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L245](../../public/qr.js#L245), [public/qr.js:L1231-L1235](../../public/qr.js#L1231-L1235)
- **ブラウザーAPI** (版は不明): ブラウザー組み込みのWeb Audio API、Canvas 2D、FileReaderを利用している。
  - 根拠: [demo/practice.html:L2168-L2194](../../demo/practice.html#L2168-L2194), [demo/practice.html:L2642-L2649](../../demo/practice.html#L2642-L2649), [demo/practice.html:L2797-L2813](../../demo/practice.html#L2797-L2813)
- **Node.js標準ライブラリ** (版は不明): テストはNode.js標準の`assert/strict`をimportしている。
  - 根拠: [test/studio.test.mjs:L1-L8](../../test/studio.test.mjs#L1-L8)

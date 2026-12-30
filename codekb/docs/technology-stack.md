# 技術スタック

## 言語

- **JavaScript modules** (版は不明): `package.json` はES modules形式を指定し、Node.js用スクリプトに `.mjs`、Workerのエントリーポイントに `.js` を使用しています。
  - 根拠: [package.json:L5-L9](../../package.json#L5-L9), [package.json:L8-L9](../../package.json#L8-L9), [wrangler.jsonc:L3](../../wrangler.jsonc#L3)
- **HTML・CSS・JavaScript** (版は不明): `demo/practice.html` はHTMLで構成され、CSSを `style` 要素、JavaScriptを `script` 要素に記述しています。
  - 根拠: [demo/practice.html:L1-L7](../../demo/practice.html#L1-L7), [demo/practice.html:L1951-L1956](../../demo/practice.html#L1951-L1956)
- **使用言語とブラウザー資産** (版は不明): `public/index.html` と `public/app.js` はHTMLとJavaScriptで構成され、CSSは外部ファイルから読み込まれます。
  - 根拠: [public/index.html:L1-L14](../../public/index.html#L1-L14), [public/app.js:L1-L5](../../public/app.js#L1-L5)
- **Python** (版は不明): 提供されたフックファイルはPythonの実行環境を指定しています。
  - 根拠: [.claude/hooks/codekb.py:L1](../../.claude/hooks/codekb.py#L1)

## フレームワーク

- **Cloudflare Workers** (版は不明): Wrangler設定にはWorkerのエントリーポイント、静的アセット、Durable Object bindingが記載されています。`package.json` のNode.js最低要件は22.19.0です。
  - 根拠: [wrangler.jsonc:L3-L10](../../wrangler.jsonc#L3-L10), [package.json:L6](../../package.json#L6)
- **Cloudflare Workers Static Assets・SQLite Durable Object** (版は不明): オンライン仕様にはCloudflare Workers Static AssetsとSQLite-backed Durable Objectが記載されています。
  - 根拠: [docs/knowledge/online-later.md:L42-L45](../../docs/knowledge/online-later.md#L42-L45), [docs/knowledge/online.md:L44-L45](../../docs/knowledge/online.md#L44-L45)

## ライブラリ

- **ブラウザー標準機能** (版は不明): 提示された実装ではWeb Audio、Canvas、FileReader、DOM APIを直接使用しています。
  - 根拠: [demo/practice.html:L2168-L2173](../../demo/practice.html#L2168-L2173), [demo/practice.html:L2642-L2647](../../demo/practice.html#L2642-L2647), [demo/practice.html:L2803-L2807](../../demo/practice.html#L2803-L2807)
- **playwright-core** (1.63.0): ブラウザーテストは `playwright-core` のChromium APIを利用します。
  - 根拠: [package.json:L11-L13](../../package.json#L11-L13), [test/lobby.test.mjs:L1-L5](../../test/lobby.test.mjs#L1-L5)
- **wrangler** (4.173.0): `package.json` には開発用の `wrangler` が直接依存として記載されています。
  - 根拠: [package.json:L11-L13](../../package.json#L11-L13)
- **qrcode-terminal / QRCode** (0.12.0): `public/qr.js` のヘッダーには、npmの `qrcode-terminal` 0.12.0からvendor/QRCodeをブラウザー向けにバンドルしたと記載されています。
  - 根拠: [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L245](../../public/qr.js#L245)
- **node:test** (版は不明): Node.jsのテストランナー `node:test` を読み込んでいます。
  - 根拠: [test/room.test.mjs:L1-L4](../../test/room.test.mjs#L1-L4)

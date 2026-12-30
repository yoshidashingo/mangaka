# 依存関係

## 外部依存

- **package.jsonの開発依存一覧** (版は不明): `package.json` は `playwright-core` 1.63.0 と `wrangler` 4.173.0 を開発依存関係として記載しています。
  - 根拠: [package.json:L10-L13](../../package.json#L10-L13)
- **ブラウザー標準API** (版は不明): 表示範囲の音声・描画・ファイル読み込み処理はブラウザー標準APIを直接使っています。外部ライブラリの読み込みやバージョン指定はこの範囲にありません。
  - 根拠: [demo/practice.html:L2168-L2173](../../demo/practice.html#L2168-L2173), [demo/practice.html:L2642-L2647](../../demo/practice.html#L2642-L2647), [demo/practice.html:L2803-L2807](../../demo/practice.html#L2803-L2807)
- **ブラウザープラットフォーム機能** (版は不明): 提示範囲ではBroadcastChannel、IndexedDB、Web Share APIなどのブラウザー機能を使用しています。
  - 根拠: [demo/practice.html:L3767-L3773](../../demo/practice.html#L3767-L3773), [demo/practice.html:L5306-L5324](../../demo/practice.html#L5306-L5324), [demo/practice.html:L5464-L5476](../../demo/practice.html#L5464-L5476)
- **playwright-core** (1.63.0): ブラウザー統合テストは `playwright-core` 1.63.0 と Chromium を必要とします。テストでは `MANGAKA_CHROMIUM` でChromium実行ファイルを指定できます。
  - 根拠: [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5), [test/lobby.test.mjs:L588-L591](../../test/lobby.test.mjs#L588-L591), [package.json:L11-L13](../../package.json#L11-L13)
- **qrcode-terminal / QRCode** (0.12.0): `public/qr.js` のヘッダーは、ブラウザー向けに npm の `qrcode-terminal` 0.12.0 から vendor/QRCode をバンドルしたと記載しています。コードは `TransferQR` を定義します。
  - 根拠: [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L245](../../public/qr.js#L245)
- **フックの外部実行依存** (版は不明): CodeKBフックは `git` コマンドをサブプロセスで実行し、Factory実行ファイルを `FACTORY_BIN` またはCodex配下のインストール済みキャッシュから探します。
  - 根拠: [.claude/hooks/codekb.py:L105-L109](../../.claude/hooks/codekb.py#L105-L109), [.claude/hooks/codekb.py:L196-L204](../../.claude/hooks/codekb.py#L196-L204), [.claude/hooks/codekb.py:L207-L218](../../.claude/hooks/codekb.py#L207-L218)
- **wrangler** (4.173.0): ロックファイルでは `wrangler` 4.173.0 が開発依存関係として記録されています。
  - 根拠: [package-lock.json:L2029-L2034](../../package-lock.json#L2029-L2034)
- **wrangler** (4.173.0): `package.json` は `wrangler` 4.173.0 を開発依存関係として記載しています。
  - 根拠: [package.json:L11-L13](../../package.json#L11-L13)

## パッケージ間の依存

- **src/panel-plan.mjs の内部モジュール依存**: `src/worker.js` とパネル計画テストは、どちらも `src/panel-plan.mjs` の計画関数を利用します。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [test/panel-plan.test.mjs:L3](../../test/panel-plan.test.mjs#L3)
- **テストヘルパー依存**: `scripts/art-test.mjs` は `scripts/stage.mjs` から `root` と `withStage` を読み込みます。
  - 根拠: [scripts/art-test.mjs:L6](../../scripts/art-test.mjs#L6), [scripts/stage.mjs:L35-L40](../../scripts/stage.mjs#L35-L40)
- **public/studio.jsのグローバル依存**: `public/studio.js` は `window.mangaParts` を `parts` として参照し、`window.createInk(layer)` を呼び出す。
  - 根拠: [public/studio.js:L3](../../public/studio.js#L3), [public/studio.js:L178-L183](../../public/studio.js#L178-L183)

# 依存関係

## 外部依存

- **playwright-core** (1.63.0): `package.json` には開発依存として `playwright-core` 1.63.0 が記載されている。テストコードからも `playwright-core` が読み込まれる。
  - 根拠: [package.json:L11-L14](../../package.json#L11-L14), [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5)
- **wrangler** (4.173.0): `package.json` には開発依存として `wrangler` 4.173.0 が記載されている。
  - 根拠: [package.json:L11-L14](../../package.json#L11-L14)
- **qrcode-terminal 由来のバンドル** (0.12.0): `public/qr.js` のヘッダーには、npm の `qrcode-terminal` 0.12.0 から `QRCode` をブラウザー向けにバンドルしたと記載されている。
  - 根拠: [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L241-L243](../../public/qr.js#L241-L243)
- **Factory CLI** (版は不明): `.claude/hooks/codekb.py` は `codekb` コマンドに `--repo` とリポジトリルートを渡して実行する。
  - 根拠: [.claude/hooks/codekb.py:L207-L218](../../.claude/hooks/codekb.py#L207-L218)
- **ブラウザー音声 API** (版は不明): `reference/mangaka_ni_narou.html` の提示範囲では、音声 API として `window.AudioContext` または `window.webkitAudioContext` を参照している。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2167-L2172](../../reference/mangaka_ni_narou.html#L2167-L2172)

## パッケージ間の依存

- **ブラウザースクリプト参照**: `public/index.html` は `/ink.js` と `/qr.js` を `defer` 指定で読み込む。
  - 根拠: [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/index.html:L9-L14](../../public/index.html#L9-L14)
- **上映画面と漫画パーツ**: `public/screening.js` は `window.mangaParts` が存在するときにその `create` API で効果音パーツを作成して描画する。`mangaParts` が未定義なら描画を省略する。
  - 根拠: [public/screening.js:L206-L216](../../public/screening.js#L206-L216), [public/screening.js:L207](../../public/screening.js#L207), [public/screening.js:L209-L216](../../public/screening.js#L209-L216)
- **テスト用ステージヘルパー**: テストスクリプトは `scripts/stage.mjs` から `root` と `withStage` を読み込む。`withStage` は同ファイルでエクスポートされている。
  - 根拠: [scripts/art-test.mjs:L6](../../scripts/art-test.mjs#L6), [scripts/stage.mjs:L35-L50](../../scripts/stage.mjs#L35-L50)
- **パネル計画モジュール**: `src/worker.js` は `src/panel-plan.mjs` から `panelOptions` と `planPanels` を読み込む。テストも同モジュールからこれらを読み込む。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [test/panel-plan.test.mjs:L3-L8](../../test/panel-plan.test.mjs#L3-L8)
- **Git CLI 呼び出し**: `.claude/hooks/codekb.py` はローカルの Git CLI を呼び出し、`rev-parse --show-toplevel` でリポジトリルートを取得する。
  - 根拠: [.claude/hooks/codekb.py:L108](../../.claude/hooks/codekb.py#L108), [.claude/hooks/codekb.py:L163-L164](../../.claude/hooks/codekb.py#L163-L164)

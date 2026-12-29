# 依存関係

## 外部依存

- **Node.js** (22.19.0以上): 配信資料はNode.js 22.19.0以上を必要条件としています。
  - 根拠: [docs/deployment.md:L14-L21](../../docs/deployment.md#L14-L21)
- **playwright-core** (版は不明): `scripts/pack-art.mjs` は `playwright-core` から `chromium` を読み込みます。
  - 根拠: [scripts/pack-art.mjs:L2](../../scripts/pack-art.mjs#L2)
- **wrangler** (4.173.0): `scripts/check-local.mjs` はリポジトリ内の `node_modules` にあるWrangler CLIを起動します。`package.json` には `wrangler` 4.173.0が記載されています。
  - 根拠: [scripts/check-local.mjs:L11-L13](../../scripts/check-local.mjs#L11-L13), [package.json:L10-L13](../../package.json#L10-L13)
- **codekb** (版は不明): CodeKBフックは、リポジトリのパスを引数に含めて `codekb` コマンドを呼び出します。
  - 根拠: [.claude/hooks/codekb.py:L207-L218](../../.claude/hooks/codekb.py#L207-L218)

## パッケージ間の依存

- **Workerとパネル計画モジュール**: `src/worker.js` は `src/panel-plan.mjs` から `panelOptions` と `planPanels` をインポートします。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1)
- **ブラウザー側の上映コンポーネント**: `public/app.js` は `window.createScreening` を呼び出し、その関数は `public/screening.js` で定義されています。
  - 根拠: [public/app.js:L16-L20](../../public/app.js#L16-L20), [public/screening.js:L1-L2](../../public/screening.js#L1-L2)
- **パネル計画テスト**: `test/panel-plan.test.mjs` は `src/panel-plan.mjs` から `panelOptions` と `planPanels` をインポートします。
  - 根拠: [test/panel-plan.test.mjs:L1-L9](../../test/panel-plan.test.mjs#L1-L9)
- **ローカル検証スクリプトとステージ**: `scripts/check-local.mjs` は `scripts/stage.mjs` の `withStage` を呼び出します。
  - 根拠: [scripts/stage.mjs:L34-L39](../../scripts/stage.mjs#L34-L39), [scripts/check-local.mjs:L40-L52](../../scripts/check-local.mjs#L40-L52)
- **参照ページの素材処理**: `reference/mangaka_ni_narou.html` は `sliced4[i]` を `persistPartToDB` に渡し、その後 `renderSlicedPartsGallery()` を呼び出します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2827-L2844](../../reference/mangaka_ni_narou.html#L2827-L2844), [reference/mangaka\_ni\_narou.html:L2847-L2850](../../reference/mangaka_ni_narou.html#L2847-L2850)

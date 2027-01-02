# 依存関係

## 外部依存

- **開発依存関係** (版は不明): 直接の開発依存としてplaywright-core 1.63.0とwrangler 4.173.0が固定されている。
  - 根拠: [package.json:L11-L14](../../package.json#L11-L14)
- **Wranglerの依存関係** (4.173.0): ロックファイルではWrangler 4.173.0がMiniflare 5.20261208.0、workerd 1.20261208.1、esbuild 0.28.2などに依存する。
  - 根拠: [package-lock.json:L2029-L2050](../../package-lock.json#L2029-L2050)
- **検証環境** (版は不明): 配備資料はNode.js 22.19.0以上と、ブラウザー試験用のPlaywright Chromiumを必要としている。
  - 根拠: [docs/deployment.md:L43-L50](../../docs/deployment.md#L43-L50)
- **ブラウザテスト** (版は不明): ブラウザー結合テストはplaywright-coreのChromiumを使用し、MANGAKA\_CHROMIUMで実行ファイルを指定できる。
  - 根拠: [test/lobby.test.mjs:L1-L5](../../test/lobby.test.mjs#L1-L5), [test/lobby.test.mjs:L586-L608](../../test/lobby.test.mjs#L586-L608)
- **ブラウザーAPI** (版は不明): 参照HTMLは画像処理にCanvasとFileReader、音響にAudioContextまたはwebkitAudioContext、全画面切り替えにFullscreen APIを使用する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2167-L2172](../../reference/mangaka_ni_narou.html#L2167-L2172), [reference/mangaka\_ni\_narou.html:L2796-L2805](../../reference/mangaka_ni_narou.html#L2796-L2805), [reference/mangaka\_ni\_narou.html:L2641-L2646](../../reference/mangaka_ni_narou.html#L2641-L2646), [reference/mangaka\_ni\_narou.html:L2982-L2986](../../reference/mangaka_ni_narou.html#L2982-L2986)
- **QRコード生成ライブラリ** (0.12.0): public/qr.jsにはqrcode-terminalのvendor/QRCodeをブラウザー向けにバンドルしたコードがある。
  - 根拠: [public/qr.js:L1-L23](../../public/qr.js#L1-L23)
- **配信構成** (版は不明): 配備資料によれば、Cloudflare Workersが静的ファイルとAPIを提供し、ルームごとにSQLiteストレージを使うDurable Objectを配置する。
  - 根拠: [docs/deployment.md:L6-L8](../../docs/deployment.md#L6-L8)

## パッケージ間の依存

- **画像アセット**: スタイルシートは背景、テーマ画像、アイコンをルート相対パスで参照する。
  - 根拠: [public/style.css:L11-L15](../../public/style.css#L11-L15), [public/style.css:L98-L101](../../public/style.css#L98-L101), [public/style.css:L189-L193](../../public/style.css#L189-L193)
- **Factoryの解決**: CodeKBフックはFACTORY\_BINを優先し、未指定ならCODEX\_HOMEまたは既定の.codex配下のプラグインキャッシュから版番号が最大のfactoryを探す。
  - 根拠: [.claude/hooks/codekb.py:L22-L23](../../.claude/hooks/codekb.py#L22-L23), [.claude/hooks/codekb.py:L196-L204](../../.claude/hooks/codekb.py#L196-L204)
- **コマ計画**: src/worker.jsはpanel-plan.mjsのpanelOptionsとplanPanelsを使用する。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1)
- **描画コンポーネントの連携**: 作画コンポーネントはwindow.mangaPartsとwindow.createInkを使用する。
  - 根拠: [public/studio.js:L2-L3](../../public/studio.js#L2-L3), [public/studio.js:L182-L187](../../public/studio.js#L182-L187)

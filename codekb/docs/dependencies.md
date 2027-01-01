# 依存関係

## 外部依存

- **playwright-core** (1.63.0): test/lobby.test.mjs は playwright-core から chromium を import し、package.json は playwright-core 1.63.0 を開発依存関係に記載しています。
  - 根拠: [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5), [package.json:L12](../../package.json#L12)
- **wrangler** (4.173.0): package.json には wrangler 4.173.0 が記載されています。
  - 根拠: [package.json:L11-L14](../../package.json#L11-L14)
- **qrcode-terminal** (0.12.0): public/qr.js は qrcode-terminal 0.12.0 の vendor/QRCode をブラウザー向けに同梱し、MITライセンスを示す行があります。
  - 根拠: [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L228-L242](../../public/qr.js#L228-L242)
- **Google Generative Language API** (版は不明): 参照HTMLはGoogle Generative Language APIの gemini-2.5-flash:generateContent にPOSTします。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3648-L3683](../../reference/mangaka_ni_narou.html#L3648-L3683), [reference/mangaka\_ni\_narou.html:L3663-L3665](../../reference/mangaka_ni_narou.html#L3663-L3665)
- **AudioContext** (版は不明): 参照HTMLは AudioContext または webkitAudioContext を参照し、bgmBus を masterComp に接続します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2167-L2193](../../reference/mangaka_ni_narou.html#L2167-L2193), [reference/mangaka\_ni\_narou.html:L2172-L2190](../../reference/mangaka_ni_narou.html#L2172-L2190)
- **Factory CLI** (版は不明): コミットフックはFactory実行ファイルを探し、見つかった場合に factory codekb check または factory codekb status を呼び出します。
  - 根拠: [.claude/hooks/codekb.py:L196-L218](../../.claude/hooks/codekb.py#L196-L218), [.claude/hooks/codekb.py:L221-L239](../../.claude/hooks/codekb.py#L221-L239), [.claude/hooks/codekb.py:L242-L260](../../.claude/hooks/codekb.py#L242-L260), [.claude/hooks/codekb.py:L263-L275](../../.claude/hooks/codekb.py#L263-L275)

## パッケージ間の依存

- **window.mangaParts**: public/parts.js は window.mangaParts に stamps、create、bounds、draw、effect を公開します。
  - 根拠: [public/parts.js:L2](../../public/parts.js#L2), [public/parts.js:L334](../../public/parts.js#L334)
- **window.createInk**: public/ink.js は window.createInk を公開します。
  - 根拠: [public/ink.js:L1-L2](../../public/ink.js#L1-L2)
- **public/studio.js 描画依存関係**: public/studio.js は window.mangaParts と window.createInk を使い、parts.effect を呼び出します。
  - 根拠: [public/studio.js:L3-L4](../../public/studio.js#L3-L4), [public/studio.js:L182-L187](../../public/studio.js#L182-L187), [public/studio.js:L207-L212](../../public/studio.js#L207-L212)
- **public/screening.js 上映ステージの漫画パーツ依存**: public/screening.js は window.mangaParts が利用可能な場合、window.mangaParts.create でCanvas効果を作ります。
  - 根拠: [public/screening.js:L206-L216](../../public/screening.js#L206-L216)
- **src/panel-plan.mjs**: src/panel-plan.mjs は panelOptions と planPanels を公開します。
  - 根拠: [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L10-L23](../../src/panel-plan.mjs#L10-L23)
- **src/worker.js 計画モジュール依存**: src/worker.js は src/panel-plan.mjs から panelOptions と planPanels を読み込みます。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1)
- **test/panel-plan.test.mjs 計画モジュール依存**: test/panel-plan.test.mjs は src/panel-plan.mjs から panelOptions と planPanels を読み込みます。
  - 根拠: [test/panel-plan.test.mjs:L1-L4](../../test/panel-plan.test.mjs#L1-L4)
- **test/studio.test.mjs アプリ資産依存**: test/studio.test.mjs は public/ink.js、public/parts.js、public/studio.js をスクリプトとして読み込みます。
  - 根拠: [test/studio.test.mjs:L7-L9](../../test/studio.test.mjs#L7-L9), [test/studio.test.mjs:L19-L20](../../test/studio.test.mjs#L19-L20)

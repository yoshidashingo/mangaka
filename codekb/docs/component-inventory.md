# コンポーネント一覧

## コンポーネント

- **Worker**: WorkerはHTTP要求を振り分け、部屋に関する状態処理をRoomへ転送する。
  - 依存先: Room
  - 根拠: [src/worker.js:L260-L290](../../src/worker.js#L260-L290), [src/worker.js:L293-L297](../../src/worker.js#L293-L297)
- **Room**: Roomはfetch内で部屋操作を分岐し、SQLiteストレージを使って提出されたPNGをpanelsテーブルに保存する。
  - 依存先: なし
  - 根拠: [src/worker.js:L293-L320](../../src/worker.js#L293-L320), [src/worker.js:L370-L395](../../src/worker.js#L370-L395), [src/worker.js:L596-L628](../../src/worker.js#L596-L628), [src/worker.js:L712-L748](../../src/worker.js#L712-L748)
- **public/app.js**: public/app.jsはルーム状態、画面更新、API通信、イベント操作をまとめるブラウザー側の制御コードで、studioとscreeningを生成する。 (推定)
  - 依存先: createStudio, createScreening
  - 根拠: [public/app.js:L151-L163](../../public/app.js#L151-L163), [public/app.js:L151-L163](../../public/app.js#L151-L163), [public/app.js:L151-L163](../../public/app.js#L151-L163), [public/app.js:L184-L206](../../public/app.js#L184-L206), [public/app.js:L552-L626](../../public/app.js#L552-L626), [public/app.js:L737-L786](../../public/app.js#L737-L786)
- **createStudio**: createStudio(container)はwindow.mangaPartsを参照し、window.createInk(layer)を呼び出してスタジオのDOMを構築し、draftとlockを含む操作オブジェクトを返す。
  - 依存先: window.mangaParts
  - 根拠: [public/studio.js:L2-L3](../../public/studio.js#L2-L3), [public/studio.js:L36-L94](../../public/studio.js#L36-L94), [public/studio.js:L183](../../public/studio.js#L183), [public/studio.js:L558](../../public/studio.js#L558), [public/studio.js:L560](../../public/studio.js#L560), [public/studio.js:L584](../../public/studio.js#L584)
- **createScreening**: createScreeningはload、reveal、resume、notice、now、like、protectのコールバックを受け取り、render、clear、saving、busyを公開する。
  - 依存先: window.mangaParts
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L194-L205](../../public/screening.js#L194-L205), [public/screening.js:L496](../../public/screening.js#L496)
- **window.mangaParts**: `window.mangaParts` は `stamps` と `create`、`bounds`、`draw`、`effect` を公開し、スタジオ画面と上映画面から参照される。
  - 依存先: なし
  - 根拠: [public/parts.js:L334](../../public/parts.js#L334), [public/studio.js:L3](../../public/studio.js#L3), [public/screening.js:L194-L205](../../public/screening.js#L194-L205)
- **public/ink.js**: public/ink.jsはcreateInk(ctx)を公開し、Canvas上のブラシストローク、トーン、消しゴム、塗りつぶしを処理する。
  - 依存先: なし
  - 根拠: [public/ink.js:L1-L2](../../public/ink.js#L1-L2), [public/ink.js:L22-L31](../../public/ink.js#L22-L31), [public/ink.js:L73-L115](../../public/ink.js#L73-L115)
- **public/style.css**: public/style.cssはデザイントークン、共通要素、各画面のレイアウトと状態表示、レスポンシブ規則をまとめる。
  - 依存先: なし
  - 根拠: [public/style.css:L3-L9](../../public/style.css#L3-L9), [public/style.css:L81-L85](../../public/style.css#L81-L85), [public/style.css:L299-L305](../../public/style.css#L299-L305), [public/style.css:L312-L318](../../public/style.css#L312-L318)
- **上映画面スタイル**: 上映画面スタイルは上映ステージ、フィルムリール、結果ボードと操作欄をスタイルし、画面幅と高さに応じたレイアウトを定義する。
  - 依存先: なし
  - 根拠: [public/screening.css:L25-L37](../../public/screening.css#L25-L37), [public/screening.css:L103-L113](../../public/screening.css#L103-L113), [public/screening.css:L143-L150](../../public/screening.css#L143-L150)
- **画面領域**: 画面領域のスタイルは入口、ロビーの待機・選択領域、テーマカード、ルール表示領域に対応する。
  - 依存先: なし
  - 根拠: [public/style.css:L119-L123](../../public/style.css#L119-L123), [public/style.css:L173-L176](../../public/style.css#L173-L176), [public/style.css:L263-L268](../../public/style.css#L263-L268), [public/style.css:L287-L290](../../public/style.css#L287-L290)
- **src/panel-plan.mjs**: src/panel-plan.mjsは人数に応じたコマ数候補を返すpanelOptionsと、座席ID配列およびコマ数からラウンド別の担当を作るplanPanelsを公開する。
  - 依存先: なし
  - 根拠: [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L10-L32](../../src/panel-plan.mjs#L10-L32)
- **TransferQR**: public/qr.jsはブラウザー向けにバンドルされたQRCodeコードを含み、TransferQRを定義する。
  - 依存先: なし
  - 根拠: [public/qr.js:L20](../../public/qr.js#L20), [public/qr.js:L245](../../public/qr.js#L245)

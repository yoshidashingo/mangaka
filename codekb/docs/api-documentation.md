# API

## 外部API

- **Gemini お題生成**: demo/practice.html はAPIキー入力の値を読み、Google Generative Language API の gemini-2.5-flash:generateContent にリクエストを送り、応答候補のテキストを読み取る。reference/mangaka\_ni\_narou.html も同じエンドポイントを呼び出す。
  - 根拠: [demo/practice.html:L3671-L3689](../../demo/practice.html#L3671-L3689), [demo/practice.html:L3684-L3695](../../demo/practice.html#L3684-L3695), [demo/practice.html:L3693-L3695](../../demo/practice.html#L3693-L3695), [demo/practice.html:L3705-L3712](../../demo/practice.html#L3705-L3712), [reference/mangaka\_ni\_narou.html:L3657-L3675](../../reference/mangaka_ni_narou.html#L3657-L3675)
- **ブラウザー標準API**: reference/mangaka\_ni\_narou.html は音響に AudioContext と Web Audio ノード、画像アップロードに FileReader、画像処理に canvas を使う。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2167-L2193](../../reference/mangaka_ni_narou.html#L2167-L2193), [reference/mangaka\_ni\_narou.html:L2802-L2809](../../reference/mangaka_ni_narou.html#L2802-L2809), [reference/mangaka\_ni\_narou.html:L2641-L2646](../../reference/mangaka_ni_narou.html#L2641-L2646)

## 内部API

- **オンライン版 API クライアント**: public/app.js の api() は JSON ヘッダーと X-Mangaka-Credits を付け、認証情報があれば Authorization に Bearer token を設定する。本文があるリクエストは POST、ないリクエストは GET にする。
  - 根拠: [public/app.js:L215-L220](../../public/app.js#L215-L220), [public/app.js:L215-L220](../../public/app.js#L215-L220), [public/app.js:L215-L220](../../public/app.js#L215-L220)
- **ブラウザー内部API**: ブラウザー内では public/parts.js が window.mangaParts、public/screening.js が window.createScreening、public/qr.js が TransferQR を宣言する。
  - 根拠: [public/parts.js:L2](../../public/parts.js#L2), [public/screening.js:L2](../../public/screening.js#L2), [public/qr.js:L245](../../public/qr.js#L245), [public/qr.js:L1234](../../public/qr.js#L1234)
- **createScreening**: public/screening.js の createScreening は container と load、reveal、resume、notice、now、like、protect、exits を受け取る。load は index と game を受け取り、その戻り値を Blob として扱い、like はコマ番号とリアクション文字列を受け取る。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L64](../../public/screening.js#L64), [public/screening.js:L349-L353](../../public/screening.js#L349-L353)
- **Studio API and collaborators**: public/studio.js は window.createInk(layer) を呼び出し、返すオブジェクトに reset と draft を含める。
  - 根拠: [public/studio.js:L187](../../public/studio.js#L187), [public/studio.js:L639-L640](../../public/studio.js#L639-L640), [public/studio.js:L641-L679](../../public/studio.js#L641-L679)
- **内部関数の呼び出し方**: reference/mangaka\_ni\_narou.html は素材保存で persistPartToDB、同期イベントで broadcastSyncState を呼び出す。提示範囲では両関数の定義や契約は確認できない。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2814-L2826](../../reference/mangaka_ni_narou.html#L2814-L2826), [reference/mangaka\_ni\_narou.html:L3043-L3045](../../reference/mangaka_ni_narou.html#L3043-L3045)
- **Worker 内部リクエスト**: src/worker.js は内部向けに https\://internal/ 配下への POST Request を作り、X-Number-Join ヘッダーを付ける。Room 側は quota、list、lookup、reserve に対応するパスを判定する。
  - 根拠: [src/worker.js:L171-L173](../../src/worker.js#L171-L173), [src/worker.js:L372-L385](../../src/worker.js#L372-L385)

## エンドポイント

- **クライアントから確認できるエンドポイント**: オンライン版クライアントは /api/rooms を基点にルーム操作用のパスを使い、/api/open、/api/number、/api/health も参照する。docs/knowledge/online.md には POST /api/rooms と POST /api/rooms/{room}/join が記載され、src/worker.js は POST /api/rooms を gateway に振り分け、読み取りを GET、更新を POST として扱う。
  - 根拠: [public/app.js:L183-L184](../../public/app.js#L183-L184), [public/app.js:L761-L765](../../public/app.js#L761-L765), [public/app.js:L907](../../public/app.js#L907), [public/app.js:L936](../../public/app.js#L936), [src/worker.js:L263-L274](../../src/worker.js#L263-L274), [src/worker.js:L268-L269](../../src/worker.js#L268-L269), [docs/knowledge/online.md:L43-L50](../../docs/knowledge/online.md#L43-L50)

## 契約

- **ルーム参加リクエスト**: 新規作成・参加時の JSON 本文には name、invite、number、joinKey、device、named、public が含まれる。number がある場合は番号参加、既存 room がある場合は join、それ以外は作成先を選ぶ。
  - 根拠: [public/app.js:L761-L765](../../public/app.js#L761-L765), [public/app.js:L763-L765](../../public/app.js#L763-L765)
- **HTTP API の契約**: src/worker.js の JSON レスポンスには Cache-Control: no-store と X-Server-Time ヘッダーが付く。seat が負の値の場合は 401 を返す。
  - 根拠: [src/worker.js:L117-L118](../../src/worker.js#L117-L118), [src/worker.js:L466-L468](../../src/worker.js#L466-L468)
- **パネル計画の入力条件と返却値**: planPanels の返却値には playerCount、panelCount、roundCount、rounds が含まれる。
  - 根拠: [src/panel-plan.mjs:L10-L33](../../src/panel-plan.mjs#L10-L33)
- **テーマデータの形**: 提示されたプリセットテーマ定義には prompts4 と prompts6 の配列がある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1988-L2000](../../reference/mangaka_ni_narou.html#L1988-L2000), [reference/mangaka\_ni\_narou.html:L2001-L2013](../../reference/mangaka_ni_narou.html#L2001-L2013)
- **Draft and image contracts**: studio の draft() は gesture が進行中または locked の場合に null を返す。load(image) は原稿サイズが一致しない画像をエラーにする。
  - 根拠: [public/studio.js:L641-L644](../../public/studio.js#L641-L644), [public/studio.js:L655-L663](../../public/studio.js#L655-L663)
- **Studio 下書きの復元**: restore(image, draft) は load(image) の後に draft.items と draft.effect を設定して revision を進める。revision getter は現在値を返す。
  - 根拠: [public/studio.js:L645-L653](../../public/studio.js#L645-L653), [public/studio.js:L654](../../public/studio.js#L654)
- **Studio 画像の読み込み**: load(image) は画像サイズが原稿と一致しない場合にエラーを投げる。一致する場合は状態をリセットし、呼び出し前のロック状態を保って画像をラスター層に描画する。
  - 根拠: [public/studio.js:L655-L664](../../public/studio.js#L655-L664), [public/studio.js:L658-L660](../../public/studio.js#L658-L660)
- **Studio ロック**: lock(value) は value が真の場合に finish() を呼び、開いているダイアログを閉じた後、ロック状態を value に設定して描画と同期を行う。
  - 根拠: [public/studio.js:L665-L673](../../public/studio.js#L665-L673)

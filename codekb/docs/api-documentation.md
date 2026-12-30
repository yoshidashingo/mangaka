# API

## 外部API

- **Gemini API**: Geminiテーマ生成は `gemini-2.5-flash:generateContent` を呼び出し、APIキーをURLのquery parameterに付ける。リクエストではJSON形式を要求し、応答から `title` と配列の `prompts4` を持つ候補をテーマに適用する。
  - 根拠: [demo/practice.html:L3669-L3695](../../demo/practice.html#L3669-L3695), [reference/mangaka\_ni\_narou.html:L3659-L3669](../../reference/mangaka_ni_narou.html#L3659-L3669), [reference/mangaka\_ni\_narou.html:L3671-L3678](../../reference/mangaka_ni_narou.html#L3671-L3678)
- **ブラウザーAPI**: 上映コードはWeb Audio APIの音声コンテキストをユーザー操作後に再開する。
  - 根拠: [public/screening.js:L109-L116](../../public/screening.js#L109-L116), [public/screening.js:L118-L125](../../public/screening.js#L118-L125)

## 内部API

- **window.mangaParts**: `window.mangaParts` は `stamps` と、パーツ生成・境界計算・描画・効果線描画の各関数を公開する。
  - 根拠: [public/parts.js:L2](../../public/parts.js#L2), [public/parts.js:L334](../../public/parts.js#L334)
- **createScreening**: `window.createScreening(...)` は `render`、`clear`、`saving` getter、`busy(value)` を返す。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L496](../../public/screening.js#L496)
- **createStudio**: `public/studio.js` には `draft()` と `lock(value)` のメソッド宣言がある。
  - 根拠: [public/studio.js:L557-L583](../../public/studio.js#L557-L583), [public/studio.js:L584-L599](../../public/studio.js#L584-L599)
- **画面イベントから呼ぶ関数**: HTMLイベントハンドラーからJavaScript関数を直接呼び出す。例として `launchInstantFullDemo()`、`setDrawTool('select')`、`submitCustomDanmaku(event)` がある。
  - 根拠: [demo/practice.html:L1465](../../demo/practice.html#L1465), [demo/practice.html:L1625-L1632](../../demo/practice.html#L1625-L1632), [demo/practice.html:L1779-L1782](../../demo/practice.html#L1779-L1782)
- **ルームAPIの呼び出し方式**: クライアントのAPI呼び出しはbodyがある場合にPOST、ない場合にGETを使い、認証情報がある場合はBearerトークンをAuthorizationヘッダーに設定する。
  - 根拠: [public/app.js:L184-L190](../../public/app.js#L184-L190), [public/app.js:L184-L190](../../public/app.js#L184-L190)
- **タブ同期メッセージ契約**: タブ同期メッセージの送信データには `playerCount` が含まれ、受信側には `lobby_update` の種別判定がある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3755-L3767](../../reference/mangaka_ni_narou.html#L3755-L3767), [reference/mangaka\_ni\_narou.html:L3770-L3782](../../reference/mangaka_ni_narou.html#L3770-L3782)
- **createStudio**: createStudioが返す操作オブジェクトは `reset`、`draft`、`restore`、`revision` getter、`load`、`lock`、`png`、`finishPng` を公開する。
  - 根拠: [public/studio.js:L557-L599](../../public/studio.js#L557-L599)
- **createScreening**: createScreeningは `load`、`reveal`、`resume`、`notice`、`now`、`like`、`protect` のコールバックと、省略可能な `exits` 配列を受け取る。`exits` は操作欄に追加される。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L74-L78](../../public/screening.js#L74-L78)

## エンドポイント

- **ルーム作成と参加**: クライアントはルームURLを `base + '/' + encodeURIComponent(room)` で組み立てる。招待ルームでは末尾に `/join` を付け、番号参加では `/api/number`、それ以外では `base` を使う。`base` は `/api/rooms`。
  - 根拠: [public/app.js:L151-L163](../../public/app.js#L151-L163), [public/app.js:L153-L154](../../public/app.js#L153-L154), [public/app.js:L691-L701](../../public/app.js#L691-L701)
- **下書き・自動提出エンドポイント**: 作画中の下書きは `path()+'/draft'` に `game`、`round`、`seq`、`png` を送り、自動提出は `path()+'/auto'` に `game`、`round`、`png`、`untouched` を送る。bodyを伴うAPI呼び出しはPOSTになる。
  - 根拠: [public/app.js:L289-L304](../../public/app.js#L289-L304), [public/app.js:L314-L327](../../public/app.js#L314-L327), [public/app.js:L184-L190](../../public/app.js#L184-L190)
- **仕様書に記載されたエンドポイント**: `docs/knowledge/online.md` には `GET /api/health`、`POST /api/rooms`、`POST /api/rooms/{room}/join`、状態取得、`POST /theme`、`POST /start` が記載されている。この資料はIssue \#1当初の3人限定版の記録であり、最新ルーム仕様は `zoom-trial.md` が優先される。
  - 根拠: [docs/knowledge/online.md:L44-L48](../../docs/knowledge/online.md#L44-L48), [docs/knowledge/online.md:L47-L48](../../docs/knowledge/online.md#L47-L48), [docs/knowledge/online.md:L48](../../docs/knowledge/online.md#L48), [docs/knowledge/README.md:L3](../../docs/knowledge/README.md#L3)

## 契約

- **パネル記録のフィールド**: パネル記録は `authorName`、`imageDataUrl`、`finished` を使う。
  - 根拠: [demo/practice.html:L3455-L3459](../../demo/practice.html#L3455-L3459), [demo/practice.html:L3479-L3484](../../demo/practice.html#L3479-L3484)
- **原稿画像のサイズ**: 編集紙Canvasは800×600で、`load(image)` は画像サイズが紙と一致しない場合にエラーを投げる。上映パネルも800×600の画像だけを有効とする。
  - 根拠: [public/studio.js:L40](../../public/studio.js#L40), [public/studio.js:L574-L576](../../public/studio.js#L574-L576), [public/screening.js:L343](../../public/screening.js#L343)
- **認証とレスポンス**: `Room` は `Bearer ` と座席トークンを照合する。JSONレスポンスには `Cache-Control: no-store` とサーバー時刻ヘッダーが付く。
  - 根拠: [src/worker.js:L466-L468](../../src/worker.js#L466-L468), [src/worker.js:L117-L123](../../src/worker.js#L117-L123)
- **ルームAPIの契約**: オンライン仕様では、状態変更のたびに `version` を増やして返す。
  - 根拠: [docs/knowledge/online.md:L48](../../docs/knowledge/online.md#L48)
- **HTTPエラーの表示**: APIクライアントは429に「しばらく待ってからお試しください。」という表示用メッセージを対応付ける。
  - 根拠: [public/app.js:L198-L205](../../public/app.js#L198-L205)

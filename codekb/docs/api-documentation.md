# API

## 外部API

- **Geminiテーマ生成API**: `reference/mangaka_ni_narou.html` からGoogle Generative Language APIの `gemini-2.5-flash:generateContent` へPOSTし、JSON形式を要求します。APIキーは入力欄から取得してURLの `key` クエリに含めます。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3648-L3669](../../reference/mangaka_ni_narou.html#L3648-L3669), [reference/mangaka\_ni\_narou.html:L3649-L3664](../../reference/mangaka_ni_narou.html#L3649-L3664), [reference/mangaka\_ni\_narou.html:L3648-L3688](../../reference/mangaka_ni_narou.html#L3648-L3688)

## 内部API

- **ブラウザーAPIクライアント**: `public/app.js` のAPIクライアントは、リクエスト本文の有無に応じてPOSTまたはGETを選び、JSON文字列化した本文を設定します。
  - 根拠: [public/app.js:L37-L43](../../public/app.js#L37-L43)
- **画面イベント**: 画面のinline onclickからゲーム操作関数を呼び出します。タイトル画面では `goToLobby()`、作画画面では `submitCurrentPanel()` を呼びます。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1502-L1504](../../reference/mangaka_ni_narou.html#L1502-L1504), [reference/mangaka\_ni\_narou.html:L1732-L1734](../../reference/mangaka_ni_narou.html#L1732-L1734)

## エンドポイント

- **ヘルス確認**: `GET /api/health` は200を返すエンドポイントとして記載されています。
  - 根拠: [docs/knowledge/online.md:L43-L45](../../docs/knowledge/online.md#L43-L45)
- **ルームAPI呼び出し**: クライアントは `/api/rooms` を基点にルームを作成・参加し、ルームIDに続けて `/draft` と `/auto` を呼び出します。
  - 根拠: [public/app.js:L14-L15](../../public/app.js#L14-L15), [public/app.js:L126-L127](../../public/app.js#L126-L127), [public/app.js:L149-L150](../../public/app.js#L149-L150), [public/app.js:L344-L366](../../public/app.js#L344-L366)
- **テスト対象のパス**: ルームAPIのテストは `/api/rooms`、`/api/rooms/{room}` と、ルーム配下の `/join`、`/ready`、`/start`、`/length`、`/theme`、`/submit`、`/reveal`、`/panel/{index}`、`/continue`、`/end` を対象にしています。これらはテストで使われるパスです。
  - 根拠: [test/room.test.mjs:L9-L37](../../test/room.test.mjs#L9-L37), [test/room.test.mjs:L234-L257](../../test/room.test.mjs#L234-L257), [test/room.test.mjs:L285-L357](../../test/room.test.mjs#L285-L357), [test/room.test.mjs:L192-L203](../../test/room.test.mjs#L192-L203)
- **HTTPメソッド**: ルームAPIでは、状態・パネル画像・下書きの取得にGET、それ以外のルーム操作にPOSTを使います。ルートに合わないHTTPメソッドには405を返します。
  - 根拠: [src/worker.js:L151-L152](../../src/worker.js#L151-L152)

## 契約

- **オンライン版の受入仕様**: オンライン版の受入仕様は、座席のBearer認証による状態取得と、更新ごとに増加する `version` の返却を定めています。また、開始時には各参加者へ本人の担当指示だけを返すことを求めています。
  - 根拠: [docs/knowledge/online.md:L47-L49](../../docs/knowledge/online.md#L47-L49), [docs/knowledge/online.md:L33-L37](../../docs/knowledge/online.md#L33-L37)
- **Workerの認証と本文上限**: Workerは `Authorization` のBearerトークンと席のトークンを照合します。POST本文の上限は操作に応じて4096バイトまたは1,400,000バイトです。
  - 根拠: [src/worker.js:L205-L209](../../src/worker.js#L205-L209), [src/worker.js:L217-L245](../../src/worker.js#L217-L245)
- **ルームAPIテストの契約**: ルームAPIテストのHTTPヘルパーは、トークンがある場合にBearer認証ヘッダーを付けます。テストは作成・参加応答の `room`、`token`、`invite` の文字列型と、トークンの長さが24以上であることを確認します。
  - 根拠: [test/room.test.mjs:L10-L16](../../test/room.test.mjs#L10-L16), [test/room.test.mjs:L27-L37](../../test/room.test.mjs#L27-L37)
- **公開ビュー**: 認証済みの状態取得では、ゲーム番号、参加者、席、テーマ、コマ数、フェーズ、ラウンド、提出状況、公開済みコマなどを返します。作画中は担当ロールと指示を含み、上映完了後は指示一覧を含みます。
  - 根拠: [src/worker.js:L243-L253](../../src/worker.js#L243-L253), [src/worker.js:L434-L453](../../src/worker.js#L434-L453)
- **下書き取得**: 下書き取得はBearerトークンで特定した席ごとに行われ、ゲーム番号とラウンドが現在の状態に一致し、その席が作画中かつ未提出で下書きが保存済みの場合に、その席の担当コマ画像を返します。
  - 根拠: [src/worker.js:L243-L245](../../src/worker.js#L243-L245), [src/worker.js:L254-L259](../../src/worker.js#L254-L259), [src/worker.js:L409-L411](../../src/worker.js#L409-L411)

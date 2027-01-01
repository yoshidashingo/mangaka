# API

## 外部API

- **Gemini API（デモ）**: `demo/practice.html`の`generateDynamicTheme`はキーワードとAPIキーを読み、Google Generative Language APIの`gemini-2.5-flash:generateContent`へPOSTします。プロンプトはJSON形式のテーマデータを求めます。
  - 根拠: [demo/practice.html:L3669-L3689](../../demo/practice.html#L3669-L3689), [demo/practice.html:L3680-L3695](../../demo/practice.html#L3680-L3695)
- **Gemini応答形式**: `reference/mangaka_ni_narou.html`のテーマ生成では、Google Generative Language APIへPOSTし、JSON形式の応答を指定して返却テキストをJSONとして解析します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3663-L3669](../../reference/mangaka_ni_narou.html#L3663-L3669), [reference/mangaka\_ni\_narou.html:L3671-L3675](../../reference/mangaka_ni_narou.html#L3671-L3675)

## 内部API

- **Worker内部API**: WorkerとRoomの間では、`https://internal/`配下へPOSTし、`X-Number-Join: 1`を付けます。Room側の内部ルーティングには`quota`、`list`、`lookup`、`reserve`のパスがあります。
  - 根拠: [src/worker.js:L171-L179](../../src/worker.js#L171-L179), [src/worker.js:L370-L385](../../src/worker.js#L370-L385)
- **上映コンポーネントAPI**: `window.createScreening(container, options)`は`load`、`reveal`、`resume`、`notice`、`now`、`like`、`protect`のコールバックと`exits`を受け取り、`render`、`clear`、`saving` getter、`busy(value)`を返します。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L508](../../public/screening.js#L508)
- **漫画パーツAPI**: `window.mangaParts`は`stamps`、`create(kind, text, x, y)`、`bounds`、`draw`、`effect`を公開します。
  - 根拠: [public/parts.js:L32-L36](../../public/parts.js#L32-L36), [public/parts.js:L334](../../public/parts.js#L334)
- **上映処理の接続**: `public/app.js`は`createScreening`に、部屋APIからのコマ画像取得、保存中の保護、リアクション、公開、続行の処理をコールバックとして渡します。
  - 根拠: [public/app.js:L172-L179](../../public/app.js#L172-L179)
- **ライブ同期イベント**: `broadcastSyncState`はライブ絵文字に`live_emoji`と`{ emoji }`、弾幕コメントに`live_danmaku`と`{ text }`を渡して呼び出されます。
  - 根拠: [demo/practice.html:L3037-L3046](../../demo/practice.html#L3037-L3046), [demo/practice.html:L3048-L3068](../../demo/practice.html#L3048-L3068)
- **スタジオの下書きと画像**: `createStudio`の`draft()`は編集中またはロック中なら`null`を返し、`load(image)`は画像寸法が原稿キャンバスと異なる場合に例外を投げます。
  - 根拠: [public/studio.js:L641-L644](../../public/studio.js#L641-L644), [public/studio.js:L655-L663](../../public/studio.js#L655-L663)
- **漫画パーツAPIの効果描画**: 漫画パーツAPIの effect(ctx, mode, x, y, color) は、xとyの既定値をキャンバス中央、colorの既定値を黒にする。modeがnoneなら描画せず、speedは放射状のグラデーションを使った横線、focusは三角形の放射線を描く。
  - 根拠: [public/parts.js:L4](../../public/parts.js#L4), [public/parts.js:L291-L331](../../public/parts.js#L291-L331)
- **スタジオ内部API**: `createStudio()` が返す内部APIでは、`restore(image, draft)` が画像を読み込んで `draft.items` と `draft.effect` を復元し、`revision` を増やします。`revision` getter は現在の値を返します。`lock(value)` は `true` のとき進行中の操作を確定してダイアログを閉じ、ロック状態を更新して再描画・同期します。`png()` はPNGデータURLを返し、`finishPng()` は操作を確定してからPNGデータURLを返します。
  - 根拠: [public/studio.js:L639-L654](../../public/studio.js#L639-L654), [public/studio.js:L665-L679](../../public/studio.js#L665-L679)
- **Room内部のassignとsummary**: Roomの内部`/assign`ルートは部屋の番号を保存し、`/summary`ルートは公開中のロビーについて番号、参加人数、経過時間を返します。
  - 根拠: [src/worker.js:L374-L380](../../src/worker.js#L374-L380), [src/worker.js:L382-L385](../../src/worker.js#L382-L385)

## エンドポイント

- **APIルート一覧**: デプロイ資料はAPIのルート群として`/api/health`、`/api/open`、`/api/number`、および`/api/rooms`以下を挙げています。
  - 根拠: [docs/deployment.md:L20](../../docs/deployment.md#L20)
- **Room APIルート**: Workerのルートパターンは`/api/rooms`と、64桁の小文字16進room IDを含むパスを認識します。room操作には`join`、`leave`、`theme`、`ready`、`start`、`submit`などがあり、`panel/0`から`panel/5`までを含みます。ルート判定では`read`が真ならGET、そうでなければPOSTを要求します。
  - 根拠: [src/worker.js:L116-L117](../../src/worker.js#L116-L117), [src/worker.js:L273-L274](../../src/worker.js#L273-L274)

## 契約

- **クライアントHTTP契約**: クライアントの`api`関数はJSON用ヘッダーと`X-Mangaka-Credits: 1`を付け、認証情報がある場合はBearerトークンを送ります。本文がある操作をPOST、ない操作をGETとして送信し、キャッシュを無効化してタイムアウトを設定します。
  - 根拠: [public/app.js:L200-L221](../../public/app.js#L200-L221)
- **Room認証とPOSTサイズ**: パネル書き込みのPOST bodyは最大1,400,000バイト、それ以外のPOST bodyは最大4096バイトとして読み込まれます。Authorizationヘッダーに対応する座席が見つからない場合は401を返します。
  - 根拠: [src/worker.js:L389-L395](../../src/worker.js#L389-L395), [src/worker.js:L466-L468](../../src/worker.js#L466-L468)
- **JSON応答ヘッダー**: 共通JSON応答には`Cache-Control: no-store`と、現在時刻を文字列化した`X-Server-Time`ヘッダーが付きます。
  - 根拠: [src/worker.js:L117-L118](../../src/worker.js#L117-L118)
- **期限切れ応答の扱い**: クライアントはHTTP 409と応答JSONの`code`が`ROOM_EXPIRING`の場合、部屋の期限に関するエラーとして扱います。
  - 根拠: [public/app.js:L212-L221](../../public/app.js#L212-L221)

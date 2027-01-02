# API

## 外部API

- **Geminiのお題生成**: デモと参照HTMLは、入力されたAPIキーがある場合にGemini 2.5 FlashのgenerateContentへJSON形式のお題を要求する。キーがない場合やAPI処理が失敗した場合は内蔵のお題生成を使う。
  - 根拠: [demo/practice.html:L3669-L3707](../../demo/practice.html#L3669-L3707), [demo/practice.html:L3710-L3717](../../demo/practice.html#L3710-L3717), [reference/mangaka\_ni\_narou.html:L3648-L3686](../../reference/mangaka_ni_narou.html#L3648-L3686), [reference/mangaka\_ni\_narou.html:L3689-L3696](../../reference/mangaka_ni_narou.html#L3689-L3696)

## 内部API

- **createScreening**: window.createScreening(container, callbacks)はload、reveal、resume、notice、now、likeなどを受け取り、render、clear、saving、busyを公開する。
  - 根拠: [public/screening.js:L1-L2](../../public/screening.js#L1-L2), [public/screening.js:L508-L509](../../public/screening.js#L508-L509)
- **createStudio**: window.createStudio(container)はreset、draft、restore、revision、load、lock、png、finishPngを公開する。loadは画像サイズが原稿と異なる場合に例外を投げる。
  - 根拠: [public/studio.js:L2](../../public/studio.js#L2), [public/studio.js:L639-L656](../../public/studio.js#L639-L656), [public/studio.js:L665-L680](../../public/studio.js#L665-L680)
- **ライブ反応の同期呼び出し**: デモの絵文字反応はローカルの演出を生成し、live\_emojiイベントにemojiを渡して同期関数を呼ぶ。弾幕コメントはtextContentで表示し、既定ではlive\_danmakuイベントにtextを渡す。
  - 根拠: [demo/practice.html:L3037-L3067](../../demo/practice.html#L3037-L3067)

## エンドポイント

- **外部HTTP API**: GET /api/healthはリリースとデプロイ版を返す。GET /api/open、POST /api/number、POST /api/roomsはゲートウェイを通り、部屋ID配下の状態・画像取得はGET、操作はPOSTで処理される。
  - 根拠: [src/worker.js:L260-L274](../../src/worker.js#L260-L274), [src/worker.js:L113-L116](../../src/worker.js#L113-L116)
- **クライアントのルーム操作**: クライアントは/api/roomsを基点にルーム作成・参加・状態取得を行い、ルーム単位のdraft、auto、submit、theme、ready、startなどの操作を呼び出す。番号参加には/api/numberを使う。
  - 根拠: [public/app.js:L183-L184](../../public/app.js#L183-L184), [public/app.js:L215-L221](../../public/app.js#L215-L221), [public/app.js:L320-L335](../../public/app.js#L320-L335), [public/app.js:L345-L358](../../public/app.js#L345-L358), [public/app.js:L687-L695](../../public/app.js#L687-L695), [public/app.js:L751-L765](../../public/app.js#L751-L765), [public/app.js:L774-L789](../../public/app.js#L774-L789), [public/app.js:L811-L835](../../public/app.js#L811-L835)

## 契約

- **HTTPクライアント**: app.jsのapi関数はJSON要求とX-Mangaka-Creditsヘッダーを送り、認証情報がある場合はBearerトークンを付ける。HTTPエラーを画面向けメッセージに変換し、401またはルーム取得時の404ではルームを閉じる。
  - 根拠: [public/app.js:L215-L236](../../public/app.js#L215-L236)
- **参加と認証**: 部屋作成には16文字以内の名前が必要で、招待情報と座席トークンが返る。参加には招待情報または内部経由で照合された8桁の部屋番号が必要で、その後の通常操作はBearerトークンで座席を認証する。
  - 根拠: [src/worker.js:L193-L202](../../src/worker.js#L193-L202), [src/worker.js:L402-L434](../../src/worker.js#L402-L434), [src/worker.js:L466-L468](../../src/worker.js#L466-L468)
- **画像と下書き**: 画像書き込みはdata URL形式のPNGを受け付け、800×600、デコード後1 MiB以下、チャンクのCRCなどを検査する。下書きには座席ごとに増加する連番が必要で、自動提出時に未着手なら保存済み下書きを保持する。
  - 根拠: [src/worker.js:L716-L745](../../src/worker.js#L716-L745), [src/worker.js:L885-L910](../../src/worker.js#L885-L910)
- **閲覧範囲と再試行**: 読み合わせ中と作画中の状態には本人の指示を含め、上映中は公開済みコマの指示を含める。コマ画像は上映中の公開済みで空白でないものを取得でき、作画中は条件を満たす本人の下書き画像も取得できる。席の引き継ぎは同じキーと試行IDによる再送を一定時間受け付ける。
  - 根拠: [src/worker.js:L835-L850](../../src/worker.js#L835-L850), [src/worker.js:L500-L511](../../src/worker.js#L500-L511), [src/worker.js:L442-L454](../../src/worker.js#L442-L454)
- **コマ割り計画**: panelOptionsは2人に4・6コマ、3人に6・3コマ、4人に4コマを提示する。planPanelsは人数とコマ数の組み合わせ、および空でない一意な座席IDを検証し、全ラウンドで席順を維持した計画を返す。
  - 根拠: [src/panel-plan.mjs:L1-L7](../../src/panel-plan.mjs#L1-L7), [src/panel-plan.mjs:L9-L33](../../src/panel-plan.mjs#L9-L33)
- **デモのタブ間同期**: デモの別タブモードはルームコードを名前に含むBroadcastChannelを使用し、ロビー更新、開始、コマ提出、リアクション、上映進行をメッセージ種別で処理する。
  - 根拠: [demo/practice.html:L3767-L3788](../../demo/practice.html#L3767-L3788), [demo/practice.html:L3791-L3831](../../demo/practice.html#L3791-L3831)
- **プリセットお題**: プリセットお題はID、サムネイルキー、アイコン、タイトル、説明と、3・4・6コマ用の指示配列を持つ。
  - 根拠: [demo/practice.html:L1989-L2015](../../demo/practice.html#L1989-L2015), [reference/mangaka\_ni\_narou.html:L1988-L2014](../../reference/mangaka_ni_narou.html#L1988-L2014)
- **漫画パーツの初期値**: 漫画パーツのcreate(kind, text, x, y)はscale 1、横書き、しっぽなしを初期値とする。normalとthoughtのしっぽはblになり、sfxは初期テキストをartとして保持する。
  - 根拠: [public/parts.js:L6](../../public/parts.js#L6), [public/parts.js:L32-L37](../../public/parts.js#L32-L37)
- **リアクション互換**: 上映画面は旧形式のlikesと新形式のreactionsを参照し、旧形式では「👍」だけを表示する。自分が反応済みの場合やロック中はボタンを無効化する。
  - 根拠: [public/screening.js:L70-L84](../../public/screening.js#L70-L84)
- **文字入力の制約**: 吹き出しなどの入力欄は最大40文字で必須。送信時は前後の空白を取り除き、空文字なら反映せず入力欄にフォーカスする。
  - 根拠: [public/studio.js:L86-L95](../../public/studio.js#L86-L95), [public/studio.js:L376-L383](../../public/studio.js#L376-L383)
- **上映画像の取得と欠損**: 上映画像の取得に失敗すると再読込ボタンを表示する。デコードに失敗した画像や800×600でない画像は欠損として扱い、他のコマとともに保存できるようにする。
  - 根拠: [public/screening.js:L190-L197](../../public/screening.js#L190-L197), [public/screening.js:L346-L375](../../public/screening.js#L346-L375), [public/screening.js:L446-L447](../../public/screening.js#L446-L447), [public/screening.js:L472-L490](../../public/screening.js#L472-L490)
- **作画の下書き**: createStudioが返すdraft()は、操作中またはロック中はnullを返し、それ以外はラスタ画像のデータURL、パーツ、効果を含むオブジェクトを返す。
  - 根拠: [public/studio.js:L638-L644](../../public/studio.js#L638-L644)
- **ゲートウェイの回数制限**: ゲートウェイは接続元IPと操作種別ごとに直近1分間の回数を制限し、部屋作成は10回、番号検索は20回、一覧取得は12回に達すると429を返す。一覧が無効の場合は制限の確認前に空の一覧を返す。
  - 根拠: [src/worker.js:L174-L184](../../src/worker.js#L174-L184), [src/worker.js:L212-L222](../../src/worker.js#L212-L222)
- **POST本文の上限**: ルーム操作のPOST本文の上限は、submit・draft・autoでは1,400,000バイト、それ以外では4096バイトである。
  - 根拠: [src/worker.js:L387-L394](../../src/worker.js#L387-L394), [src/worker.js:L869-L877](../../src/worker.js#L869-L877)

# アーキテクチャ

## 構成

- オンライン版はCloudflare Workersがpublic/の配信とAPIを担当し、1ルームに1つのSQLite Durable Object（Room）を使う。
  - 根拠: [docs/deployment.md:L8-L10](../../docs/deployment.md#L8-L10)
- demo/practice.htmlには画面のHTML、CSS、JavaScriptが含まれている。
  - 根拠: [demo/practice.html:L6-L1407](../../demo/practice.html#L6-L1407), [demo/practice.html:L1408-L1957](../../demo/practice.html#L1408-L1957)

## コンポーネントの関係

- Wrangler設定はWorkerの入口をsrc/worker.jsに指定し、ROOMバインディングをRoomクラスに割り当てる。図は設定からWorkerの入口とROOMへの指定、およびROOMとRoomクラスの対応を示す。
  - 根拠: [wrangler.jsonc:L2-L8](../../wrangler.jsonc#L2-L8), [wrangler.jsonc:L9-L12](../../wrangler.jsonc#L9-L12)

```mermaid
flowchart LR
  config["wrangler.jsonc"]
  entry["Worker entry"]
  binding["ROOM"]
  room["Room"]
  config --> entry
  config --> binding
  binding --> room
```

- src/worker.jsにはgatewayとdirectoryRequestの関数があり、Roomクラスをexportする。
  - 根拠: [src/worker.js:L174-L210](../../src/worker.js#L174-L210), [src/worker.js:L212-L242](../../src/worker.js#L212-L242), [src/worker.js:L293-L320](../../src/worker.js#L293-L320)
- public/index.htmlはink.js、parts.js、studio.js、screening.js、qr.jsを読み込んでからapp.jsを読み込む。app.jsはcreateStudioとcreateScreeningを呼び出す。
  - 根拠: [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/app.js:L171-L179](../../public/app.js#L171-L179)
- wrangler.jsonc では workers.dev と preview URL を無効にしています。
  - 根拠: [wrangler.jsonc:L4-L5](../../wrangler.jsonc#L4-L5)
- wrangler.jsonc の compatibility\_date は 2026-09-01 です。
  - 根拠: [wrangler.jsonc:L6](../../wrangler.jsonc#L6)
- wrangler.jsonc は VERSION バインディングで version\_metadata を設定しています。
  - 根拠: [wrangler.jsonc:L7](../../wrangler.jsonc#L7)

## データの流れ

- app.jsはapi(path())の応答をJSONとして読み、renderで画面を更新する。reading中はreadUntilに合わせて次のポーリングを予約する。
  - 根拠: [public/app.js:L645-L660](../../public/app.js#L645-L660)
- rememberLayerは作画データをローカルに書き込み、newSheetはゲーム、ラウンド、期限、連番の条件を照合してローカルデータを復元候補にする。
  - 根拠: [public/app.js:L75-L83](../../public/app.js#L75-L83), [public/app.js:L251-L263](../../public/app.js#L251-L263)
- RoomはroomテーブルにJSON文字列で部屋状態を保存し、パネル画像は別のpanelsテーブルに保持する。
  - 根拠: [src/worker.js:L317-L320](../../src/worker.js#L317-L320), [src/worker.js:L408-L415](../../src/worker.js#L408-L415), [src/worker.js:L737-L739](../../src/worker.js#L737-L739)
- 提出画像はpanelsテーブルにPNGとして保存され、画像取得の応答にはimage/pngが指定される。
  - 根拠: [src/worker.js:L716-L745](../../src/worker.js#L716-L745), [src/worker.js:L362-L367](../../src/worker.js#L362-L367)
- 上映では公開済みのパネルを順に要求する。取得例外時は再読込ボタンを表示し、画像のデコードに失敗した場合は欠落として扱って続行する。
  - 根拠: [public/screening.js:L412-L425](../../public/screening.js#L412-L425), [public/screening.js:L180-L196](../../public/screening.js#L180-L196), [public/screening.js:L346-L359](../../public/screening.js#L346-L359), [public/screening.js:L360-L375](../../public/screening.js#L360-L375)
- 描画更新時にラスターレイヤーを表示キャンバスへ転写し、PNG出力では表示キャンバスをimage/pngのデータURLにする。
  - 根拠: [public/studio.js:L207-L212](../../public/studio.js#L207-L212), [public/studio.js:L676-L679](../../public/studio.js#L676-L679)
- `newSheet(s)`はローカル下書きを復元候補にする際、ゲーム、ラウンド、期限が現在の状態と一致し、ローカルの連番がサーバーの連番以上で、締切前であることを確認します。
  - 根拠: [public/app.js:L251-L255](../../public/app.js#L251-L255)

## 主な業務処理の流れ

- `app.js`は`createScreening`の呼び出しで、時刻取得・パネル読込・保存保護・リアクション・公開・再開・通知の関数と退出要素を渡します。図はこの受け渡しを示します。
  - 根拠: [public/app.js:L172-L179](../../public/app.js#L172-L179)

```mermaid
flowchart LR
  A[app.js]
  B[createScreening]
  A -->|関数と退出要素| B
```

- 編集画面ではボタン操作でタブやツール、編集操作を切り替え、キャンバスのポインター入力で描画や選択パーツの移動と拡縮などを処理する。
  - 根拠: [public/studio.js:L466-L485](../../public/studio.js#L466-L485), [public/studio.js:L535-L549](../../public/studio.js#L535-L549), [public/studio.js:L567-L603](../../public/studio.js#L567-L603)
- 上映コンポーネントは読み込み、公開、再開、通知、時刻、リアクション、保護の処理を呼び出し元から受け取り、任意の退出操作も受け取る。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2)
- 上映ステージはwindow.mangaPartsが利用可能なら、漫画パーツAPIで「ドン\!\!」のCanvas効果を描く。
  - 根拠: [public/screening.js:L206-L216](../../public/screening.js#L206-L216)
- reference HTMLのタブ同期は、ルームコードを含む名前のBroadcastChannelを使います。ロビー更新、ゲーム開始、コマ提出、公開ステップを配信し、受信側は各状態を反映します。受信側はライブ絵文字と弾幕のメッセージも処理します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3753](../../reference/mangaka_ni_narou.html#L3746-L3753), [reference/mangaka\_ni\_narou.html:L3755-L3767](../../reference/mangaka_ni_narou.html#L3755-L3767), [reference/mangaka\_ni\_narou.html:L3546-L3549](../../reference/mangaka_ni_narou.html#L3546-L3549), [reference/mangaka\_ni\_narou.html:L3859-L3861](../../reference/mangaka_ni_narou.html#L3859-L3861), [reference/mangaka\_ni\_narou.html:L4164-L4170](../../reference/mangaka_ni_narou.html#L4164-L4170), [reference/mangaka\_ni\_narou.html:L5164](../../reference/mangaka_ni_narou.html#L5164), [reference/mangaka\_ni\_narou.html:L3770-L3811](../../reference/mangaka_ni_narou.html#L3770-L3811)

# アーキテクチャ

## 構成

- 構成ではCloudflare Workersが `public/` の配信とAPIを担当し、1ルームにSQLite Durable Objectの `Room` を1つ使う。オンライン仕様は `wrangler.jsonc` で `src/worker.js` と静的 `public/` を組み合わせると記載する。
  - 根拠: [docs/deployment.md:L8](../../docs/deployment.md#L8), [docs/knowledge/online.md:L43-L45](../../docs/knowledge/online.md#L43-L45)

## コンポーネントの関係

- オンライン経路では `public/index.html` が各ブラウザースクリプトを読み込み、`public/app.js` が `public/studio.js` と `public/screening.js` の生成関数を使う。`public/app.js` はAPI操作を行い、`src/worker.js` は部屋の状態処理を `Room` に転送する。図はこの読み込み・生成・リクエスト経路を示す。
  - 根拠: [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/app.js:L155-L163](../../public/app.js#L155-L163), [public/app.js:L155-L163](../../public/app.js#L155-L163), [src/worker.js:L260-L290](../../src/worker.js#L260-L290), [src/worker.js:L293-L297](../../src/worker.js#L293-L297)

```mermaid
flowchart LR
  index[public/index.html]
  app[public/app.js]
  studio[public/studio.js]
  screening[public/screening.js]
  worker[src/worker.js]
  room[Room]
  index --> app
  app --> studio
  app --> screening
  app --> worker
  worker --> room
```

- `window.mangaParts` に漫画パーツの形状と描画処理が集約され、スタジオ画面と上映画面から利用される。
  - 根拠: [public/parts.js:L1-L2](../../public/parts.js#L1-L2), [public/studio.js:L3](../../public/studio.js#L3), [public/screening.js:L194-L205](../../public/screening.js#L194-L205)
- `demo/practice.html` と `reference/mangaka_ni_narou.html` はHTML文書で、`style`要素と`script`要素を含む。
  - 根拠: [demo/practice.html:L1-L6](../../demo/practice.html#L1-L6), [demo/practice.html:L1951](../../demo/practice.html#L1951), [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1950](../../reference/mangaka_ni_narou.html#L1950)
- デプロイ文書では、Cloudflare Workersが `public/` の静的ファイルとAPIを配信し、1ルームにつきSQLite Durable Objectの `Room` を使う構成としている。
  - 根拠: [docs/deployment.md:L8](../../docs/deployment.md#L8)

## データの流れ

- `draft()` はラスターデータURL、パーツ、効果の状態を返す。`public/app.js` は `pagehide` 時にそのデータを `writeLocal` に渡し、`saveDraft` では `game`、`round`、`seq`、`png` をdraft APIへ送る。
  - 根拠: [public/studio.js:L560-L562](../../public/studio.js#L560-L562), [public/app.js:L65-L73](../../public/app.js#L65-L73), [public/app.js:L289-L311](../../public/app.js#L289-L311)
- Workerはサイズ制限付きでPOST本文を読み、提出PNGを検証してSQLiteの `panels` テーブルへ保存する。公開済み原稿は `image()` からPNGレスポンスで返す。
  - 根拠: [src/worker.js:L389-L395](../../src/worker.js#L389-L395), [src/worker.js:L728-L735](../../src/worker.js#L728-L735), [src/worker.js:L881-L904](../../src/worker.js#L881-L904), [src/worker.js:L507-L512](../../src/worker.js#L507-L512), [src/worker.js:L362-L367](../../src/worker.js#L362-L367)
- 上映画面は `load(index, game)` のBlobから画像を読み込み、デコード成功かつ800×600の場合だけ採用する。サイズ不一致やデコード失敗時は欠落画像として表示し、`load` が例外を投げた場合は再読込UIを表示する。
  - 根拠: [public/screening.js:L334-L346](../../public/screening.js#L334-L346), [public/screening.js:L339-L346](../../public/screening.js#L339-L346), [public/screening.js:L178-L185](../../public/screening.js#L178-L185), [public/screening.js:L347-L360](../../public/screening.js#L347-L360)
- 上映画面は公開済みのコマだけを処理し、空白コマはそのまま表示し、それ以外は画像を取得する。未公開コマの画像は要求しない。
  - 根拠: [public/screening.js:L1](../../public/screening.js#L1), [public/screening.js:L400-L414](../../public/screening.js#L400-L414)
- 本棚に保存する作品レコードはIndexedDBの `works` ストアへ書き込まれ、書き込み失敗時はメモリ内配列へ追加される。
  - 根拠: [reference/mangaka\_ni\_narou.html:L5271-L5287](../../reference/mangaka_ni_narou.html#L5271-L5287), [reference/mangaka\_ni\_narou.html:L5457-L5473](../../reference/mangaka_ni_narou.html#L5457-L5473), [reference/mangaka\_ni\_narou.html:L5457-L5473](../../reference/mangaka_ni_narou.html#L5457-L5473)

## 主な業務処理の流れ

- ルーム状態の取得は `poll()` から行い、画面の状態に応じて定期的に呼び出す。受け取った状態の `version` が現在より新しい場合に反映する。図はクライアントの取得・バージョン判定・定期呼び出しを示す。
  - 根拠: [public/app.js:L629-L645](../../public/app.js#L629-L645), [public/app.js:L552-L559](../../public/app.js#L552-L559), [public/app.js:L671-L679](../../public/app.js#L671-L679)

```mermaid
flowchart LR
  poll[poll]
  request[api path room state]
  version[version check]
  timer[poll timer]
  poll --> request
  request --> version
  timer --> poll
```

- 上映コンポーネントは `reveal` や `like` などのコールバックを受け取る。次のコマの操作は `reveal(state.revealed)` を呼び、リアクション操作は `like(index, icon)` を呼ぶ。図はこの2つの操作経路を示す。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L31](../../public/screening.js#L31), [public/screening.js:L49-L53](../../public/screening.js#L49-L53)

```mermaid
flowchart LR
  next[次のコマ操作]
  reveal[reveal callback]
  reaction[リアクション操作]
  like[like callback]
  next --> reveal
  reaction --> like
```

- Workerは専用名の `ROOM` インスタンスをディレクトリとして使い、内部POSTでクォータ、部屋番号の予約・検索、一覧取得を依頼する。部屋一覧では各部屋の `summary` も問い合わせる。
  - 根拠: [src/worker.js:L165-L183](../../src/worker.js#L165-L183), [src/worker.js:L185-L209](../../src/worker.js#L185-L209), [src/worker.js:L212-L241](../../src/worker.js#L212-L241)

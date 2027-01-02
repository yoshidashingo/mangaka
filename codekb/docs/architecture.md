# アーキテクチャ

## 構成

- wrangler.jsonc は `src/worker.js` を Worker のエントリとして指定し、`public` をアセットの配置先に指定する。
  - 根拠: [wrangler.jsonc:L3](../../wrangler.jsonc#L3), [wrangler.jsonc:L8](../../wrangler.jsonc#L8)
- docs/deployment.md によれば、`demo/` は配備用の許可リストにも静的ファイルにも含まれず、`demo/practice.html` はオンライン配信経路とは別に扱われる。
  - 根拠: [docs/deployment.md:L8-L10](../../docs/deployment.md#L8-L10), [docs/deployment.md:L28](../../docs/deployment.md#L28)
- `demo/practice.html` には style ブロックと、タイトル、ロビー、ブラインド画面のセクションがある。
  - 根拠: [demo/practice.html:L6](../../demo/practice.html#L6), [demo/practice.html:L1452](../../demo/practice.html#L1452), [demo/practice.html:L1516](../../demo/practice.html#L1516), [demo/practice.html:L1584](../../demo/practice.html#L1584)

## コンポーネントの関係

- wrangler.jsonc は `src/worker.js` を Worker エントリ、`public` をアセット配置先に指定し、`ROOM` を `Room` クラスに結び付ける。設定には `Room` の v1 SQLite クラス移行もある。Worker の fetch ハンドラーは HTTP リクエストを部屋ごとの `Room` 処理へ渡し、`Room` は Durable Object のストレージと SQL で状態を扱う。図はこの設定と処理の関係を示す。
  - 根拠: [wrangler.jsonc:L3](../../wrangler.jsonc#L3), [wrangler.jsonc:L8](../../wrangler.jsonc#L8), [wrangler.jsonc:L9-L12](../../wrangler.jsonc#L9-L12), [wrangler.jsonc:L12](../../wrangler.jsonc#L12), [src/worker.js:L260-L290](../../src/worker.js#L260-L290), [src/worker.js:L293-L305](../../src/worker.js#L293-L305)

```mermaid
flowchart LR
Config[Wrangler設定]
Entry[Worker]
Assets[アセット]
Room[Room]
Config --> Entry
Config --> Assets
Config --> Room
Entry --> Room
```

- `public/index.html` は `ink.js` と `app.js` を読み込み、`app.js` は Studio と Screening のファクトリーを呼び出す。
  - 根拠: [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/app.js:L185-L192](../../public/app.js#L185-L192), [public/app.js:L185-L192](../../public/app.js#L185-L192)
- `public/studio.js` は `window.mangaParts` を使い、ラスター、効果、吹き出しや効果音などの項目を可視キャンバスに合成する。
  - 根拠: [public/studio.js:L3](../../public/studio.js#L3), [public/studio.js:L134-L140](../../public/studio.js#L134-L140), [public/studio.js:L182-L212](../../public/studio.js#L182-L212), [public/studio.js:L8](../../public/studio.js#L8), [public/studio.js:L78-L79](../../public/studio.js#L78-L79), [public/studio.js:L364-L384](../../public/studio.js#L364-L384), [public/studio.js:L466-L488](../../public/studio.js#L466-L488), [public/studio.js:L80-L82](../../public/studio.js#L80-L82), [public/studio.js:L489-L491](../../public/studio.js#L489-L491)
- `public/screening.js` は DOM を組み立てて状態を描画し、`public/screening.css` は上映画面の配置や装飾を定義する。
  - 根拠: [public/screening.js:L378-L429](../../public/screening.js#L378-L429), [public/screening.css:L25-L44](../../public/screening.css#L25-L44)
- BGMループは各ステップでリード音用のオシレーターを生成し、フィルターとゲインを通して `bgmBus` に接続する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2331-L2341](../../reference/mangaka_ni_narou.html#L2331-L2341), [reference/mangaka\_ni\_narou.html:L2343-L2357](../../reference/mangaka_ni_narou.html#L2343-L2357)

## データの流れ

- README.md は、各自が描いたコマを順番に上映し、最後に指示を明かして、完成した漫画を1枚の PNG にできる流れを説明する。
  - 根拠: [README.md:L3-L4](../../README.md#L3-L4)
- Studio はラスターを可視キャンバスに描画する。下書きはラスターの Data URL、項目、効果の状態を返し、`png()` は用紙キャンバスを PNG の Data URL にする。
  - 根拠: [public/studio.js:L207-L212](../../public/studio.js#L207-L212), [public/studio.js:L641-L644](../../public/studio.js#L641-L644), [public/studio.js:L674-L679](../../public/studio.js#L674-L679)
- `app.js` は条件に応じて作画下書きを localStorage に記録し、ゲーム・ラウンド・連番と PNG を `/api/rooms/:room/draft` へ送る。復帰時にはローカル下書きを確認し、必要に応じてサーバーから下書きを読み込む。
  - 根拠: [public/app.js:L70-L82](../../public/app.js#L70-L82), [public/app.js:L303-L310](../../public/app.js#L303-L310), [public/app.js:L320-L342](../../public/app.js#L320-L342)
- `Room` はゲーム状態を JSON 化して `room` テーブルに保存し、提出時に受け取った画像データを `panels` テーブルへ保存する。
  - 根拠: [src/worker.js:L317-L320](../../src/worker.js#L317-L320), [src/worker.js:L729-L739](../../src/worker.js#L729-L739)
- PNG 保存では、読み込み済みのカード画像と指示文を Canvas に描画し、生成した Blob をダウンロードリンクに渡す。
  - 根拠: [public/screening.js:L451-L463](../../public/screening.js#L451-L463), [public/screening.js:L472-L490](../../public/screening.js#L472-L490), [public/screening.js:L492-L499](../../public/screening.js#L492-L499)
- public/screening.js の render は、公開済みのコマの範囲だけを処理し、未公開のコマは取得しない。
  - 根拠: [public/screening.js:L412-L425](../../public/screening.js#L412-L425)
- シート画像のアップロード後、分割された各パーツは `activeParts` に設定され、`persistPartToDB` に渡される。コードコメントでは、個別パーツ辞書を IndexedDB に永続化すると説明している。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1982-L1983](../../reference/mangaka_ni_narou.html#L1982-L1983), [reference/mangaka\_ni\_narou.html:L2796-L2805](../../reference/mangaka_ni_narou.html#L2796-L2805), [reference/mangaka\_ni\_narou.html:L2827-L2844](../../reference/mangaka_ni_narou.html#L2827-L2844)

## 主な業務処理の流れ

- `app.js` は `createScreening` に `load` と `reveal` のコールバックを渡し、API 呼び出しへ接続する。Screening はパネル取得時に `load(index, game)`、次へ進む操作で `reveal(state.revealed)` を呼ぶ。図はこの呼び出し経路を示す。
  - 根拠: [public/app.js:L186-L192](../../public/app.js#L186-L192), [public/app.js:L186-L192](../../public/app.js#L186-L192), [public/app.js:L186-L192](../../public/app.js#L186-L192), [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L31](../../public/screening.js#L31), [public/screening.js:L346-L350](../../public/screening.js#L346-L350)

```mermaid
flowchart LR
App[app.js]
Screen[createScreening]
Load[load callback]
Reveal[reveal callback]
API[API]
App --> Screen
Screen --> Load
Screen --> Reveal
Load --> API
Reveal --> API
```

- gateway は先にディレクトリへクォータ確認を送り、部屋作成では番号を予約してから `Room` に作成要求を転送する。番号参加では番号を検索し、対応する `Room` の join 処理へ転送する。
  - 根拠: [src/worker.js:L174-L183](../../src/worker.js#L174-L183), [src/worker.js:L193-L209](../../src/worker.js#L193-L209)
- 参照 HTML はルームコードごとの `BroadcastChannel` を開いて同期メッセージを扱う。README.md によれば、このデモのタブ同期は同じブラウザープロファイル内に限られ、別端末とは通信できない。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3768](../../reference/mangaka_ni_narou.html#L3746-L3768), [reference/mangaka\_ni\_narou.html:L3770-L3811](../../reference/mangaka_ni_narou.html#L3770-L3811), [README.md:L14](../../README.md#L14)

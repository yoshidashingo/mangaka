# アーキテクチャ

## 構成

- 漫画家になろうは、2〜4人が共通のお題と各自への指示をもとに漫画を描くブラウザーゲームである。
  - 根拠: [README.md:L1-L4](../../README.md#L1-L4)
- 配備資料によれば、Cloudflare Workersが静的ファイルとAPIを提供し、ルームごとにSQLite Durable Objectを使用する。
  - 根拠: [docs/deployment.md:L6-L8](../../docs/deployment.md#L6-L8)
- オンライン試遊版はsrcとpublicにあり、参照用デモの保存版はreference/mangaka\_ni\_narou.htmlにある。
  - 根拠: [README.md:L6](../../README.md#L6), [README.md:L12-L16](../../README.md#L12-L16)
- 公開静的ファイルにはCSPなどのセキュリティヘッダーが設定されている。
  - 根拠: [public/\_headers:L1-L5](../../public/_headers#L1-L5)

## コンポーネントの関係

- WorkerはAPIをRoomへ転送し、RoomはSQLiteに状態と画像を保持する。Wrangler設定はROOMバインディングをRoomクラスに結び付ける。
  - 根拠: [src/worker.js:L260-L289](../../src/worker.js#L260-L289), [src/worker.js:L293-L305](../../src/worker.js#L293-L305), [src/worker.js:L405-L410](../../src/worker.js#L405-L410), [wrangler.jsonc:L3-L12](../../wrangler.jsonc#L3-L12)

```mermaid
flowchart LR
  Worker --> Room
  Room --> SQLite
```

- 名前付きROOMインスタンスは部屋番号、公開一覧、アクセス回数制限を管理する。公開一覧は無効で、公開部屋の作成も拒否される。
  - 根拠: [src/worker.js:L165-L184](../../src/worker.js#L165-L184), [src/worker.js:L185-L209](../../src/worker.js#L185-L209), [src/worker.js:L212-L241](../../src/worker.js#L212-L241)
- ブラウザー側のapp.jsは作画スタジオと上映コンポーネントを生成し、上映側にコマの取得や操作のコールバックを渡す。作画スタジオは漫画パーツとインクのコンポーネントを使用する。
  - 根拠: [public/index.html:L6-L14](../../public/index.html#L6-L14), [public/app.js:L183-L193](../../public/app.js#L183-L193), [public/studio.js:L2-L3](../../public/studio.js#L2-L3), [public/studio.js:L182-L187](../../public/studio.js#L182-L187), [public/studio.js:L207-L211](../../public/studio.js#L207-L211)

```mermaid
flowchart LR
  app --> 作画スタジオ
  app --> 上映
  作画スタジオ --> 漫画パーツ
  作画スタジオ --> インク
```

- デモは複数の画面とゲーム進行用の共有stateを持つ。
  - 根拠: [demo/practice.html:L3090-L3118](../../demo/practice.html#L3090-L3118), [demo/practice.html:L3127-L3150](../../demo/practice.html#L3127-L3150)
- Claude CodeのCodeKBコミットフックは、直接のgit commitを検出し、コミット前に候補を検査し、コミット後に状態を確認する。
  - 根拠: [.claude/hooks/codekb.py:L1-L9](../../.claude/hooks/codekb.py#L1-L9), [.claude/hooks/codekb.py:L221-L245](../../.claude/hooks/codekb.py#L221-L245), [.claude/hooks/codekb.py:L263-L275](../../.claude/hooks/codekb.py#L263-L275)
- デモの音響エンジンはBGM・効果音・ペン音のゲインバスをそれぞれコンプレッサーに接続し、コンプレッサーから音声を出力する。
  - 根拠: [demo/practice.html:L2168-L2192](../../demo/practice.html#L2168-L2192)

## データの流れ

- クライアントは編集中の下書きをローカルに保持し、連番付きPNGをサーバーに保存する。締切時はキャンバスを固定して自動提出し、通信失敗時は再試行する。
  - 根拠: [public/app.js:L76-L83](../../public/app.js#L76-L83), [public/app.js:L320-L342](../../public/app.js#L320-L342), [public/app.js:L345-L371](../../public/app.js#L345-L371), [public/app.js:L401-L431](../../public/app.js#L401-L431)
- Workerは開始時にコマの計画を作り、提出または期限経過でラウンドを進め、最後にコマを時間順に公開する。部屋の有効期間は24時間で、期限に達したアラームはストレージを削除する。
  - 根拠: [src/worker.js:L662-L715](../../src/worker.js#L662-L715), [src/worker.js:L478-L489](../../src/worker.js#L478-L489), [src/worker.js:L740-L746](../../src/worker.js#L740-L746), [src/worker.js:L776-L810](../../src/worker.js#L776-L810), [src/worker.js:L113-L115](../../src/worker.js#L113-L115), [src/worker.js:L405-L408](../../src/worker.js#L405-L408), [src/worker.js:L308-L315](../../src/worker.js#L308-L315)
- 上映画面は公開済みコマを処理し、画像を取得してデコードと寸法を検証する。保存時には読み込み済み画像やキャプションをCanvasに合成し、PNGをダウンロードする。
  - 根拠: [public/screening.js:L412-L425](../../public/screening.js#L412-L425), [public/screening.js:L346-L374](../../public/screening.js#L346-L374), [public/screening.js:L446-L460](../../public/screening.js#L446-L460), [public/screening.js:L469-L499](../../public/screening.js#L469-L499)
- デモは画像素材をデータURLとして読み込み、種類に応じて加工したうえで保存する。
  - 根拠: [demo/practice.html:L2797-L2845](../../demo/practice.html#L2797-L2845), [demo/practice.html:L5301-L5317](../../demo/practice.html#L5301-L5317), [demo/practice.html:L5327-L5332](../../demo/practice.html#L5327-L5332)
- 参照HTMLの別タブ同期はルームコードを含むBroadcastChannelでロビー情報や提出コマの画像データURLを送り、受信側の状態と画面を更新する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3767](../../reference/mangaka_ni_narou.html#L3746-L3767), [reference/mangaka\_ni\_narou.html:L3770-L3805](../../reference/mangaka_ni_narou.html#L3770-L3805), [reference/mangaka\_ni\_narou.html:L4164-L4171](../../reference/mangaka_ni_narou.html#L4164-L4171)

## 主な業務処理の流れ

- app.jsはルーム状態をポーリングし、新しいversionを受け取ると画面を更新する。応答のX-Server-Timeからサーバー時刻との差を算出する。
  - 根拠: [public/app.js:L612-L618](../../public/app.js#L612-L618), [public/app.js:L687-L705](../../public/app.js#L687-L705), [public/app.js:L719-L747](../../public/app.js#L719-L747)

```mermaid
sequenceDiagram
  participant app as app.js
  participant room as ルーム
  app->>room: 状態をポーリング
  room-->>app: 状態とサーバー時刻
  app->>app: 新しい状態で画面を更新し時刻差を算出
```

- 上映画面は漫画パーツが利用可能な場合、効果音スタンプを作成し、描画範囲を取得してCanvasに描く。
  - 根拠: [public/screening.js:L206-L217](../../public/screening.js#L206-L217), [public/parts.js:L334-L335](../../public/parts.js#L334-L335)
- 参照HTMLの絵文字反応はローカル演出を生成して同期関数に渡され、コメントも指定された場合に同期される。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3036-L3067](../../reference/mangaka_ni_narou.html#L3036-L3067)
- 旧ドメインでは、席や期限内の下書きなどを保持していると判定されたブラウザーを残し、それ以外を新ドメインへ転送する。
  - 根拠: [public/app.js:L1-L27](../../public/app.js#L1-L27)

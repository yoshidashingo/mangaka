# Cloudflareと類似事例の調査

調査日 2026年12月10日（日本時間）。[同期とお題生成](services.md)の要求に対応します。

## Cloudflareの構成候補

| 要件 | 構成候補と導入条件 |
| --- | --- |
| 1人＋CPU、1台共有、上映、PNG、本棚 | Cloudflare Workers Static AssetsにHTML、JavaScript、CSS等を置く。作画とPNG合成はCanvas、本棚はIndexedDBで動くため、これらの機能はアプリケーションサーバーなしで成立する。配信先のオリジンが変わると既存の本棚は引き継がれない。 [Static Assets](https://developers.cloudflare.com/workers/static-assets/)・[IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) |
| 端末をまたいで同時に作画 | Workerで参加資格を確認し、ルームごとのSQLite-backed Durable Objectに接続する。WebSocket Hibernationで接続を維持し、プロセスのメモリーが破棄されても座席、進行、締切と開示位置をストレージから復元する。 [Use WebSockets](https://developers.cloudflare.com/durable-objects/best-practices/websockets/)・[Durable Objectsの設計ガイド](https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/) |
| 共通締切 | Durable Objectが絶対時刻を記録する。Alarmは少なくとも1回実行されるため、イベントの再試行、再接続、手動提出との競合時にも、コマとラウンドの確定を一度に制限する。 [Alarms](https://developers.cloudflare.com/durable-objects/api/alarms/) |
| 外部AIでお題を生成 | Worker Secretにキーを保持する。参加資格、リクエスト回数、入力長、応答サイズとタイムアウトを制限し、構造化応答の文字数と配列長を検証する。障害時は内蔵のお題を使う。Rate Limiting bindingのカウントは地点ごとの概算なので、全体の厳密な予算枠が必要なら別に管理する。 [Worker Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)・[Rate Limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/#accuracy)・[Gemini構造化出力](https://aistudio.google.com/docs/structured-output) |
| 作品の共有リンクや端末横断保存 | 画像は非公開R2を候補にする。公開条件を満たした画像にだけ期限付きのURLを発行する。D1は利用者の作品一覧など、ルームをまたぐ検索や索引が必要になったときに検討する。 [R2の期限付きURL](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)・[D1](https://developers.cloudflare.com/d1/) |

デモが使用する `gemini-2.5-flash` は、Googleの公式情報では2026年12月1日に廃止され、旧モデル名へのリクエストは `gemini-3.5-flash-lite` にルーティングされます。
製品採用時は利用するモデル、料金、キー方式と応答を再確認します。 [Geminiの変更履歴](https://aistudio.google.com/docs/changelog#12-01-2026)・[APIキーの保護](https://aistudio.google.com/docs/api-key)

## 別端末版で検証する設計

1. ルームコードは招待先の識別に使い、座席と主催者権限は参加資格に結びつける。接続し直しても担当枠を再取得できるようにする。
2. サーバーで `roomId`、`gameId`、状態のバージョン、座席、締切、受理済みのコマ、上映位置を管理する。操作のIDで重複を判定し、再接続のときは最新の状態を返す。
3. 手描きとパーツ編集は端末内で行い、コマの確定時に画像を送る。未公開の指示、画像、閲覧用URLは、認証された参加者に該当する開示段階で返す。通信ログに秘密の指示、原稿、認証情報を含めない。
4. 画像の上限はデモの800×600 PNGで実測し、アプリ側でバイト数と画像寸法を検査する。Durable Objectsの受信WebSocketメッセージ上限は32 MiBで、SQLiteの行、文字列、BLOBには別の上限がある。保持期間と件数を見積もり、進行イベントと画像の送信を分けるか判断する。 [Durable Objectsの上限](https://developers.cloudflare.com/durable-objects/platform/limits/)

## 類似する遊び方の4事例

比較軸はデモの「リレー」「秘密のお題」「同時同期」「上映」「欠席枠の補完」から定めました。

| 事例 | 公式資料で確認した遊び方 | 本作で決めること |
| --- | --- | --- |
| Gartic Phone | 文と絵の伝言のほか、隠して描くSECRET、他者の絵に描き足すCO-OPを案内している。 [公式モード一覧](https://garticphone.com/en/lobby) | 遊び方を選ぶ画面で、誰にどの情報が見えるかを説明する |
| Broken Picturephone | ルームコードと招待があり、直前のページだけを参照して続ける。完成後は主催者が発表を進める。 [公式サイト](https://www.brokenpicturephone.com/) | 上映を進められる参加者と、途中から見始めた場合の表示を決める |
| Telestrations | 各自のスケッチブックを渡し、描画と推測を同時並行で繰り返す。 [The Op Games 製品ページ](https://theop.games/products/telestrations-8-player-the-original-2nd-edition) | 同時作画の区切りと、1台共有の引き渡しを分かるようにする |
| Drawception | 絵を描くか説明を書く担当を非同期で割り当て、スキップや離脱時には担当を待ち行列へ戻す。 [公式FAQ](https://drawception.com/faq/) | 欠席者をいつ待つか、いつCPUで補完し、戻った参加者をどう扱うかを決める |

操作性の受入条件は、自由描画以外のキーボード操作、ドラッグの代替、状態通知を検証対象にします。 [WCAG 2.2 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)・[Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)・[Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

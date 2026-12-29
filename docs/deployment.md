# オンライン試遊版の検証と配信

ルームの仕様と試し方は[オンライン試遊のルーム仕様](knowledge/zoom-trial.md)を参照してください。
公開中の試遊版には、[作画ツール](knowledge/drawing-trial.md)の追加分がまだ入っていません（2026年12月22日時点）。

## 構成

- Cloudflare Workersが `public/` の配信とAPIを担当します。1ルームに1つのSQLite Durable Object（`Room`）を使います。
- `wrangler.jsonc` は `workers_dev` と `preview_urls` を無効にしています。公開中の試遊版は `workers.dev` のURLで配信しているため、**この設定のまま配備すると、そのURLが無効になるおそれがあります。**
- 配信するファイルは `scripts/stage.mjs` の許可リストで固定しています。`public/` のファイルを増減したときは、リストも更新します。

## 検証

Node.js 22.19.0以上が必要です。ブラウザーの試験にはPlaywright用のChromiumも使います。

```sh
npm ci
npx playwright-core install chromium
npm test
MANGAKA_TIMEOUT_TEST=1 node scripts/check-local.mjs
npm run preflight
```

- `npm test` は、コマの割り振り、期限と締切、作画、HTTP通信、複数のブラウザーでの通し、再起動後の復元を確認します。
- `MANGAKA_TIMEOUT_TEST=1` は、作画時間を一時的に9秒にして、自動提出と下書きの回収を確認します。
- `npm run preflight` は、認証情報を渡さずに配備のドライランを行います。

## 配備前の確認

- 配備は承認を得てから行い、直前に現在のバージョンを記録します。
- 作業ツリーから直接配備しません。`scripts/stage.mjs` の許可リストを通した一時コピーで、配備先のアカウントを固定し、`workers_dev: true`、`preview_urls: false` に変えて配備します。この配備用の処理はまだスクリプトになっていません。
- ルーム作成には回数制限がありません。URLを広く共有する前に、制限の要否を決めます。
- 既存の `v1` 以外のマイグレーションを追加するときは、別に承認を得ます。
- 画面右下には、配信中のWorkerのバージョンID(先頭8桁)と、そのバージョンの作成日時(日本時間)が出ます。配備後に、配備コマンドが表示した `Current Version ID` と一致することを確認します。
- 配備後の試遊では、全員がページを読み直し、新しいルームで始めます。
- 実機での筆圧、タッチ、ソフトキーボードの操作を確認します。

## データの扱い

- ペンネーム、座席と招待の資格、原稿、お題をルーム単位で保存します。
- 次の話を始めると前の作品を消し、解散するとルームを消します。
- 作成から24時間後はアクセスを拒否し、Alarmで削除します。
- 開始前であれば、招待URLを知っている人は空席に参加できます。

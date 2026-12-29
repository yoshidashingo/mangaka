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
- 画面右下には、`v0.0.1` のような版の番号だけが出ます。どのビルドかは `/api/health` の `version.id`(WorkerのバージョンID)で識別します。配備後に、`/api/health` の `release` が今回の版の番号と、`version.id` が配備コマンドの `Current Version ID` と一致することを確認します。
- 公開先は `https://mangaka.yuru.games` です。旧URL `mangaka.section-9.workers.dev` は、席や下書きが残る端末を除いて新ドメインへ移します(`public/app.js` の先頭)。新ドメインがHTTPSで遊べないうちは配備しません。
- 旧URLの転送は単独では配信せず、このバージョンの1回の配備にまとめます。ドメインとDNSは Sec9 Works が担当するため、配備の担当と時刻を事前にそろえます。
- 現行の独自ドメイン、routes、bindings を確認するまで、routes は推測で足したり変えたりしません(2026-12-29 時点で未確認)。`custom_domain` の routes があると wrangler はドメインの一覧を置き換え、非対話の実行では既存のDNSレコードも確認なしで上書きします(wrangler 4.173.0)。
- 転送のない版へ rollback すると、旧URLの転送も止まります。新ドメインで作られた席と下書きは新ドメインにだけ残ります。
- 配備後の試遊では、全員がページを読み直し、新しいルームで始めます。
- 実機での筆圧、タッチ、ソフトキーボードの操作を確認します。

## データの扱い

- ペンネーム、座席と招待の資格、原稿、お題をルーム単位で保存します。
- 次の話を始めると前の作品を消し、解散するとルームを消します。
- 作成から24時間後はアクセスを拒否し、Alarmで削除します。
- 開始前であれば、招待URLを知っている人は空席に参加できます。

## 版の番号

番号は人が呼ぶための名前で、ビルドを識別できるのは `version.id` だけです。下の表で両者を対応づけます。

1. 配備前に、表にある番号を使っていないことを確認します。使っていたら `npm version <次の番号> --no-git-tag-version` を実行し、`src/worker.js` の `release` も同じ値にします(修正は末尾、機能追加は中央の数字)。一致はテストで確認します。最初の配備は `0.0.1` のままです。
2. `git status --porcelain` が空のコミットから配備します。
3. 配備後に、番号、コミット、`Current Version ID` を表へ追記します。

| 版 | 配備日 | コミット | Worker Version ID |
| --- | --- | --- | --- |
| 0.0.3 | 2026-12-29 | `cbe8b60c68517fe76d37a7992039cd776159f0e5` | `a12a6dd0-3090-4225-ae54-683de22a6753` |

0.0.3 の戻し先(直前の版)は `a880f110-dedf-4a8f-a305-2a237fa18726` です。戻すときも独自ドメインは外しません。

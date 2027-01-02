# オンライン試遊版の検証と配信

ルームの仕様と試し方は[オンライン試遊のルーム仕様](knowledge/zoom-trial.md)を参照してください。
本番は `https://mangaka.yuru.games` の v0.0.7（コミット `07a410f`）です（2027-01-03 配信時に確認）。[作画ツール](knowledge/drawing-trial.md)の追加分がすべて本番に入っているかは未確認です。

## 構成

- Cloudflare Workersが `public/` の配信とAPIを担当します。1ルームに1つのSQLite Durable Object（`Room`）を使います。
- `wrangler.jsonc` は `workers_dev` と `preview_urls` を無効にしています。公開先は `https://mangaka.yuru.games` で、旧URL `mangaka.section-9.workers.dev` からは `public/app.js` が移動させます。**この設定のまま配備すると、旧URLが無効になり、移動できなくなるおそれがあります。**
- 配信するファイルは `scripts/stage.mjs` の許可リストで固定しています。`public/` のファイルを増減したときは、リストも更新します。

## インフラ構成

`fd774ba` のリポジトリのファイルから確かめた内容です。

| 要素 | 内容 | 根拠 |
| --- | --- | --- |
| Worker | 名前は `mangaka`、入口は `src/worker.js`、`compatibility_date` は `2026-09-01` | `wrangler.jsonc` |
| 静的ファイル | `public/` を配信し、CSPなどの応答ヘッダーは `public/_headers` で指定 | `wrangler.jsonc`、`public/_headers` |
| API | `/api/health`、`/api/open`、`/api/number`、`/api/rooms` 以下 | `src/worker.js` |
| Durable Object | バインディング `ROOM`、クラス `Room`、SQLiteストレージ、マイグレーションは `v1` のみ | `wrangler.jsonc` |
| 版の情報 | `version_metadata` のバインディング `VERSION` を `/api/health` で返す | `wrangler.jsonc`、`src/worker.js` |
| URL設定 | `workers_dev` と `preview_urls` は `false`。routesと独自ドメインの指定はない | `wrangler.jsonc` |

- `Room` クラスは、ルームごとのインスタンスに加え、`mangaka-directory-v1` という名前のインスタンス（参加番号の台帳と回数制限の記録）にも使います（`src/worker.js`）。
- ルーム作成、番号での参加、公開ルーム一覧には、接続元ごとに1分あたりそれぞれ10回、20回、12回の制限があります（`src/worker.js`）。公開ルーム一覧は現在無効です。
- ルームの有効期間は作成から24時間で、Alarmで削除します（`src/worker.js`）。
- 配備のドライランは `scripts/preflight.mjs` と `scripts/stage.mjs` の許可リストを使います。`demo/` は許可リストにも静的ファイルにも含まれません。

本人確認済みの事実（日付のない項目は 2026-12-29 時点）:

- 本番 `https://mangaka.yuru.games` は v0.0.7（コミット `07a410f`）です（2027-01-03 配信時に確認）。
- Workersの本番ビルド自動配信は無効です。
- バインディングは `ROOM` のみで、環境変数はありません。
- ゾーンの Always Use HTTPS は無効です。

未確認:

- 本番の `version_metadata` バインディング `VERSION` の状態（リポジトリの設定には指定があります）。
- 本番の独自ドメインとroutesの設定内容、DNSレコード、TLS証明書の設定。
- ログや監視、アラートの設定。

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
- ルーム作成には、接続元ごとに1分あたり10回の制限があります（`src/worker.js`）。URLを広く共有する前に、この制限で足りるかを決めます。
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
2. 下の「版を上げるときの CodeKB」を済ませ、`git status --porcelain` が空のコミットから配備します。
3. 配備後に、番号、コミット、`Current Version ID` を表へ追記します。

| 版 | 配備日 | コミット | Worker Version ID |
| --- | --- | --- | --- |
| 0.0.3 | 2026-12-29 | `cbe8b60c68517fe76d37a7992039cd776159f0e5` | `a12a6dd0-3090-4225-ae54-683de22a6753` |
| 0.0.4 | 2026-12-31 | `1463d3dad6abbbad965c53a6a6f63ea14fe919fd` | `a75e22a7-e15f-44b8-beaf-969ac64ce07d` |
| 0.0.5 | 2027-01-01 | `87585df041461fe6432bf1afdf0294702bebf3fb` | `632064aa-6368-4fd1-bd53-78f1c31bbc3e` |
| 0.0.6 | 2027-01-02 | `f422bbc4d77cd08d0bd81b647ff2f0cef9cb2dfb` | `c13ffe31-f79e-48d4-917a-748b450bb0d1` |
| 0.0.7 | 2027-01-03 | `07a410f6bfb4d32e932ccb8f9bf1cfb5bff4ba07` | `8c8ad098-81f6-433b-a852-a43ab9288798` |

0.0.7 の戻し先(直前の版)は `c13ffe31-f79e-48d4-917a-748b450bb0d1` です。

0.0.6 の戻し先(直前の版)は `632064aa-6368-4fd1-bd53-78f1c31bbc3e` です。

0.0.5 の戻し先(直前の版)は `a75e22a7-e15f-44b8-beaf-969ac64ce07d` です。

0.0.4 の戻し先(直前の版)は `a12a6dd0-3090-4225-ae54-683de22a6753` です。

0.0.3 の戻し先(直前の版)は `a880f110-dedf-4a8f-a305-2a237fa18726` です。戻すときも独自ドメインは外しません。

## 版を上げるときの CodeKB

版を上げる変更には、CodeKB(`codekb/docs/`)の作り直しを含めます。漏れると `npm test`、`npm run preflight`、GitHub Actions の `CodeKB` が失敗します。0.0.4 だけは、この仕組みより前の版として除きます。

1. 版を上げる PR に入れるソースの変更をそろえ、版の番号の変更までコミットします。
2. **本人の操作**: 手元の Mac の端末(サンドボックス外)で、[Dark Factory](https://github.com/yoshidashingo/dark-factory/blob/main/docs/codekb.md)の `codekb draft`、`show`、`save` を実行します。`draft` はソースの抜粋をモデルに送り、`save` は確認コードの入力を求めます。
3. 保存された `codekb/docs/` をコミットします。このあとソースを直したら、2 からやり直します。
4. PR はマージコミットで取り込みます。squash や rebase では CodeKB の対象コミットが履歴から消え、確認に失敗します。

自動で行うのは確認だけです。下書きの作成と保存は、CI では実行しません。`npm test` と `preflight` は版と CodeKB の対応を見ます。版を上げる PR では、GitHub Actions が `codekb status` で「ソースの最新を説明しているか」まで確認します。


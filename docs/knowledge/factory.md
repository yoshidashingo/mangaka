# Factoryの取り込み手順

[ナレッジベースの索引](README.md)が、要求候補、一次資料、再現記録の入口です。
調査では、Factory 0.2.0のCLIとソースを確認しました。正式なrunは、デモ原本とナレッジベースを含むコミットを `HEAD` として固定します。
一時Gitリポジトリで同版の静的解析とグラフ生成を実行し、10ファイルと22の相対リンク、デモ原本への参照、パス検査の通過を確認しました。対象リポジトリの正式なrunとモデルによるレビューは未実行です。

## ソースグラフと要求の粒度

- [添付HTML](../../reference/mangaka_ni_narou.html)は初回コミットに含める原本です。要求から対象文書、原本の行番号、検証結果にたどれる状態にします。
- Factoryの `analyze` はコミット済みのUTF-8ファイルを読み、先頭4,000文字を抜粋します。通常の `requirements` で作業モデルに渡すソース文脈は、Issueのタイトルに照合した最大8ファイルの各先頭2,000文字です。`spec` は `requirements` の出力とIssueを使い、受入条件に `AC-NNN` を付けます。
- `graph` はMarkdownの相対リンクなどをファイル間のエッジとして扱います。グラフが直接指すのはファイルです。HTMLにある個々のハンドラーと状態遷移の根拠は、各要求の行番号で確認します。
- 各Issueのタイトルに対象の機能IDとファイル名を入れ、本文にも参照先、受入条件と再現方法を記録します。`requirements` が付ける `REQ-NNN` とナレッジベースの機能IDを対応づけます。

## runで残す証跡

1. デモ原本とナレッジベースをコミットしたリビジョンで、`start` を `graph` まで実行する。実行前に `--allow-model-data` が許可する、設定済みモデルへの限定データ送信を確認する。
2. `graph query` または `graph export` で索引と各仕様文書、仕様文書とデモ原本のエッジを確認する。Issueを指定せずに開始したrunは、`graph` の通過後に `requirements` でIssueを待つ。
3. 対象の正確なIssue参照を得たら `issue --through spec` で再開する。`requirements` と `spec` の独立レビューが通過した時点で、受入条件と判断をナレッジベースに反映する。
4. 機能IDを残したまま、Issue参照、run ID、固定リビジョン、`REQ-NNN`、`AC-NNN`、採否と理由、検証環境と結果を紐付ける。基準資料を改訂する場合は新しいリビジョンのrunを使う。

リポジトリのルートで、インストール済みFactoryの `bin/factory` のパスを `FACTORY_BIN` に設定して実行します。
`FACTORY_RUN` はCLIが返したrun ID、`FACTORY_ISSUE` は実際に扱うGitHub IssueのURLまたは `owner/repo#番号` です。

```sh
python3 "$FACTORY_BIN" start --repo . --through graph --allow-model-data
python3 "$FACTORY_BIN" status --repo . --run "$FACTORY_RUN"
python3 "$FACTORY_BIN" graph query --repo . --run "$FACTORY_RUN" mangaka_ni_narou.html
python3 "$FACTORY_BIN" issue --repo . --run "$FACTORY_RUN" --issue "$FACTORY_ISSUE" --through spec --allow-model-data
```

実装に着手する段階で `implement`、`preview`、`verify`、`report` へ進めます。`preview` 以降までを一括実行するときは、実行者が用意した `--recipe` を指定します。

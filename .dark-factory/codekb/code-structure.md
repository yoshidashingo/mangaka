# コード構造

## パッケージとモジュール

- **既定の素材**: アイコン、お題、バッジの既定の絵を内蔵のSVGで持つ。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1959](../../reference/mangaka_ni_narou%20.html#L1959)
- **お題データ**: お題ごとに3コマ、4コマ、6コマ用の指示を持つ。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1988](../../reference/mangaka_ni_narou%20.html#L1988), [reference/mangaka\_ni\_narou .html:L2099](../../reference/mangaka_ni_narou%20.html#L2099), [reference/mangaka\_ni\_narou .html:L2105](../../reference/mangaka_ni_narou%20.html#L2105), [reference/mangaka\_ni\_narou .html:L2113](../../reference/mangaka_ni_narou%20.html#L2113)
- **音響**: Web AudioでBGMと効果音を合成する。BGM、効果音、ペンの3系統に分かれる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L2148](../../reference/mangaka_ni_narou%20.html#L2148), [reference/mangaka\_ni\_narou .html:L2180](../../reference/mangaka_ni_narou%20.html#L2180), [reference/mangaka\_ni\_narou .html:L2182](../../reference/mangaka_ni_narou%20.html#L2182)
- **素材の切り出し**: 取り込んだ画像を格子状に分割し、外周の白を透明にする。
  - 根拠: [reference/mangaka\_ni\_narou .html:L2639](../../reference/mangaka_ni_narou%20.html#L2639), [reference/mangaka\_ni\_narou .html:L2724](../../reference/mangaka_ni_narou%20.html#L2724)
- **画面遷移と演出**: 画面の切り替えと、弾幕、絵文字、紙吹雪などの演出。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3089](../../reference/mangaka_ni_narou%20.html#L3089), [reference/mangaka\_ni\_narou .html:L2995](../../reference/mangaka_ni_narou%20.html#L2995)
- **CPU原稿とお試し操作**: 固定のサンプル原稿をCanvasに描き、CPUのコマに使う。完成デモの起動と、途中から上映へ進む操作もここにある。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3431](../../reference/mangaka_ni_narou%20.html#L3431), [reference/mangaka\_ni\_narou .html:L3447](../../reference/mangaka_ni_narou%20.html#L3447), [reference/mangaka\_ni\_narou .html:L3180](../../reference/mangaka_ni_narou%20.html#L3180), [reference/mangaka\_ni\_narou .html:L3395](../../reference/mangaka_ni_narou%20.html#L3395)
- **ロビーと同期**: 参加者名、コマ数、お題の選択と、別タブとの同期。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3469](../../reference/mangaka_ni_narou%20.html#L3469), [reference/mangaka\_ni\_narou .html:L3770](../../reference/mangaka_ni_narou%20.html#L3770)
- **ラウンド進行**: 担当の決定、締切、提出、次のラウンドへの進行。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3814](../../reference/mangaka_ni_narou%20.html#L3814), [reference/mangaka\_ni\_narou .html:L4208](../../reference/mangaka_ni_narou%20.html#L4208)
- **作画エンジン**: 手描き層とパーツ層を重ねた作画と、履歴の管理。
  - 根拠: [reference/mangaka\_ni\_narou .html:L4225](../../reference/mangaka_ni_narou%20.html#L4225), [reference/mangaka\_ni\_narou .html:L4283](../../reference/mangaka_ni_narou%20.html#L4283)
- **上映**: コマの開示、指示の表示、並びの切り替え、保存画面。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5038](../../reference/mangaka_ni_narou%20.html#L5038), [reference/mangaka\_ni\_narou .html:L5205](../../reference/mangaka_ni_narou%20.html#L5205)
- **保存と書き出し**: IndexedDBへの保存、PNGの合成、HTML本体の書き出し。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5269](../../reference/mangaka_ni_narou%20.html#L5269), [reference/mangaka\_ni\_narou .html:L5548](../../reference/mangaka_ni_narou%20.html#L5548)

## ファイルの分類

- **reference/mangaka\_ni\_narou .html**: デモの原本。約5,560行で、画面、スタイル、処理のすべてを含む。ファイル名は拡張子の前に半角の空白がある。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1](../../reference/mangaka_ni_narou%20.html#L1), [reference/mangaka\_ni\_narou .html:L5560](../../reference/mangaka_ni_narou%20.html#L5560)
- **README.md**: 概要、デモの遊び方、開発順序の案。
  - 根拠: [README.md:L1](../../README.md#L1), [README.md:L37](../../README.md#L37)
- **docs/knowledge/README.md**: 仕様文書の索引と、製品要件として決めることの一覧。
  - 根拠: [docs/knowledge/README.md:L1](../../docs/knowledge/README.md#L1), [docs/knowledge/README.md:L3](../../docs/knowledge/README.md#L3)
- **docs/knowledge/game-flow.md**: ロビー、担当、締切、CPUなどの仕様（`GAME-01`〜`GAME-11`）。
  - 根拠: [docs/knowledge/game-flow.md:L7](../../docs/knowledge/game-flow.md#L7), [docs/knowledge/game-flow.md:L17](../../docs/knowledge/game-flow.md#L17)
- **docs/knowledge/drawing.md**: 作画ツール、パーツ、履歴、操作性の仕様（`DRAW-01`〜`DRAW-09`）。
  - 根拠: [docs/knowledge/drawing.md:L7](../../docs/knowledge/drawing.md#L7), [docs/knowledge/drawing.md:L15](../../docs/knowledge/drawing.md#L15)
- **docs/knowledge/works.md**: 上映、PNG、本棚、再プレイの仕様（`WORK-01`〜`WORK-08`）。
  - 根拠: [docs/knowledge/works.md:L7](../../docs/knowledge/works.md#L7), [docs/knowledge/works.md:L14](../../docs/knowledge/works.md#L14)
- **docs/knowledge/services.md**: 別タブ同期とお題生成の仕様（`NET-01`〜`NET-06`、`AI-01`〜`AI-03`）。
  - 根拠: [docs/knowledge/services.md:L7](../../docs/knowledge/services.md#L7), [docs/knowledge/services.md:L15](../../docs/knowledge/services.md#L15)
- **docs/knowledge/verification.md**: ブラウザーで動作を確認した手順と結果、再現した不具合。
  - 根拠: [docs/knowledge/verification.md:L7](../../docs/knowledge/verification.md#L7), [docs/knowledge/verification.md:L18](../../docs/knowledge/verification.md#L18)
- **docs/knowledge/research.md**: Cloudflareの構成候補と、似た遊び方の4事例。
  - 根拠: [docs/knowledge/research.md:L5](../../docs/knowledge/research.md#L5), [docs/knowledge/research.md:L25](../../docs/knowledge/research.md#L25)
- **docs/knowledge/factory.md**: Factoryに資料とIssueを取り込む手順。
  - 根拠: [docs/knowledge/factory.md:L1](../../docs/knowledge/factory.md#L1)
- **.claude/settings.json**: Claude Codeのフック設定。Bashの実行前と実行後に確認用のスクリプトを呼ぶ。
  - 根拠: [.claude/settings.json:L4](../../.claude/settings.json#L4), [.claude/settings.json:L17](../../.claude/settings.json#L17)
- **.claude/hooks/codekb.py**: Claude CodeのBashコマンドに直接書かれた `git commit` を読み取り、`cd` や `git -C` をたどってコミット先を決める。実行前は、候補ファイルがあれば検査し、不合格または検査できない場合はコミットを止める。候補がなければ何もしない。Factoryが見つからないか、コミット先を特定できない場合は、警告だけで通す。実行後は保存済みの文書が最新かを知らせるが、`git push` が続いて失敗した場合など、コマンド全体が失敗すると動かない。Claude Codeの外や `bash -c` の中のコミットは対象外。
  - 根拠: [.claude/hooks/codekb.py:L7](../../.claude/hooks/codekb.py#L7), [.claude/hooks/codekb.py:L8](../../.claude/hooks/codekb.py#L8), [.claude/hooks/codekb.py:L9](../../.claude/hooks/codekb.py#L9), [.claude/hooks/codekb.py:L150](../../.claude/hooks/codekb.py#L150), [.claude/hooks/codekb.py:L223](../../.claude/hooks/codekb.py#L223), [.claude/hooks/codekb.py:L221](../../.claude/hooks/codekb.py#L221), [.claude/hooks/codekb.py:L226](../../.claude/hooks/codekb.py#L226), [.claude/hooks/codekb.py:L237](../../.claude/hooks/codekb.py#L237), [.claude/hooks/codekb.py:L272](../../.claude/hooks/codekb.py#L272), [.claude/hooks/codekb.py:L242](../../.claude/hooks/codekb.py#L242)

## 実装パターン

- **グローバル状態と直接のDOM更新**: HTMLの `onclick` からグローバル関数を呼び、関数が `state` とDOMを直接更新する。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1503](../../reference/mangaka_ni_narou%20.html#L1503), [reference/mangaka\_ni\_narou .html:L3155](../../reference/mangaka_ni_narou%20.html#L3155)
- **画面の切り替え**: 画面は5つの `section` で、表示する1つだけに `active` を付ける。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1452](../../reference/mangaka_ni_narou%20.html#L1452), [reference/mangaka\_ni\_narou .html:L1516](../../reference/mangaka_ni_narou%20.html#L1516), [reference/mangaka\_ni\_narou .html:L1584](../../reference/mangaka_ni_narou%20.html#L1584), [reference/mangaka\_ni\_narou .html:L1600](../../reference/mangaka_ni_narou%20.html#L1600), [reference/mangaka\_ni\_narou .html:L1741](../../reference/mangaka_ni_narou%20.html#L1741), [reference/mangaka\_ni\_narou .html:L3106](../../reference/mangaka_ni_narou%20.html#L3106)
- **文字のエスケープ**: 利用者が入力した名前やお題をHTMLに埋め込むときは `escapeHtml` を通す。画像のURLは通さず、別タブから届いた値もそのまま属性に入れる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5532](../../reference/mangaka_ni_narou%20.html#L5532), [reference/mangaka\_ni\_narou .html:L3531](../../reference/mangaka_ni_narou%20.html#L3531), [reference/mangaka\_ni\_narou .html:L3596](../../reference/mangaka_ni_narou%20.html#L3596), [reference/mangaka\_ni\_narou .html:L5112](../../reference/mangaka_ni_narou%20.html#L5112), [reference/mangaka\_ni\_narou .html:L3796](../../reference/mangaka_ni_narou%20.html#L3796)
- **失敗の扱い**: 保存、通信、同期の失敗は、空の `catch` で利用者に知らせずに続ける箇所が多い。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3752](../../reference/mangaka_ni_narou%20.html#L3752), [reference/mangaka\_ni\_narou .html:L5302](../../reference/mangaka_ni_narou%20.html#L5302), [reference/mangaka\_ni\_narou .html:L5448](../../reference/mangaka_ni_narou%20.html#L5448)

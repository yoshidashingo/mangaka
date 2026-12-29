# コード構造

## パッケージとモジュール

- **コミット検出関数**: `.claude/hooks/codekb.py`には`simple_commands(command)`、`strip_prefix(words, cwd)`、`commit_roots(command, cwd)`が定義されています。
  - 根拠: [.claude/hooks/codekb.py:L36-L59](../../.claude/hooks/codekb.py#L36-L59), [.claude/hooks/codekb.py:L62-L89](../../.claude/hooks/codekb.py#L62-L89), [.claude/hooks/codekb.py:L150-L171](../../.claude/hooks/codekb.py#L150-L171)
- **CodeKB呼び出しとイベント処理**: `.claude/hooks/codekb.py`には`codekb`、`before_commit`、`main`が定義されています。
  - 根拠: [.claude/hooks/codekb.py:L196-L218](../../.claude/hooks/codekb.py#L196-L218), [.claude/hooks/codekb.py:L221-L260](../../.claude/hooks/codekb.py#L221-L260), [.claude/hooks/codekb.py:L263-L284](../../.claude/hooks/codekb.py#L263-L284)
- **ブラウザーJavaScriptの公開部品**: `public/studio.js`は`window.createStudio`、`public/ink.js`は`window.createInk`を定義し、`public/parts.js`は`window.mangaParts`を定義しています。
  - 根拠: [public/studio.js:L2-L3](../../public/studio.js#L2-L3), [public/ink.js:L1-L2](../../public/ink.js#L1-L2), [public/parts.js:L1-L2](../../public/parts.js#L1-L2)
- **参照HTMLのインラインスクリプト区分**: `reference/mangaka_ni_narou.html`のインラインスクリプトには、素材定義、お題データ、音響、画像シート分割、画面演出とゲーム状態、CPU漫画生成、ロビー処理に関するコメント見出しがあります。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1951-L1954](../../reference/mangaka_ni_narou.html#L1951-L1954), [reference/mangaka\_ni\_narou.html:L1985-L1987](../../reference/mangaka_ni_narou.html#L1985-L1987), [reference/mangaka\_ni\_narou.html:L2147-L2149](../../reference/mangaka_ni_narou.html#L2147-L2149), [reference/mangaka\_ni\_narou.html:L2638-L2640](../../reference/mangaka_ni_narou.html#L2638-L2640), [reference/mangaka\_ni\_narou.html:L2969-L2971](../../reference/mangaka_ni_narou.html#L2969-L2971), [reference/mangaka\_ni\_narou.html:L3179-L3181](../../reference/mangaka_ni_narou.html#L3179-L3181), [reference/mangaka\_ni\_narou.html:L3468-L3470](../../reference/mangaka_ni_narou.html#L3468-L3470)
- **Worker、計画、検証の部品**: `src/worker.js`には`Room`クラス、`src/panel-plan.mjs`には`panelOptions`関数があり、`scripts/stage.mjs`は`withStage`を公開し、`scripts/check-local.mjs`から呼び出されています。
  - 根拠: [src/worker.js:L144-L163](../../src/worker.js#L144-L163), [src/panel-plan.mjs:L1-L2](../../src/panel-plan.mjs#L1-L2), [scripts/stage.mjs:L34-L39](../../scripts/stage.mjs#L34-L39), [scripts/check-local.mjs:L40-L52](../../scripts/check-local.mjs#L40-L52)
- **コマ割り計画テスト**: `test/panel-plan.test.mjs`は`src/panel-plan.mjs`から`panelOptions`と`planPanels`をimportしています。
  - 根拠: [test/panel-plan.test.mjs:L1-L9](../../test/panel-plan.test.mjs#L1-L9)

## ファイルの分類

- **READMEのコード案内**: READMEはオンライン試遊版のコードを`src/`と`public/`に案内し、参照用デモを`reference/mangaka_ni_narou.html`として案内しています。
  - 根拠: [README.md:L6](../../README.md#L6), [README.md:L16](../../README.md#L16)
- **ページのスクリプトとスタイル読込**: `public/index.html`は`/screening.css`を読み込み、`/screening.js`と`/app.js`をdefer付きで読み込みます。
  - 根拠: [public/index.html:L6-L13](../../public/index.html#L6-L13), [public/index.html:L9-L13](../../public/index.html#L9-L13), [public/index.html:L9-L13](../../public/index.html#L9-L13)
- **主要ブラウザーファイルの定義**: `public/app.js`には`act(action, body = {})`が定義され、`public/studio.js`は`#paper`要素を検索し、`public/screening.js`には`download`関数があります。
  - 根拠: [public/app.js:L335-L367](../../public/app.js#L335-L367), [public/studio.js:L58-L66](../../public/studio.js#L58-L66), [public/screening.js:L259-L269](../../public/screening.js#L259-L269)
- **全体スタイルシート**: `public/style.css`には`body`のスタイル規則があります。
  - 根拠: [public/style.css:L1-L6](../../public/style.css#L1-L6)
- **スタイルシートの画像参照**: `public/style.css`は背景、アイコン、カード画像、バッジをルート相対パスで参照しています。
  - 根拠: [public/style.css:L10-L12](../../public/style.css#L10-L12), [public/style.css:L70](../../public/style.css#L70), [public/style.css:L90](../../public/style.css#L90), [public/style.css:L118](../../public/style.css#L118)
- **参照HTMLの構造**: `reference/mangaka_ni_narou.html`はHTML文書で、head内にstyle要素、body内に画面とscript要素を持ちます。提示範囲は3502行目までで、全5560行のうち後半の実装は含まれていません。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1407-L1409](../../reference/mangaka_ni_narou.html#L1407-L1409), [reference/mangaka\_ni\_narou.html:L1950](../../reference/mangaka_ni_narou.html#L1950)

## 実装パターン

- **ブラウザー部品の公開方法**: public/index.htmlはink.js、parts.js、studio.js、screening.js、app.jsをdefer付きで読み込みます。ink.js、parts.js、studio.js、screening.jsはそれぞれwindow.createInk、window.mangaParts、window.createStudio、window.createScreeningを定義し、app.jsはwindow.createStudioとwindow.createScreeningを呼び出します。
  - 根拠: [public/index.html:L9-L13](../../public/index.html#L9-L13), [public/ink.js:L2](../../public/ink.js#L2), [public/parts.js:L2](../../public/parts.js#L2), [public/studio.js:L2](../../public/studio.js#L2), [public/screening.js:L2](../../public/screening.js#L2), [public/app.js:L16-L20](../../public/app.js#L16-L20)
- **状態依存のスタイル**: `public/style.css`は`hidden`属性、`aria-pressed`属性、`.rolling`クラスに応じて見た目を変え、`:has()`でも親側のスタイルを切り替えています。
  - 根拠: [public/style.css:L2](../../public/style.css#L2), [public/style.css:L12](../../public/style.css#L12), [public/style.css:L97-L98](../../public/style.css#L97-L98)
- **レスポンシブスタイル**: `public/style.css`は幅820pxと520pxのメディアクエリを定義しています。
  - 根拠: [public/style.css:L120-L123](../../public/style.css#L120-L123), [public/style.css:L131-L135](../../public/style.css#L131-L135)
- **CodeKB hookの判断**: `.claude/hooks/codekb.py`は候補があるとき、Factoryが見つからない場合は警告だけを返します。Factoryを起動できない場合や候補検査が不合格の場合はコミットを拒否します。コミット後は状態が`current`以外なら追加コンテキストを返します。
  - 根拠: [.claude/hooks/codekb.py:L221-L239](../../.claude/hooks/codekb.py#L221-L239), [.claude/hooks/codekb.py:L207-L239](../../.claude/hooks/codekb.py#L207-L239), [.claude/hooks/codekb.py:L250-L260](../../.claude/hooks/codekb.py#L250-L260)
- **参照HTMLの状態とイベント処理**: `reference/mangaka_ni_narou.html`では、ゲーム状態を`state`オブジェクトに置き、inlineイベントハンドラからグローバル関数を呼び出しています。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1444-L1448](../../reference/mangaka_ni_narou.html#L1444-L1448), [reference/mangaka\_ni\_narou.html:L3126-L3149](../../reference/mangaka_ni_narou.html#L3126-L3149)
- **隔離された検証ステージ**: `scripts/stage.mjs`は一時ディレクトリを作成し、検証ステージでアカウント情報、認証トークン、ユーザー設定、配備引数を継承しない方針をコメントに記しています。
  - 根拠: [scripts/stage.mjs:L34-L53](../../scripts/stage.mjs#L34-L53), [scripts/stage.mjs:L43-L49](../../scripts/stage.mjs#L43-L49)
- **参照HTMLのタブ間同期**: `reference/mangaka_ni_narou.html`はルームコードから`BroadcastChannel`を開き、タブ間同期用のメッセージ処理関数を定義しています。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3752](../../reference/mangaka_ni_narou.html#L3746-L3752), [reference/mangaka\_ni\_narou.html:L3770-L3810](../../reference/mangaka_ni_narou.html#L3770-L3810)

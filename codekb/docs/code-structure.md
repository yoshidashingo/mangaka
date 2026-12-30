# コード構造

## パッケージとモジュール

- **public/app.js**: `public/app.js` ではRoom APIのURL基点を `/api/rooms` としている。
  - 根拠: [public/app.js:L151-L163](../../public/app.js#L151-L163)
- **public/ink.js**: `public/ink.js` は `createInk(ctx)` を公開し、ストローク開始と塗りつぶしの処理を含む。
  - 根拠: [public/ink.js:L1-L2](../../public/ink.js#L1-L2), [public/ink.js:L22-L31](../../public/ink.js#L22-L31), [public/ink.js:L73-L115](../../public/ink.js#L73-L115)
- **public/parts.js**: `public/parts.js` は漫画パーツの生成と描画を行い、`stamps`、`create`、`bounds`、`draw`、`effect` を公開する。
  - 根拠: [public/parts.js:L32-L45](../../public/parts.js#L32-L45), [public/parts.js:L274-L289](../../public/parts.js#L274-L289), [public/parts.js:L334](../../public/parts.js#L334)
- **public/studio.js**: `public/studio.js` はDOMを生成し、ボタンのイベント処理を登録し、`reset()` を提供する。
  - 根拠: [public/studio.js:L36-L46](../../public/studio.js#L36-L46), [public/studio.js:L406-L459](../../public/studio.js#L406-L459), [public/studio.js:L557-L599](../../public/studio.js#L557-L599)
- **public/screening.js**: `public/screening.js` は上映ステージを用意し、表示処理とダウンロード処理を含む。
  - 根拠: [public/screening.js:L80-L100](../../public/screening.js#L80-L100), [public/screening.js:L366-L417](../../public/screening.js#L366-L417), [public/screening.js:L434-L494](../../public/screening.js#L434-L494)
- **src/panel-plan.mjs**: `src/panel-plan.mjs` は `panelOptions` と `planPanels` を公開する。
  - 根拠: [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L10-L32](../../src/panel-plan.mjs#L10-L32)
- **src/worker.js**: `src/worker.js` は `src/panel-plan.mjs` から計画関数を読み込み、座席順とコマ数から作画計画を作る。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [src/worker.js:L662-L673](../../src/worker.js#L662-L673)
- **demo/practice.htmlの機能区分**: `demo/practice.html` のJavaScriptには、内蔵パーツ、音響、画面演出とゲーム状態、CPU漫画生成の区分がある。
  - 根拠: [demo/practice.html:L1952-L1955](../../demo/practice.html#L1952-L1955), [demo/practice.html:L2148-L2150](../../demo/practice.html#L2148-L2150), [demo/practice.html:L2970-L2972](../../demo/practice.html#L2970-L2972), [demo/practice.html:L3180-L3182](../../demo/practice.html#L3180-L3182)
- **.claude/hooks/codekb.py**: `.claude/hooks/codekb.py` はコマンドを解析して対象リポジトリを特定し、Factoryの `codekb check` または `codekb status` を呼び出す。
  - 根拠: [.claude/hooks/codekb.py:L36-L59](../../.claude/hooks/codekb.py#L36-L59), [.claude/hooks/codekb.py:L150-L171](../../.claude/hooks/codekb.py#L150-L171), [.claude/hooks/codekb.py:L207-L218](../../.claude/hooks/codekb.py#L207-L218), [.claude/hooks/codekb.py:L221-L239](../../.claude/hooks/codekb.py#L221-L239), [.claude/hooks/codekb.py:L242-L260](../../.claude/hooks/codekb.py#L242-L260), [.claude/hooks/codekb.py:L263-L274](../../.claude/hooks/codekb.py#L263-L274)
- **HTML内の音響エンジン**: HTML内の音響エンジンは、BGM・効果音・ペン音用の3つの音量バスを作成し、各バスをコンプレッサーに接続する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2171-L2190](../../reference/mangaka_ni_narou.html#L2171-L2190)
- **HTML内の音響エンジン**: HTML内の音響エンジンは、BGMを周期的に再生する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2320-L2357](../../reference/mangaka_ni_narou.html#L2320-L2357)

## ファイルの分類

- **主要なファイル群**: READMEではオンライン試遊版のコードを `src/` と `public/` に置き、保存版デモを `reference/mangaka_ni_narou.html` から開く案内をしている。
  - 根拠: [README.md:L6](../../README.md#L6), [README.md:L16](../../README.md#L16)
- **demo/practice.html**: `demo/practice.html` にはstyle要素とscript要素がある。
  - 根拠: [demo/practice.html:L6](../../demo/practice.html#L6), [demo/practice.html:L1951](../../demo/practice.html#L1951)
- **reference/mangaka\_ni\_narou.html**: `reference/mangaka_ni_narou.html` には埋め込みCSSとJavaScriptがある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1950-L1955](../../reference/mangaka_ni_narou.html#L1950-L1955)
- **public/style.css**: `public/style.css` は共通のデザイントークン、画面レイアウト、レスポンシブ規則をまとめている。
  - 根拠: [public/style.css:L3-L9](../../public/style.css#L3-L9), [public/style.css:L81-L85](../../public/style.css#L81-L85), [public/style.css:L299-L305](../../public/style.css#L299-L305), [public/style.css:L312-L318](../../public/style.css#L312-L318)
- **scripts/stage.mjs**: `scripts/stage.mjs` はリポジトリルートを解決し、検査後に設定、Worker、パネル計画モジュール、公開アセットを一時ステージへコピーする。
  - 根拠: [scripts/stage.mjs:L6-L13](../../scripts/stage.mjs#L6-L13), [scripts/stage.mjs:L35-L42](../../scripts/stage.mjs#L35-L42)
- **テストファイル**: `test/client.test.mjs` はブラウザーなしでクライアントロジックを扱い、`test/lobby.test.mjs` はPlaywrightでロビーからゲーム進行までを確認する。
  - 根拠: [test/client.test.mjs:L1-L7](../../test/client.test.mjs#L1-L7), [test/lobby.test.mjs:L1-L5](../../test/lobby.test.mjs#L1-L5), [test/lobby.test.mjs:L568-L595](../../test/lobby.test.mjs#L568-L595)
- **ナレッジ文書の索引**: `docs/knowledge/README.md` は、ロビーとラウンド、作画、ブラウザー検証などのナレッジ文書への索引になっている。
  - 根拠: [docs/knowledge/README.md:L33](../../docs/knowledge/README.md#L33), [docs/knowledge/README.md:L34-L36](../../docs/knowledge/README.md#L34-L36), [docs/knowledge/README.md:L37-L41](../../docs/knowledge/README.md#L37-L41)

## 実装パターン

- **スタジオの状態と再描画**: `public/studio.js` の `render()` はラスターレイヤー、効果、パーツをCanvasに描き、選択表示を更新する。`sync()` は操作コントロールと案内文を更新し、ボタン処理の末尾では両方が呼び出される。
  - 根拠: [public/studio.js:L201-L216](../../public/studio.js#L201-L216), [public/studio.js:L248-L286](../../public/studio.js#L248-L286), [public/studio.js:L457-L458](../../public/studio.js#L457-L458)
- **DOM操作による状態反映**: 画面要素をIDやクラスで取得して表示を更新し、画面遷移ではCSSクラスとタイマーを使って演出を進める。
  - 根拠: [demo/practice.html:L2854-L2864](../../demo/practice.html#L2854-L2864), [demo/practice.html:L3090-L3100](../../demo/practice.html#L3090-L3100)
- **CSSの状態・レイアウト表現**: `public/style.css` ではカスタムプロパティ、`:has()`、属性セレクター、メディアクエリで共通値と状態・画面幅に応じた表示を定義している。
  - 根拠: [public/style.css:L3-L5](../../public/style.css#L3-L5), [public/style.css:L15-L16](../../public/style.css#L15-L16), [public/style.css:L272-L275](../../public/style.css#L272-L275), [public/style.css:L299-L318](../../public/style.css#L299-L318)
- **共有状態とDOMイベント**: `reference/mangaka_ni_narou.html` は共有の `state` オブジェクトを使い、HTMLのinline onclickからJavaScript関数を呼び出す。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3126-L3149](../../reference/mangaka_ni_narou.html#L3126-L3149), [reference/mangaka\_ni\_narou.html:L1442-L1448](../../reference/mangaka_ni_narou.html#L1442-L1448)
- **作画履歴**: `reference/mangaka_ni_narou.html` の作画履歴はスナップショットを使い、最大25件を保持してUndo/Redoで復元する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L4283-L4289](../../reference/mangaka_ni_narou.html#L4283-L4289), [reference/mangaka\_ni\_narou.html:L4292-L4315](../../reference/mangaka_ni_narou.html#L4292-L4315)
- **状態更新と期限検査**: `src/worker.js` は保存時に状態バージョンを進め、部屋状態の形式と期限を確認して無効な状態を通常のセッションとして扱わない。
  - 根拠: [src/worker.js:L317-L320](../../src/worker.js#L317-L320), [src/worker.js:L397-L400](../../src/worker.js#L397-L400)
- **現行資料と履歴資料の区別**: ナレッジベースでは `zoom-trial.md` の最新ルーム仕様を優先し、いくつかの他文書をIssue \#1当初の3人限定版の記録として扱う。
  - 根拠: [docs/knowledge/README.md:L3](../../docs/knowledge/README.md#L3), [docs/knowledge/online.md:L3](../../docs/knowledge/online.md#L3)
- **テーマカードの状態表示**: テーマカードは選択中のカードを先頭へ移して幅いっぱいに配置し、ロール中のカードには赤い輪郭線と回転を適用する。
  - 根拠: [public/style.css:L272-L278](../../public/style.css#L272-L278), [public/style.css:L278](../../public/style.css#L278)
- **CodeKBフックの実行契約**: PreToolUseでは候補ファイルがある場合にcheckを実行する。Factory不在は未検査として通知するが、checkの失敗または実行不能時はコミットを拒否する。PostToolUseではstatusを確認して文書の状態を通知し、current以外の場合は追加コンテキストを付ける。
  - 根拠: [.claude/hooks/codekb.py:L221-L239](../../.claude/hooks/codekb.py#L221-L239), [.claude/hooks/codekb.py:L242-L260](../../.claude/hooks/codekb.py#L242-L260), [.claude/hooks/codekb.py:L263-L274](../../.claude/hooks/codekb.py#L263-L274)

# コード構造

## パッケージとモジュール

- **ブラウザースクリプトの読み込み**: public/index.htmlはstudio.jsとscreening.jsを読み込み、public/ink.jsはcreateInkを公開する。
  - 根拠: [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/ink.js:L2](../../public/ink.js#L2)
- **グローバルファクトリー**: public/app.jsはcreateStudioを呼び出す。ブラウザースクリプトはwindow.createInkなどのファクトリー関数を公開し、呼び出し側からDOM要素やCanvasコンテキストを受け取る。
  - 根拠: [public/ink.js:L2](../../public/ink.js#L2), [public/app.js:L185-L186](../../public/app.js#L185-L186)
- **mangaParts**: public/parts.jsはmangaPartsグローバルをIIFEで定義し、stamps、create、bounds、draw、effectを公開する。
  - 根拠: [public/parts.js:L2](../../public/parts.js#L2), [public/parts.js:L334](../../public/parts.js#L334)
- **createScreening**: public/screening.jsはcreateScreeningを定義し、render、clear、busyなどを持つ上映コントローラーを返す。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L508](../../public/screening.js#L508)
- **TransferQR**: public/qr.jsはTransferQRの中にQRCode実装をまとめ、内部でCommonJS風のmodule.exportsを使う。
  - 根拠: [public/qr.js:L245-L249](../../public/qr.js#L245-L249), [public/qr.js:L1231-L1234](../../public/qr.js#L1231-L1234)
- **createStudio**: public/studio.jsはwindow.createStudio(container)を定義する。ファクトリー内でUI、状態、ハンドラーを管理し、スタジオ制御オブジェクトを返す。
  - 根拠: [public/studio.js:L2](../../public/studio.js#L2), [public/studio.js:L39](../../public/studio.js#L39), [public/studio.js:L203](../../public/studio.js#L203), [public/studio.js:L376](../../public/studio.js#L376), [public/studio.js:L466](../../public/studio.js#L466), [public/studio.js:L535](../../public/studio.js#L535), [public/studio.js:L638-L640](../../public/studio.js#L638-L640)
- **パネル計画モジュール**: src/panel-plan.mjsは、参加人数から選べるコマ数を返すpanelOptionsと、席IDをラウンドごとのパネルに割り当てるplanPanelsを公開する。
  - 根拠: [src/panel-plan.mjs:L1-L7](../../src/panel-plan.mjs#L1-L7), [src/panel-plan.mjs:L9-L33](../../src/panel-plan.mjs#L9-L33)
- **Worker モジュール**: src/worker.jsはsrc/panel-plan.mjsからpanelOptionsとplanPanelsを読み込み、Roomクラスを定義する。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [src/worker.js:L260-L293](../../src/worker.js#L260-L293)

## ファイルの分類

- **オンライン試遊コード**: README.mdはオンライン試遊版のコードの場所をsrc/とpublic/として案内している。
  - 根拠: [README.md:L6](../../README.md#L6)
- **package.json**: package.jsonはNode.jsの要件を\>=22.19.0とし、preflightにnode scripts/preflight.mjsを指定する。
  - 根拠: [package.json:L2-L6](../../package.json#L2-L6), [package.json:L7-L9](../../package.json#L7-L9)
- **demo/practice.html**: demo/practice.htmlにはHTML、styleブロック、scriptブロックがある。
  - 根拠: [demo/practice.html:L1-L6](../../demo/practice.html#L1-L6), [demo/practice.html:L1951](../../demo/practice.html#L1951)
- **画面別スタイル**: public/screening.cssには上映・結果画面のスタイル区分があり、public/studio.cssには制作画面や描画ツールのスタイル区分がある。
  - 根拠: [public/screening.css:L25-L29](../../public/screening.css#L25-L29), [public/screening.css:L149-L156](../../public/screening.css#L149-L156), [public/studio.css:L1-L5](../../public/studio.css#L1-L5), [public/studio.css:L52-L57](../../public/studio.css#L52-L57)
- **共通スタイル**: public/style.cssにはentry、lobby、テーマ選択のスタイルがあり、狭い画面向けの規則と幅1000pxからのデスクトップ向け規則がある。
  - 根拠: [public/style.css:L126-L130](../../public/style.css#L126-L130), [public/style.css:L179-L184](../../public/style.css#L179-L184), [public/style.css:L269-L274](../../public/style.css#L269-L274), [public/style.css:L57-L60](../../public/style.css#L57-L60), [public/style.css:L306-L312](../../public/style.css#L306-L312), [public/style.css:L318-L323](../../public/style.css#L318-L323)
- **参照HTMLのセクション構成**: reference/mangaka\_ni\_narou.htmlは番号付きセクションで構成され、提示範囲にはパーツ素材、音響エンジン、ロビーの区分がある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1950-L1954](../../reference/mangaka_ni_narou.html#L1950-L1954), [reference/mangaka\_ni\_narou.html:L2147-L2149](../../reference/mangaka_ni_narou.html#L2147-L2149), [reference/mangaka\_ni\_narou.html:L3468-L3470](../../reference/mangaka_ni_narou.html#L3468-L3470)
- **ロビーテスト**: test/lobby.test.mjsはplaywright-coreからchromiumを読み込み、テスト内でplayを呼び出す。
  - 根拠: [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5), [test/lobby.test.mjs:L606-L613](../../test/lobby.test.mjs#L606-L613)
- **CodeKBフック**: .claude/hooks/codekb.pyの説明では、文書候補がある場合にcodekb checkで検査し、不合格ならコミットを止める。
  - 根拠: [.claude/hooks/codekb.py:L2-L9](../../.claude/hooks/codekb.py#L2-L9)

## 実装パターン

- **Canvas描画**: public/parts.jsのパーツ描画はCanvasの状態をsave/restoreで囲み、座標移動と拡大縮小を適用する。
  - 根拠: [public/parts.js:L274-L289](../../public/parts.js#L274-L289), [public/parts.js:L275-L280](../../public/parts.js#L275-L280), [public/parts.js:L288](../../public/parts.js#L288)
- **History snapshots**: public/studio.jsのundo履歴は24件を上限とする。
  - 根拠: [public/studio.js:L324-L334](../../public/studio.js#L324-L334), [public/studio.js:L329-L334](../../public/studio.js#L329-L334)
- **共有状態とインラインイベント**: reference/mangaka\_ni\_narou.htmlでは、ゲーム設定と進行情報をstateオブジェクトで共有し、HTML要素のonclickからグローバル関数を呼ぶ。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1443-L1448](../../reference/mangaka_ni_narou.html#L1443-L1448), [reference/mangaka\_ni\_narou.html:L3126-L3149](../../reference/mangaka_ni_narou.html#L3126-L3149)
- **Node.js ESMのテスト補助**: scripts/art-test.mjsはscripts/stage.mjsからrootとwithStageを読み込む。
  - 根拠: [scripts/art-test.mjs:L1-L6](../../scripts/art-test.mjs#L1-L6)
- **ブラウザーテストのパターン**: test/studio.test.mjsはブラウザーの全リクエストを中断し、最後にページエラーが空であることを確認する。
  - 根拠: [test/studio.test.mjs:L17-L21](../../test/studio.test.mjs#L17-L21), [test/studio.test.mjs:L837-L838](../../test/studio.test.mjs#L837-L838)
- **CodeKBフックの検出範囲**: CodeKBフックの説明では、Bashコマンドに直接書かれたgit commitを対象とし、bash -cやスクリプト内のコミットは読み取らず、コマンド全体が失敗するとPostToolUseは呼ばれないとしています。
  - 根拠: [.claude/hooks/codekb.py:L7-L9](../../.claude/hooks/codekb.py#L7-L9)

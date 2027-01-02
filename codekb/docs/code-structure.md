# コード構造

## パッケージとモジュール

- **コマ計画**: src/worker.jsはpanel-plan.mjsのpanelOptionsとplanPanelsを使い、人数別の候補と開始時のコマの割り当てを決める。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [src/worker.js:L649-L653](../../src/worker.js#L649-L653), [src/worker.js:L668-L671](../../src/worker.js#L668-L671)

## ファイルの分類

- **オンライン試遊と参照デモ**: READMEによると、オンライン試遊版のコードはsrc/とpublic/にあり、参照デモの保存版はreference/mangaka\_ni\_narou.htmlにある。
  - 根拠: [README.md:L6](../../README.md#L6), [README.md:L12-L16](../../README.md#L12-L16)
- **demo/practice.html**: 提示された範囲ではCSS、画面のHTML、JavaScriptを同一ファイルに配置している。配備資料ではdemo/は配信用の許可リストと静的ファイルに含まれない。
  - 根拠: [demo/practice.html:L1-L6](../../demo/practice.html#L1-L6), [demo/practice.html:L1407-L1412](../../demo/practice.html#L1407-L1412), [demo/practice.html:L1951-L1957](../../demo/practice.html#L1951-L1957), [docs/deployment.md:L28](../../docs/deployment.md#L28)
- **reference/mangaka\_ni\_narou.html**: 提示された参照HTMLにはスタイル、画面のマークアップ、インラインJavaScriptが含まれる。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1-L7](../../reference/mangaka_ni_narou.html#L1-L7), [reference/mangaka\_ni\_narou.html:L1407-L1412](../../reference/mangaka_ni_narou.html#L1407-L1412), [reference/mangaka\_ni\_narou.html:L1950-L1955](../../reference/mangaka_ni_narou.html#L1950-L1955)
- **public/ink.js**: createInkを公開し、筆跡、図形、塗りつぶしの操作を返す。
  - 根拠: [public/ink.js:L1-L3](../../public/ink.js#L1-L3), [public/ink.js:L90-L132](../../public/ink.js#L90-L132)
- **public/style.css**: 入室、ロビー、テーマ選択などのスタイルを定義し、メディアクエリで配置を切り替える。
  - 根拠: [public/style.css:L126-L130](../../public/style.css#L126-L130), [public/style.css:L179-L183](../../public/style.css#L179-L183), [public/style.css:L269-L270](../../public/style.css#L269-L270), [public/style.css:L318-L323](../../public/style.css#L318-L323)
- **scripts/stage.mjs**: publicのファイル集合とWrangler設定を検査し、worker、コマ割りモジュール、静的アセットを一時ディレクトリにコピーして処理後に削除する。
  - 根拠: [scripts/stage.mjs:L6-L13](../../scripts/stage.mjs#L6-L13), [scripts/stage.mjs:L21-L33](../../scripts/stage.mjs#L21-L33), [scripts/stage.mjs:L35-L53](../../scripts/stage.mjs#L35-L53)
- **test/studio.test.mjs**: 作画テストはpublic配下のCSSとink.js、parts.js、studio.jsをブラウザーに読み込み、createStudioでエディターを生成する。
  - 根拠: [test/studio.test.mjs:L7-L21](../../test/studio.test.mjs#L7-L21)
- **scripts/preflight.mjs**: CodeKBゲートを通過した後、一時ステージでWranglerのdeploy --dry-runを実行する。
  - 根拠: [scripts/preflight.mjs:L6-L15](../../scripts/preflight.mjs#L6-L15), [scripts/stage.mjs:L35-L52](../../scripts/stage.mjs#L35-L52)

## 実装パターン

- **CodeKBフック**: Claude Codeの設定はBashの実行前後に同じ.claude/hooks/codekb.pyをPython 3で呼び出す。
  - 根拠: [.claude/settings.json:L3-L26](../../.claude/settings.json#L3-L26)
- **素材の自動切り出し**: demo/practice.htmlではシートの画素密度から行と列の区間を推定し、想定数と一致しない場合は均等分割する。切り出した領域では外周につながる白画素を幅優先探索で透明化し、非透明領域に合わせて余白付きで切り詰める。
  - 根拠: [demo/practice.html:L2642-L2721](../../demo/practice.html#L2642-L2721), [demo/practice.html:L2725-L2748](../../demo/practice.html#L2725-L2748), [demo/practice.html:L2751-L2794](../../demo/practice.html#L2751-L2794)
- **文字レイアウトと旧データ互換**: 吹き出し文字は明示的な改行を保ちながら収まるサイズに調整し、縦書きでは一部記号を回転する。スタンプの見た目はartを優先し、旧データ向けにtextも参照する。
  - 根拠: [public/parts.js:L39-L40](../../public/parts.js#L39-L40), [public/parts.js:L102-L138](../../public/parts.js#L102-L138)
- **履歴とリビジョン**: 履歴はパーツと効果をスナップショットに保存し、インク層を変更する操作ではピクセルも保存する。undoは最大24件で、新しい操作を記録するとredoを消去し、リビジョンを進める。
  - 根拠: [public/studio.js:L324-L335](../../public/studio.js#L324-L335), [public/studio.js:L336-L345](../../public/studio.js#L336-L345)
- **イベントハンドラ**: 参照HTMLでは画面のボタンや入力がonclick、oninput、onchangeなどのインライン属性からJavaScript関数を呼び出す。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1623-L1632](../../reference/mangaka_ni_narou.html#L1623-L1632), [reference/mangaka\_ni\_narou.html:L1641-L1647](../../reference/mangaka_ni_narou.html#L1641-L1647), [reference/mangaka\_ni\_narou.html:L1797-L1801](../../reference/mangaka_ni_narou.html#L1797-L1801)

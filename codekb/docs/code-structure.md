# コード構造

## パッケージとモジュール

- **Worker とコマ計画**: `src/worker.js` は `src/panel-plan.mjs` から `panelOptions` と `planPanels` を読み込み、Worker エントリポイントと `Room` クラスを公開します。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [src/worker.js:L260-L294](../../src/worker.js#L260-L294)
- **panel-plan.mjs**: `src/panel-plan.mjs` は ES module として `panelOptions` と `planPanels` を公開します。
  - 根拠: [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L10-L23](../../src/panel-plan.mjs#L10-L23)
- **インク描画モジュール**: `public/ink.js` は `window.createInk(ctx)` を公開し、線や図形を描く処理を含みます。
  - 根拠: [public/ink.js:L1-L2](../../public/ink.js#L1-L2), [public/ink.js:L73-L90](../../public/ink.js#L73-L90)
- **mangaParts**: `public/parts.js` は即時実行関数の戻り値を `window.mangaParts` に設定し、`stamps`、`create`、`bounds`、`draw`、`effect` を公開します。
  - 根拠: [public/parts.js:L2](../../public/parts.js#L2), [public/parts.js:L334](../../public/parts.js#L334)
- **スタジオ**: `public/studio.js` は `window.createStudio` にファクトリー関数を設定し、編集UIの生成、状態管理、入力処理、描画、PNG出力を担当します。
  - 根拠: [public/studio.js:L2-L3](../../public/studio.js#L2-L3), [public/studio.js:L39-L98](../../public/studio.js#L39-L98), [public/studio.js:L203-L345](../../public/studio.js#L203-L345), [public/studio.js:L207-L224](../../public/studio.js#L207-L224), [public/studio.js:L376-L389](../../public/studio.js#L376-L389), [public/studio.js:L466-L520](../../public/studio.js#L466-L520), [public/studio.js:L522-L637](../../public/studio.js#L522-L637), [public/studio.js:L674-L679](../../public/studio.js#L674-L679)
- **上映コンポーネント**: `public/screening.js` の `createScreening` はコンテナとコールバックを受け取り、`render`、`clear`、`saving` getter、`busy(value)` を返します。
  - 根拠: [public/screening.js:L2](../../public/screening.js#L2), [public/screening.js:L508](../../public/screening.js#L508)
- **デモの機能区分**: `demo/practice.html` のインラインスクリプトには、プリセットお題、音響エンジン、素材分割、画面演出・ゲーム状態などの見出し付き区分があります。
  - 根拠: [demo/practice.html:L1986-L1989](../../demo/practice.html#L1986-L1989), [demo/practice.html:L2148-L2153](../../demo/practice.html#L2148-L2153), [demo/practice.html:L2639-L2643](../../demo/practice.html#L2639-L2643), [demo/practice.html:L2970-L2973](../../demo/practice.html#L2970-L2973)

## ファイルの分類

- **コードと参照デモの配置**: README はオンライン試遊版のコードを `src/` と `public/` に案内し、参照用デモを `reference/mangaka_ni_narou.html` に案内しています。
  - 根拠: [README.md:L6](../../README.md#L6), [README.md:L14-L16](../../README.md#L14-L16)
- **ブラウザー入口とスクリプト読み込み**: `public/index.html` は `ink.js`、`parts.js`、`studio.js`、`screening.js`、`qr.js` を読み込んでから `app.js` を読み込みます。`app.js` は `createStudio` と `createScreening` を呼び出します。
  - 根拠: [public/index.html:L9-L14](../../public/index.html#L9-L14), [public/app.js:L171-L179](../../public/app.js#L171-L179)
- **public/app.js**: `public/index.html`は他のクライアントスクリプトに続けて`app.js`を読み込みます。`app.js`では共通の`api()`がHTTP要求を行い、`render()`がフェーズに応じて画面を切り替え、`act()`がルーム作成・参加と操作要求を扱います。
  - 根拠: [public/app.js:L200-L221](../../public/app.js#L200-L221), [public/app.js:L568-L642](../../public/app.js#L568-L642), [public/app.js:L697-L750](../../public/app.js#L697-L750)
- **共通スタイル**: `public/style.css` はエントリー・ロビー・テーマ画面などの共通スタイルを定義します。
  - 根拠: [public/style.css:L81-L100](../../public/style.css#L81-L100), [public/style.css:L119-L170](../../public/style.css#L119-L170), [public/style.css:L172-L261](../../public/style.css#L172-L261), [public/style.css:L262-L285](../../public/style.css#L262-L285)
- **demo/practice.html**: `demo/practice.html` にはルーム接続処理や IndexedDB 永続化の区分があります。配備資料では `demo/` は静的ファイルにも配信許可リストにも含まれないとされています。
  - 根拠: [demo/practice.html:L3767-L3789](../../demo/practice.html#L3767-L3789), [demo/practice.html:L5298-L5317](../../demo/practice.html#L5298-L5317), [docs/deployment.md:L28](../../docs/deployment.md#L28)
- **scripts/stage.mjs**: `scripts/stage.mjs` はリポジトリルートと静的ファイル一覧を確認し、一時ステージを準備して終了後に削除します。
  - 根拠: [scripts/stage.mjs:L6-L13](../../scripts/stage.mjs#L6-L13), [scripts/stage.mjs:L35-L53](../../scripts/stage.mjs#L35-L53)
- **テストファイル**: `client.test.mjs` はブラウザーやポートを使わないクライアントロジックを確認し、`room.test.mjs` は HTTP 経由の Room API、`lobby.test.mjs` は Chromium を使った画面・ゲーム進行を確認します。
  - 根拠: [test/client.test.mjs:L1-L7](../../test/client.test.mjs#L1-L7), [test/room.test.mjs:L10-L16](../../test/room.test.mjs#L10-L16), [test/room.test.mjs:L69-L87](../../test/room.test.mjs#L69-L87), [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5), [test/lobby.test.mjs:L586-L613](../../test/lobby.test.mjs#L586-L613)
- **ナレッジベースの索引**: `docs/knowledge/README.md` は知識文書への索引で、作画、ロビーとラウンド、同期とお題生成、上映と本棚、検証記録などを案内します。
  - 根拠: [docs/knowledge/README.md:L31-L41](../../docs/knowledge/README.md#L31-L41), [docs/knowledge/README.md:L34-L40](../../docs/knowledge/README.md#L34-L40)
- **mangaka-room**: package.json は private なパッケージ mangaka-room のバージョンを 0.0.5 と指定しています。
  - 根拠: [package.json:L2-L4](../../package.json#L2-L4)
- **Claude Code の CodeKB フック**: .claude/settings.json は Bash の PreToolUse と PostToolUse の両方で codekb.py を実行するフックを設定し、それぞれのタイムアウトを60秒にしています。
  - 根拠: [.claude/settings.json:L4-L12](../../.claude/settings.json#L4-L12), [.claude/settings.json:L17-L25](../../.claude/settings.json#L17-L25)

## 実装パターン

- **デモの画面操作と状態**: `demo/practice.html` では HTML の inline `onclick` から JavaScript 関数を呼び出し、共有の `state` オブジェクトにゲーム進行状態を保持します。
  - 根拠: [demo/practice.html:L1622-L1632](../../demo/practice.html#L1622-L1632), [demo/practice.html:L3127-L3150](../../demo/practice.html#L3127-L3150)
- **スタジオの状態更新**: `public/studio.js` は描画状態の更新後に `render()` と `sync()` を呼び、編集履歴に変更前の状態をスナップショットとして保存します。
  - 根拠: [public/studio.js:L518-L519](../../public/studio.js#L518-L519), [public/studio.js:L324-L345](../../public/studio.js#L324-L345), [public/studio.js:L329-L334](../../public/studio.js#L329-L334)
- **Canvas 描画**: `public/parts.js` の描画処理は Canvas の状態を `save` と `restore` で囲み、位置と拡大率を適用してからパーツを描きます。
  - 根拠: [public/parts.js:L274-L289](../../public/parts.js#L274-L289)
- **Worker の永続化**: `src/worker.js` は部屋状態を `room` テーブルの JSON 文字列として保存し、パネル画像を別の `panels` テーブルに保持します。
  - 根拠: [src/worker.js:L317-L320](../../src/worker.js#L317-L320), [src/worker.js:L408-L415](../../src/worker.js#L408-L415), [src/worker.js:L737-L739](../../src/worker.js#L737-L739)
- **CodeKB フックの処理**: CodeKB フックはシェルコマンドを単純コマンドへ分割し、前置きやラッパーを除去してコミット先リポジトリを特定した後、Factory の `codekb` サブコマンドを呼び出します。
  - 根拠: [.claude/hooks/codekb.py:L36-L60](../../.claude/hooks/codekb.py#L36-L60), [.claude/hooks/codekb.py:L62-L89](../../.claude/hooks/codekb.py#L62-L89), [.claude/hooks/codekb.py:L150-L171](../../.claude/hooks/codekb.py#L150-L171), [.claude/hooks/codekb.py:L207-L218](../../.claude/hooks/codekb.py#L207-L218)

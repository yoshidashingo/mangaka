# 品質評価

## テスト

- package.jsonのnpm testは5つのテストファイルを実行した後、scripts/check-local.mjsを実行する。
  - 根拠: [package.json:L7-L9](../../package.json#L7-L9)
- テストには、CSPで動かない書き方の確認、コマ数候補、招待・4席・復帰・認証と公開範囲、作画スタジオに関するケースがある。
  - 根拠: [test/markup.test.mjs:L17-L42](../../test/markup.test.mjs#L17-L42), [test/panel-plan.test.mjs:L5-L60](../../test/panel-plan.test.mjs#L5-L60), [test/room.test.mjs:L69-L87](../../test/room.test.mjs#L69-L87), [test/studio.test.mjs:L10-L21](../../test/studio.test.mjs#L10-L21)
- scripts/art-test.mjsは幅1280、320、390、768ピクセルの画面を用意する。
  - 根拠: [scripts/art-test.mjs:L34-L46](../../scripts/art-test.mjs#L34-L46)
- scripts/check-local.mjsはtest/room.test.mjsとtest/lobby.test.mjsを実行する。
  - 根拠: [scripts/check-local.mjs:L50-L65](../../scripts/check-local.mjs#L50-L65)
- デプロイ文書はNode.js 22.19.0以上を要件とし、ブラウザー試験にPlaywright用Chromiumを使うとしている。
  - 根拠: [docs/deployment.md:L45-L57](../../docs/deployment.md#L45-L57)
- `package.json` は `preflight` スクリプトを定義し、`node scripts/preflight.mjs` を実行します。
  - 根拠: [package.json:L7-L9](../../package.json#L7-L9)

## lint

該当なし: 提供されたfindingsにはlint設定やlint実行の記録がありません。 (確認した範囲: package.json, scripts/preflight.mjs, README.md)

## CI/CD

該当なし: 提供されたfindingsにはCI設定やCI実行結果の記録がありません。 (確認した範囲: package.json, scripts/preflight.mjs, docs/deployment.md)

## 文書

- READMEから、デモ仕様、製品の受入条件案、判断が必要な項目を記録するナレッジベースへ案内されている。
  - 根拠: [README.md:L34-L39](../../README.md#L34-L39)
- docs/deployment.mdには「構成」「検証」「データの扱い」の各節がある。
  - 根拠: [docs/deployment.md:L6-L28](../../docs/deployment.md#L6-L28), [docs/deployment.md:L43-L57](../../docs/deployment.md#L43-L57), [docs/deployment.md:L73-L86](../../docs/deployment.md#L73-L86)
- demo/practice.htmlのJavaScriptには、スプライトシート分割や画面演出・ゲーム進行状態を示す日本語のセクション見出しがある。
  - 根拠: [demo/practice.html:L2639-L2641](../../demo/practice.html#L2639-L2641), [demo/practice.html:L2970-L2972](../../demo/practice.html#L2970-L2972)
- public/qr.jsにはQRCodeの著作権・MITライセンス表記とApache License 2.0の文面が含まれる。
  - 根拠: [public/qr.js:L1-L18](../../public/qr.js#L1-L18), [public/qr.js:L22-L222](../../public/qr.js#L22-L222)
- src/worker.jsのコメントは、リリースごとにpackage.jsonとWorker内の表示用番号を上げるよう求めている。
  - 根拠: [src/worker.js:L3-L5](../../src/worker.js#L3-L5)
- Factory手順書にはrunで残す証跡の節があり、requirementsとspecの独立レビュー通過後に受入条件と判断をナレッジベースへ反映すると記載されている。
  - 根拠: [docs/knowledge/factory.md:L14-L19](../../docs/knowledge/factory.md#L14-L19), [docs/knowledge/factory.md:L18-L19](../../docs/knowledge/factory.md#L18-L19)

## 技術的負債

- demo/practice.htmlにはCSSとJavaScriptが同じHTMLファイル内にあり、機能が増えると変更箇所の切り分けや保守が難しくなる可能性がある。 (推定)
  - 根拠: [demo/practice.html:L6-L9](../../demo/practice.html#L6-L9), [demo/practice.html:L1951-L1955](../../demo/practice.html#L1951-L1955), [demo/practice.html:L3180-L3182](../../demo/practice.html#L3180-L3182)
- デプロイ文書によると、配備用の処理はまだスクリプト化されていない。
  - 根拠: [docs/deployment.md:L61-L62](../../docs/deployment.md#L61-L62)
- docs/deployment.mdではdemo/を配備の許可リストと静的ファイルに含めないとしている。
  - 根拠: [docs/deployment.md:L28](../../docs/deployment.md#L28)
- reference/mangaka\_ni\_narou.htmlには空のcatchが2箇所あり、そこで例外の原因を画面やログから追いにくくなる可能性がある。 (推定)
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3753](../../reference/mangaka_ni_narou.html#L3746-L3753), [reference/mangaka\_ni\_narou.html:L5297-L5303](../../reference/mangaka_ni_narou.html#L5297-L5303)
- 作成時刻が分からない旧部屋は、自動削除せず明示的な移行対象として残す。
  - 根拠: [src/worker.js:L308-L315](../../src/worker.js#L308-L315)
- 部屋要求時には状態形式と期限を検査し、状態が無効な部屋を404にする。
  - 根拠: [src/worker.js:L397-L400](../../src/worker.js#L397-L400)
- 検証記録はSafari、Firefox、iOS、Androidの実機やCloudflareへのデプロイ後の通信を追加確認事項として挙げている。
  - 根拠: [docs/knowledge/verification.md:L36-L39](../../docs/knowledge/verification.md#L36-L39)
- Factoryの正式runとモデルレビューは未実行と記録されている。
  - 根拠: [docs/knowledge/factory.md:L4-L5](../../docs/knowledge/factory.md#L4-L5)

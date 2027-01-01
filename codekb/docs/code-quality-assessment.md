# 品質評価

## テスト

- `npm test` は6つのNodeテストファイルを `node --test` で実行し、その後 `scripts/check-local.mjs` を実行します。
  - 根拠: [package.json:L7-L10](../../package.json#L7-L10)
- 資料によると、`npm test` は割り当て、期限、作画、HTTP、複数ブラウザーの通し、再起動後の復元を確認します。`npm run preflight` は認証情報なしで配備ドライランを行います。
  - 根拠: [docs/deployment.md:L55-L57](../../docs/deployment.md#L55-L57)
- ブラウザーフロー用スクリプトでは、アート結果を4画面幅で確認し、モバイルで投票から作画まで進め、デモの合成PNGを確認し、作画中の再読み込み後に締切と吹き出しの編集内容を確かめています。
  - 根拠: [scripts/art-test.mjs:L34-L68](../../scripts/art-test.mjs#L34-L68), [scripts/mobile-flow.mjs:L45-L77](../../scripts/mobile-flow.mjs#L45-L77), [scripts/demo-test.mjs:L17-L32](../../scripts/demo-test.mjs#L17-L32), [scripts/handoff.mjs:L119-L140](../../scripts/handoff.mjs#L119-L140)
- 作画スタジオのテストは、node:test の入れ子テスト内でブラウザー操作を検証し、pageerror のメッセージを集めて、最後に配列が空であることをアサートします。
  - 根拠: [test/studio.test.mjs:L1-L16](../../test/studio.test.mjs#L1-L16), [test/studio.test.mjs:L48-L50](../../test/studio.test.mjs#L48-L50), [test/studio.test.mjs:L837-L838](../../test/studio.test.mjs#L837-L838)
- package.json は npm run preflight を node scripts/preflight.mjs に割り当てています。
  - 根拠: [package.json:L8](../../package.json#L8)
- test/studio.test.mjs は node:test と Playwright を使うブラウザーテストで、ペンと塗り、吹き出し・擬音・効果線、タッチ操作、拡大表示、履歴、PNG提出、下書き復元を確認します。
  - 根拠: [test/studio.test.mjs:L1-L21](../../test/studio.test.mjs#L1-L21), [test/studio.test.mjs:L48-L112](../../test/studio.test.mjs#L48-L112), [test/studio.test.mjs:L114-L157](../../test/studio.test.mjs#L114-L157), [test/studio.test.mjs:L159-L257](../../test/studio.test.mjs#L159-L257), [test/studio.test.mjs:L259-L307](../../test/studio.test.mjs#L259-L307), [test/studio.test.mjs:L350-L373](../../test/studio.test.mjs#L350-L373), [test/studio.test.mjs:L394-L427](../../test/studio.test.mjs#L394-L427)

## lint

該当なし: 提示された findings には lint、フォーマット、静的解析の設定や実行結果に関する記述がありません。 (確認した範囲: package.json, scripts/check-local.mjs, scripts/preflight.mjs, .github/workflows/codekb.yml)

## CI/CD

- 資料では、版を上げる変更にCodeKB文書の作り直しを含めるよう案内しています。漏れると `npm test`、`npm run preflight`、GitHub Actions の `CodeKB` が失敗すると記載され、0.0.4は例外とされています。
  - 根拠: [docs/deployment.md:L97-L106](../../docs/deployment.md#L97-L106)
- 提示されたGitHub Actionsワークフローには、Ubuntu上で動くCodeKBジョブがあります。
  - 根拠: [.github/workflows/codekb.yml:L9-L20](../../.github/workflows/codekb.yml#L9-L20), [.github/workflows/codekb.yml:L11-L20](../../.github/workflows/codekb.yml#L11-L20)

## 文書

- READMEはナレッジベース、検証記録、Cloudflareと類似事例の調査、Factoryの取り込み手順を案内しています。
  - 根拠: [README.md:L34-L39](../../README.md#L34-L39)
- `docs/deployment.md`は配信構成、確認済み・未確認の本番設定、検証手順、配備前後の注意、データの扱い、版の記録、CodeKB更新手順を記載します。ルーム仕様と作画ツールの試し方は別の知識文書へ案内しています。
  - 根拠: [docs/deployment.md:L1-L4](../../docs/deployment.md#L1-L4), [docs/deployment.md:L6-L10](../../docs/deployment.md#L6-L10), [docs/deployment.md:L12-L28](../../docs/deployment.md#L12-L28), [docs/deployment.md:L30-L42](../../docs/deployment.md#L30-L42), [docs/deployment.md:L43-L57](../../docs/deployment.md#L43-L57), [docs/deployment.md:L59-L71](../../docs/deployment.md#L59-L71), [docs/deployment.md:L73-L78](../../docs/deployment.md#L73-L78), [docs/deployment.md:L80-L95](../../docs/deployment.md#L80-L95), [docs/deployment.md:L97-L106](../../docs/deployment.md#L97-L106)
- `codekb-gate.mjs` は例外版以外で、記録された8文書のSHA-256、対象コミットの履歴上の位置、文書化されたpackage versionと現在のversionの一致を検査します。
  - 根拠: [scripts/codekb-gate.mjs:L17-L26](../../scripts/codekb-gate.mjs#L17-L26), [scripts/codekb-gate.mjs:L29-L33](../../scripts/codekb-gate.mjs#L29-L33)

## 技術的負債

- 配備用の一時コピーを作って設定を切り替える処理は、資料上まだスクリプト化されていません。現在の設定のまま配備すると旧URLが無効になり、移動できなくなるおそれがあるとも記載されています。
  - 根拠: [docs/deployment.md:L9-L10](../../docs/deployment.md#L9-L10), [docs/deployment.md:L61-L62](../../docs/deployment.md#L61-L62)
- 参照HTMLではBroadcastChannelやIndexedDBの一部エラーを空のcatchで無視しています。失敗時に原因を利用者やログから追いにくくなる可能性があります。 (推定)
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3753](../../reference/mangaka_ni_narou.html#L3746-L3753), [reference/mangaka\_ni\_narou.html:L5297-L5303](../../reference/mangaka_ni_narou.html#L5297-L5303), [reference/mangaka\_ni\_narou.html:L5315-L5327](../../reference/mangaka_ni_narou.html#L5315-L5327)
- 検証文書はSafari・Firefox・iOS・Androidの実機差、実測筆圧、複数指操作、アクセシビリティ、Cloudflareへのデプロイ後の確認などを追加検証項目として挙げています。
  - 根拠: [docs/knowledge/verification.md:L34-L39](../../docs/knowledge/verification.md#L34-L39), [docs/knowledge/verification.md:L36-L39](../../docs/knowledge/verification.md#L36-L39)

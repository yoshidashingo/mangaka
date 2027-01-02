# 品質評価

## テスト

- package.json の test スクリプトは Node.js のテストランナーで6ファイルを実行し、その後 scripts/check-local.mjs を実行する。
  - 根拠: [package.json:L9](../../package.json#L9)
- デプロイ文書は npm test の確認対象として、コマ割当、期限と締切、作画、HTTP通信、複数ブラウザーでの通し、再起動後の復元を挙げている。
  - 根拠: [docs/deployment.md:L55-L57](../../docs/deployment.md#L55-L57)
- scripts/check-local.mjs は、再起動後にローカル SQLite から部屋を復元したことを示す結果を記録する。
  - 根拠: [scripts/check-local.mjs:L50-L65](../../scripts/check-local.mjs#L50-L65)
- test/studio.test.mjs は Chromium を起動し、固定サンプルを使った検証を行い、ページエラーが空であることを確認する。
  - 根拠: [test/studio.test.mjs:L10-L21](../../test/studio.test.mjs#L10-L21), [test/studio.test.mjs:L48-L71](../../test/studio.test.mjs#L48-L71), [test/studio.test.mjs:L837-L838](../../test/studio.test.mjs#L837-L838)
- scripts/art-test.mjs は幅1280、320、390、768のページを作成し、\#artRetry の表示を待つ。
  - 根拠: [scripts/art-test.mjs:L30-L68](../../scripts/art-test.mjs#L30-L68), [scripts/art-test.mjs:L69-L86](../../scripts/art-test.mjs#L69-L86)

## lint

該当なし: lint の実行や設定に関する該当 findings はありません。 (確認した範囲: ./)

## CI/CD

- .github/workflows/codekb.yml は scripts/codekb-gate.mjs を実行する。
  - 根拠: [.github/workflows/codekb.yml:L2-L20](../../.github/workflows/codekb.yml#L2-L20)
- デプロイ文書によると、GitHub Actions の CodeKB は版と CodeKB の対応を確認し、版を上げる PR では codekb status でソースの最新内容を説明しているか確認する。下書きの作成と保存は CI では実行しない。
  - 根拠: [docs/deployment.md:L102-L109](../../docs/deployment.md#L102-L109), [docs/deployment.md:L109](../../docs/deployment.md#L109)

## 文書

- README は docs/knowledge/README.md を案内し、そこにデモ仕様、製品の受入条件案、判断が必要な項目を要求IDごとに記録すると説明する。
  - 根拠: [README.md:L34-L39](../../README.md#L34-L39)
- docs/deployment.md はオンライン試遊のルーム仕様を説明する文書へリンクしている。
  - 根拠: [docs/deployment.md:L3-L4](../../docs/deployment.md#L3-L4)
- docs/knowledge/README.md は、表の「デモでの挙動」がソースから観測した内容であると案内する。
  - 根拠: [docs/knowledge/README.md:L31-L45](../../docs/knowledge/README.md#L31-L45)
- public/studio.js のコメントは、インク層を変更するコマンドのピクセルを保存し、ジェスチャーを一つのステップとして扱うと記す。また、手動送信では PNG 化前に描画中の最後の曲線を確定すると説明する。
  - 根拠: [public/studio.js:L324-L325](../../public/studio.js#L324-L325), [public/studio.js:L674-L675](../../public/studio.js#L674-L675)

## 技術的負債

- デプロイ文書によると、一時コピーを使う配備処理はまだスクリプト化されていない。
  - 根拠: [docs/deployment.md:L61-L68](../../docs/deployment.md#L61-L68)
- reference/mangaka\_ni\_narou.html に空の catch ブロックが2か所あり、これらの catch 内では例外を記録しないため、原因追跡の手掛かりが不足する。 (推定)
  - 根拠: [reference/mangaka\_ni\_narou.html:L2399-L2403](../../reference/mangaka_ni_narou.html#L2399-L2403), [reference/mangaka\_ni\_narou.html:L2633-L2636](../../reference/mangaka_ni_narou.html#L2633-L2636)

# 品質評価

## テスト

- npm testはNodeのテストランナーで6つのテストファイルを実行し、成功後にscripts/check-local.mjsを実行する。
  - 根拠: [package.json:L7-L10](../../package.json#L7-L10)
- 配備資料はnpm testの確認範囲として、コマの割り振り、期限と締切、作画、HTTP通信、複数ブラウザーでの通し動作、再起動後の復元を挙げている。
  - 根拠: [docs/deployment.md:L47-L56](../../docs/deployment.md#L47-L56)
- check-local.mjsは通常、ルームとロビーのテストを実行し、再起動後のローカルSQLiteからのルーム復元を確認する。MANGAKA\_TIMEOUT\_TEST=1の場合はロビーのテストのみを実行する。
  - 根拠: [scripts/check-local.mjs:L30-L65](../../scripts/check-local.mjs#L30-L65)
- 作画テストには外部リクエストの遮断、320・390・768ピクセル幅、タッチ操作の中断、ページエラーの検査が含まれる。
  - 根拠: [test/studio.test.mjs:L8-L20](../../test/studio.test.mjs#L8-L20), [test/studio.test.mjs:L259-L300](../../test/studio.test.mjs#L259-L300), [test/studio.test.mjs:L705-L745](../../test/studio.test.mjs#L705-L745), [test/studio.test.mjs:L834-L838](../../test/studio.test.mjs#L834-L838)
- READMEは、現行デモについて同じブラウザーの3タブで作画・上映・PNG保存を確認したと記載している。
  - 根拠: [README.md:L37](../../README.md#L37)

## lint

該当なし: 専用のlint設定や実行スクリプトに関する所見はない。 (確認した範囲: ./)

## CI/CD

- GitHub ActionsのCodeKBワークフローはcodekb-gateを実行し、codekb statusの結果がcurrentかを検査する処理を含む。
  - 根拠: [.github/workflows/codekb.yml:L2-L20](../../.github/workflows/codekb.yml#L2-L20), [.github/workflows/codekb.yml:L21-L37](../../.github/workflows/codekb.yml#L21-L37)
- 配備資料によると、CIでは下書きの作成と保存を実行せず、版を上げるPRでCodeKBがソースの最新を説明しているか確認する。
  - 根拠: [docs/deployment.md:L103-L112](../../docs/deployment.md#L103-L112)
- CodeKBゲートは版0.0.4を免除し、それ以外では記録された文書が8件であることと各文書のハッシュ、記録されたコミットの祖先関係、そのコミットのpackage.jsonの版を検査する。
  - 根拠: [scripts/codekb-gate.mjs:L8-L33](../../scripts/codekb-gate.mjs#L8-L33)

## 文書

- READMEは配信前の検証方法と、要求IDごとの仕様・受入条件案を記録したナレッジベースを案内している。
  - 根拠: [README.md:L6-L10](../../README.md#L6-L10), [README.md:L34-L39](../../README.md#L34-L39)
- ナレッジベースの索引は最新のルーム仕様と試遊手順を優先し、それ以下を当初の3人限定版の記録と位置づけ、受入条件案を製品版の提案としている。
  - 根拠: [docs/knowledge/README.md:L1-L7](../../docs/knowledge/README.md#L1-L7), [docs/knowledge/README.md:L43-L45](../../docs/knowledge/README.md#L43-L45)
- 版を上げる変更では、本人がCodeKBのdraft・show・saveを実行して生成物をコミットし、PRをマージコミットで取り込む手順が定められている。
  - 根拠: [docs/deployment.md:L103-L110](../../docs/deployment.md#L103-L110)

## 技術的負債

- 配備資料によると、許可リストを通した一時コピーで配備先と設定を固定する処理はまだスクリプト化されていない。現在の設定のまま配備すると旧URLが無効になり、移動できなくなるおそれがある。
  - 根拠: [docs/deployment.md:L8-L10](../../docs/deployment.md#L8-L10), [docs/deployment.md:L61-L62](../../docs/deployment.md#L61-L62)
- デモの見本作画と代筆見本は「遅刻寸前の勇者」の4コマに限定される。
  - 根拠: [demo/practice.html:L3433-L3435](../../demo/practice.html#L3433-L3435), [demo/practice.html:L3466-L3467](../../demo/practice.html#L3466-L3467)
- デモと参照版の音響処理には空のcatchがあり、そこで捕捉したエラーはその処理から報告されない。
  - 根拠: [demo/practice.html:L2402-L2404](../../demo/practice.html#L2402-L2404), [demo/practice.html:L2633-L2637](../../demo/practice.html#L2633-L2637), [reference/mangaka\_ni\_narou.html:L2399-L2403](../../reference/mangaka_ni_narou.html#L2399-L2403), [reference/mangaka\_ni\_narou.html:L2632-L2636](../../reference/mangaka_ni_narou.html#L2632-L2636)
- 作画メモでは、実機の筆圧、低メモリ端末、ソフトキーボード使用時の操作性を要確認としている。
  - 根拠: [docs/knowledge/drawing-trial.md:L31-L33](../../docs/knowledge/drawing-trial.md#L31-L33)
- CodeKBフックはbash -cの中やスクリプトの中で行うコミットを読み取らない。
  - 根拠: [.claude/hooks/codekb.py:L7-L9](../../.claude/hooks/codekb.py#L7-L9)
- 作画メモは再読込後の下書きを再編集できないと記す一方、作画テストには下書き項目の種類を確認する処理があるため、メモの対象版を確認する必要がある。 (推定)
  - 根拠: [docs/knowledge/drawing-trial.md:L3-L7](../../docs/knowledge/drawing-trial.md#L3-L7), [test/studio.test.mjs:L223-L256](../../test/studio.test.mjs#L223-L256)
- CodeKBフックは、コミット前に候補が存在してもFactoryが見つからない場合、検査していない旨を通知するだけでコミットを拒否しない。
  - 根拠: [.claude/hooks/codekb.py:L221-L226](../../.claude/hooks/codekb.py#L221-L226)

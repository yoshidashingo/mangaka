# 品質評価

## テスト

- 配信資料は、`npm test`の確認対象としてコマ割り、期限と締切、作画、HTTP通信、複数ブラウザーでの通し、再起動後の復元を挙げています。
  - 根拠: [docs/deployment.md:L16-L26](../../docs/deployment.md#L16-L26), [docs/deployment.md:L24-L26](../../docs/deployment.md#L24-L26)
- `npm test`は4つのNodeテストファイルを実行した後、`scripts/check-local.mjs`を実行します。
  - 根拠: [package.json:L6-L8](../../package.json#L6-L8)
- `test/client.test.mjs`はNode組み込みのtest runnerをimportし、`test/expiry.test.mjs`は各DOで実SQLiteを使う旨を記し、`scripts/check-local.mjs`は`test/room.test.mjs`と`test/lobby.test.mjs`を実行します。
  - 根拠: [test/client.test.mjs:L1-L5](../../test/client.test.mjs#L1-L5), [test/expiry.test.mjs:L10-L12](../../test/expiry.test.mjs#L10-L12), [scripts/check-local.mjs:L50-L64](../../scripts/check-local.mjs#L50-L64)
- `test/studio.test.mjs`はPlaywrightで`createStudio`を初期化し、描画ツール、塗りつぶし、取り消し、狭い画面での描画を検査します。
  - 根拠: [test/studio.test.mjs:L17-L22](../../test/studio.test.mjs#L17-L22), [test/studio.test.mjs:L66-L104](../../test/studio.test.mjs#L66-L104), [test/studio.test.mjs:L227-L238](../../test/studio.test.mjs#L227-L238), [test/studio.test.mjs:L5](../../test/studio.test.mjs#L5)
- `test/panel-plan.test.mjs`は標準のコマ数候補、不正または未決定の人数・コマ数で割り当てないこと、席順や返却値の変更が他ラウンドや次の作品に波及しないことを検査します。
  - 根拠: [test/panel-plan.test.mjs:L5-L27](../../test/panel-plan.test.mjs#L5-L27), [test/panel-plan.test.mjs:L30-L49](../../test/panel-plan.test.mjs#L30-L49), [test/panel-plan.test.mjs:L51-L61](../../test/panel-plan.test.mjs#L51-L61)
- 通常モードのロビーテストは、3人で6コマまたは3コマ、2人で4コマまたは6コマ、4人で4コマの5シナリオを実行します。
  - 根拠: [test/lobby.test.mjs:L449-L453](../../test/lobby.test.mjs#L449-L453)
- 作画スタジオのテストは、Gペンで筆圧が高いほど、また速度が遅いほど線幅が増すことを確認し、丸ペンとマーカーではサンプル条件を変えても線幅が一定であることを確認します。
  - 根拠: [test/studio.test.mjs:L54-L63](../../test/studio.test.mjs#L54-L63)
- ロビーテストは保存したPNGをデコードし、各コマのピクセルダイジェストを期待値と照合します。欠落コマを指定した場合は、そのコマのダイジェストが期待値と異なることを確認します。
  - 根拠: [test/lobby.test.mjs:L92-L120](../../test/lobby.test.mjs#L92-L120)

## lint

- 調査結果では、`package.json`のscriptsに独立したlintスクリプトは宣言されていないと記録されています。
  - 根拠: [package.json:L6-L9](../../package.json#L6-L9)

## CI/CD

該当なし: 提供された調査結果にCI設定またはCI実行結果を示す項目はありません。 (確認した範囲: ./)

## 文書

- `docs/knowledge/README.md`はナレッジベースの入口で、機能別仕様、オンライン版受入仕様、検証記録、調査、現行ルーム仕様などへ案内し、デモ挙動の記録をソースから観測した内容として区別しています。
  - 根拠: [docs/knowledge/README.md:L31-L45](../../docs/knowledge/README.md#L31-L45), [docs/knowledge/README.md:L43-L45](../../docs/knowledge/README.md#L43-L45)
- `public/index.html`には、原稿とペンネームの共有、PNG保存、各回90秒の作画、時間切れ時の自動提出について利用案内があります。
  - 根拠: [public/index.html:L28](../../public/index.html#L28), [public/index.html:L41](../../public/index.html#L41)
- コード内コメントには、ゲーム計画の意図、検証ステージの設定制約、期限切れや古いルーム状態の扱いが記されています。
  - 根拠: [src/panel-plan.mjs:L9-L10](../../src/panel-plan.mjs#L9-L10), [scripts/stage.mjs:L21-L32](../../scripts/stage.mjs#L21-L32), [src/worker.js:L178-L185](../../src/worker.js#L178-L185)
- 候補ファイルが存在してもFactoryが見つからない場合、`before_commit`は候補を検査せず警告メッセージだけを返し、この分岐ではコミット拒否を返しません。
  - 根拠: [.claude/hooks/codekb.py:L221-L227](../../.claude/hooks/codekb.py#L221-L227)

## 技術的負債

- 配信資料は、`workers_dev`が無効な設定のまま公開試遊版がworkers.dev URLで配信されており、その設定で配備するとURLが無効になるおそれを記録しています。安全な配備用コピーを作る処理はスクリプト化されていません。
  - 根拠: [docs/deployment.md:L8-L10](../../docs/deployment.md#L8-L10), [docs/deployment.md:L30-L35](../../docs/deployment.md#L30-L35)
- ロックファイルには、プラットフォーム標準の`DOMException`を使うよう勧めるdeprecated表示があります。
  - 根拠: [package-lock.json:L1791-L1797](../../package-lock.json#L1791-L1797)
- 同じHTML文書にページ内CSS、JavaScript、`state`オブジェクトが含まれる構成から、変更時に追う範囲が広がり、保守負荷につながる可能性があります。 (推定)
  - 根拠: [reference/mangaka\_ni\_narou.html:L1407-L1409](../../reference/mangaka_ni_narou.html#L1407-L1409), [reference/mangaka\_ni\_narou.html:L1950-L1954](../../reference/mangaka_ni_narou.html#L1950-L1954), [reference/mangaka\_ni\_narou.html:L3126-L3149](../../reference/mangaka_ni_narou.html#L3126-L3149)

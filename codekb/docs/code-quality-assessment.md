# 品質評価

## テスト

- 2026年12月10日に、当時のデモで20件のブラウザー検証を実行した記録がある。自動テストのコードは、追跡しているファイルに見当たらない。 (推定)
  - 根拠: [docs/knowledge/verification.md:L3](../../docs/knowledge/verification.md#L3), [docs/knowledge/verification.md:L4](../../docs/knowledge/verification.md#L4)

## lint

該当なし: lintや整形の設定ファイルがない。 (確認した範囲: ./)

## CI/CD

該当なし: CIや配備の設定ファイルがない。 (確認した範囲: ./)

## 文書

- デモの挙動と受入条件案を機能IDごとに対応させ、根拠の行番号も付けている。検証済みの範囲と未検証の項目も分かれている。
  - 根拠: [docs/knowledge/game-flow.md:L5](../../docs/knowledge/game-flow.md#L5), [docs/knowledge/verification.md:L27](../../docs/knowledge/verification.md#L27)

## 技術的負債

- 仕様文書は、今より前のデモを説明している。文書は原本を123,645バイトとするが、現在のHTMLは209,918バイト。文書の行番号も今の位置と合わない。たとえばCPUの脱稿は6.4秒からと書かれているが、コードは7.4秒から。お題とルーレットも、文書は4つと14回、コードは6つと18回。
  - 根拠: [docs/knowledge/README.md:L4](../../docs/knowledge/README.md#L4), [docs/knowledge/game-flow.md:L13](../../docs/knowledge/game-flow.md#L13), [reference/mangaka\_ni\_narou .html:L3928](../../reference/mangaka_ni_narou%20.html#L3928), [docs/knowledge/game-flow.md:L11](../../docs/knowledge/game-flow.md#L11), [reference/mangaka\_ni\_narou .html:L3618](../../reference/mangaka_ni_narou%20.html#L3618), [reference/mangaka\_ni\_narou .html:L3620](../../reference/mangaka_ni_narou%20.html#L3620), [reference/mangaka\_ni\_narou .html:L2120](../../reference/mangaka_ni_narou%20.html#L2120)
- 文書のリンクは `mangaka_ni_narou.html` を指すが、実際のファイル名には拡張子の前に空白があるため、開けない。
  - 根拠: [README.md:L10](../../README.md#L10), [docs/knowledge/README.md:L3](../../docs/knowledge/README.md#L3), [reference/mangaka\_ni\_narou .html:L1](../../reference/mangaka_ni_narou%20.html#L1)
- 別タブ同期では、全コマの指示が全員のタブに届く。同じ担当枠を複数のタブが選んでも止めず、提出したタブが担当者かどうかも確認しない。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3764](../../reference/mangaka_ni_narou%20.html#L3764), [reference/mangaka\_ni\_narou .html:L3743](../../reference/mangaka_ni_narou%20.html#L3743), [reference/mangaka\_ni\_narou .html:L3796](../../reference/mangaka_ni_narou%20.html#L3796), [docs/knowledge/verification.md:L23](../../docs/knowledge/verification.md#L23)
- 待機枠を強制補完しても、他のタブに伝わらない。タブごとに進行が食い違う。
  - 根拠: [reference/mangaka\_ni\_narou .html:L4185-L4197](../../reference/mangaka_ni_narou%20.html#L4185-L4197), [docs/knowledge/verification.md:L22](../../docs/knowledge/verification.md#L22)
- 本棚への書き込みは、トランザクションの失敗を確認しない。保存できなくても利用者に知らせない。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5468-L5472](../../reference/mangaka_ni_narou%20.html#L5468-L5472), [docs/knowledge/verification.md:L24](../../docs/knowledge/verification.md#L24)
- ルーレットが動いている間も開始でき、途中で別のお題に変わるおそれがある。止める処理は、ルーレットのボタンを無効にすることだけ。 (推定)
  - 根拠: [reference/mangaka\_ni\_narou .html:L3617](../../reference/mangaka_ni_narou%20.html#L3617), [reference/mangaka\_ni\_narou .html:L3633](../../reference/mangaka_ni_narou%20.html#L3633), [reference/mangaka\_ni\_narou .html:L3854-L3857](../../reference/mangaka_ni_narou%20.html#L3854-L3857)
- 時間切れの処理は、文字入力の画面を閉じる `closeTextModal` を呼ばない。入力中の画面が開いたまま残る。
  - 根拠: [reference/mangaka\_ni\_narou .html:L4124-L4146](../../reference/mangaka_ni_narou%20.html#L4124-L4146), [reference/mangaka\_ni\_narou .html:L4770](../../reference/mangaka_ni_narou%20.html#L4770)
- 共有をキャンセルした場合も失敗と同じ扱いになり、PNGのダウンロードが始まる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5441-L5449](../../reference/mangaka_ni_narou%20.html#L5441-L5449)
- viewportで拡大を禁止している。人数の選択は `div` のクリックで行うため、キーボードでは操作できない。
  - 根拠: [reference/mangaka\_ni\_narou .html:L4](../../reference/mangaka_ni_narou%20.html#L4), [reference/mangaka\_ni\_narou .html:L1470](../../reference/mangaka_ni_narou%20.html#L1470)

# 業務概要

## 業務領域

- 2〜4人で漫画をリレーして描くブラウザーゲーム。共通のお題と、担当者だけに見せる指示をもとにコマを描き、上映してから1枚のPNGにまとめる。
  - 根拠: [README.md:L3](../../README.md#L3), [README.md:L4](../../README.md#L4)
- リポジトリは製品版の実装前の調査段階にあり、成果物はデモ原本、要求の初版、検証記録。サーバー側のコードはまだない。
  - 根拠: [README.md:L6](../../README.md#L6), [README.md:L43](../../README.md#L43)

## 目的

- 添付デモを一次資料とし、デモの挙動、製品の受入条件案、未決の判断を機能ID（`GAME`、`DRAW`、`WORK`、`NET`、`AI`）ごとに整理して、製品版の要求を起こす。
  - 根拠: [docs/knowledge/README.md:L3](../../docs/knowledge/README.md#L3), [README.md:L32](../../README.md#L32)

## 主な機能

- **遊び方の選択**: CPU共作、1台での回し描き、別タブの同時作画の3つから選ぶ。CPUは固定のサンプル原稿で空きコマを埋める。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1495](../../reference/mangaka_ni_narou%20.html#L1495), [reference/mangaka\_ni\_narou .html:L1496](../../reference/mangaka_ni_narou%20.html#L1496), [reference/mangaka\_ni\_narou .html:L1497](../../reference/mangaka_ni_narou%20.html#L1497), [README.md:L24](../../README.md#L24)
- **コマの割り振り**: 2人は4か6コマ、3人は6か3コマ、4人は4コマ。担当はコマ番号を人数で割った余りで決まる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3557](../../reference/mangaka_ni_narou%20.html#L3557), [reference/mangaka\_ni\_narou .html:L3558](../../reference/mangaka_ni_narou%20.html#L3558), [reference/mangaka\_ni\_narou .html:L3563](../../reference/mangaka_ni_narou%20.html#L3563), [reference/mangaka\_ni\_narou .html:L3564](../../reference/mangaka_ni_narou%20.html#L3564), [reference/mangaka\_ni\_narou .html:L3568](../../reference/mangaka_ni_narou%20.html#L3568), [reference/mangaka\_ni\_narou .html:L3839](../../reference/mangaka_ni_narou%20.html#L3839)
- **お題の決定**: 画面に表示するのは一覧の先頭6件。カードの選択、ルーレット、キーワードからの生成で決める。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3584](../../reference/mangaka_ni_narou%20.html#L3584), [reference/mangaka\_ni\_narou .html:L3605](../../reference/mangaka_ni_narou%20.html#L3605), [reference/mangaka\_ni\_narou .html:L3615](../../reference/mangaka_ni_narou%20.html#L3615), [reference/mangaka\_ni\_narou .html:L3648](../../reference/mangaka_ni_narou%20.html#L3648)
- **作画**: ペン、網点、バケツ、消しゴムに加え、吹き出し、擬音、3種の背景効果を使える。戻る、進むも備える。
  - 根拠: [reference/mangaka\_ni\_narou .html:L1625](../../reference/mangaka_ni_narou%20.html#L1625), [reference/mangaka\_ni\_narou .html:L1629](../../reference/mangaka_ni_narou%20.html#L1629), [reference/mangaka\_ni\_narou .html:L4646](../../reference/mangaka_ni_narou%20.html#L4646), [reference/mangaka\_ni\_narou .html:L4677](../../reference/mangaka_ni_narou%20.html#L4677), [reference/mangaka\_ni\_narou .html:L4378](../../reference/mangaka_ni_narou%20.html#L4378), [reference/mangaka\_ni\_narou .html:L4292](../../reference/mangaka_ni_narou%20.html#L4292)
- **上映**: 伏せたコマを先頭から順に開く。手動と、1.95秒間隔の自動を選べる。絵文字とコメントを画面に流せる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5129](../../reference/mangaka_ni_narou%20.html#L5129), [reference/mangaka\_ni\_narou .html:L5191](../../reference/mangaka_ni_narou%20.html#L5191), [reference/mangaka\_ni\_narou .html:L3047](../../reference/mangaka_ni_narou%20.html#L3047), [reference/mangaka\_ni\_narou .html:L5099](../../reference/mangaka_ni_narou%20.html#L5099)
- **完成デモと途中スキップ**: 固定の4人、4コマの完成デモをすぐ上映できる。作画の途中で残りのコマをサンプル原稿で埋め、上映へ進むこともできる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3432](../../reference/mangaka_ni_narou%20.html#L3432), [reference/mangaka\_ni\_narou .html:L3435](../../reference/mangaka_ni_narou%20.html#L3435), [reference/mangaka\_ni\_narou .html:L3461](../../reference/mangaka_ni_narou%20.html#L3461), [reference/mangaka\_ni\_narou .html:L3465](../../reference/mangaka_ni_narou%20.html#L3465)
- **保存と共有**: 全コマを1枚のPNGに合成し、保存、共有、ブラウザー内の本棚への自動保存を行う。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5345](../../reference/mangaka_ni_narou%20.html#L5345), [reference/mangaka\_ni\_narou .html:L5434](../../reference/mangaka_ni_narou%20.html#L5434), [reference/mangaka\_ni\_narou .html:L5457](../../reference/mangaka_ni_narou%20.html#L5457)
- **素材と音の調整**: 画像を取り込んで自動で切り出し、キャラクターやお題の絵を差し替えられる。BGM、効果音、ペンの音量も調整できる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L2796](../../reference/mangaka_ni_narou%20.html#L2796), [reference/mangaka\_ni\_narou .html:L2207](../../reference/mangaka_ni_narou%20.html#L2207)

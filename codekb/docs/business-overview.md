# 業務概要

## 業務領域

- 漫画のコマを分担し、一つの物語を共同制作するブラウザーゲームを扱う。
  - 根拠: [README.md:L1-L4](../../README.md#L1-L4), [public/index.html:L15-L25](../../public/index.html#L15-L25)

## 目的

- 漫画家になろうは、共通のお題と各自だけに配られる指示をもとに、2〜4人で漫画を描くゲームである。
  - 根拠: [README.md:L1-L4](../../README.md#L1-L4)
- 描いたコマと指示を順番に上映し、完成作品をPNGで保存できる。
  - 根拠: [public/index.html:L155-L156](../../public/index.html#L155-L156)

## 主な機能

- **ルームと進行**: オンライン試遊の部屋は4枠固定で、2〜4人全員が準備した後に主催者が手動で開始する。
  - 根拠: [README.md:L10](../../README.md#L10), [docs/knowledge/zoom-trial.md:L22-L32](../../docs/knowledge/zoom-trial.md#L22-L32)
- **同時作画**: 作画前にお題と指示を読む時間があり、各自が同時に描いた絵は上映まで他の参加者に公開されない。
  - 根拠: [public/index.html:L146-L156](../../public/index.html#L146-L156)
- **描画とパーツ編集**: 作画画面にはペン、網点、バケツ、消しゴムの道具と、吹き出しの操作がある。
  - 根拠: [public/studio.js:L61-L74](../../public/studio.js#L61-L74), [public/studio.js:L78-L82](../../public/studio.js#L78-L82)
- **参照用デモ**: 参照用デモにはCPU共作、1台回し描き、別タブ同期のモードがあり、別タブ同期は同じブラウザープロファイル内に限られる。
  - 根拠: [demo/practice.html:L3519-L3525](../../demo/practice.html#L3519-L3525), [README.md:L12-L14](../../README.md#L12-L14)
- **お題投票**: お題の投票で最多票が同数の場合は、その中から抽選する。
  - 根拠: [docs/knowledge/zoom-trial.md:L5-L12](../../docs/knowledge/zoom-trial.md#L5-L12)
- **公開一覧と番号入力**: オンライン試遊の公開一覧と番号入力は今後の対象です。
  - 根拠: [README.md:L10](../../README.md#L10)
- **音響ミキサー**: デモのミキサーではBGM・効果音・ペン音の音量を個別に調整し、BGMの曲調を切り替えられる。
  - 根拠: [demo/practice.html:L1834-L1867](../../demo/practice.html#L1834-L1867), [demo/practice.html:L2208-L2227](../../demo/practice.html#L2208-L2227)
- **上映の効果音**: 上映時には条件を満たすとコマの到着に合わせて効果音を再生し、利用者は効果音を切り替えられる。
  - 根拠: [public/screening.js:L113-L138](../../public/screening.js#L113-L138), [public/screening.js:L140-L153](../../public/screening.js#L140-L153), [public/screening.js:L250-L274](../../public/screening.js#L250-L274)
- **図形と色**: 作画画面では直線・四角・丸の図形を描き、色を選択したりスポイトで色を拾ったりできる。
  - 根拠: [public/studio.js:L5](../../public/studio.js#L5), [public/studio.js:L61-L70](../../public/studio.js#L61-L70), [public/studio.js:L408-L412](../../public/studio.js#L408-L412), [public/studio.js:L466-L486](../../public/studio.js#L466-L486), [public/studio.js:L550-L557](../../public/studio.js#L550-L557), [public/studio.js:L608-L617](../../public/studio.js#L608-L617)
- **擬音と効果線**: 作画画面では擬音スタンプを追加し、集中線・スピード線・フラッシュの効果を選べる。
  - 根拠: [public/studio.js:L6](../../public/studio.js#L6), [public/studio.js:L80-L84](../../public/studio.js#L80-L84), [public/studio.js:L489-L503](../../public/studio.js#L489-L503)
- **素材の取り込みと適用**: 参照デモではロゴ、背景、キャラクター・お題・バッジの画像を取り込み、シートを個別パーツに分割して適用できる。パーツ一覧には個別保存用のリンクがある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1793-L1820](../../reference/mangaka_ni_narou.html#L1793-L1820), [reference/mangaka\_ni\_narou.html:L2814-L2848](../../reference/mangaka_ni_narou.html#L2814-L2848), [reference/mangaka\_ni\_narou.html:L2925-L2937](../../reference/mangaka_ni_narou.html#L2925-L2937)
- **図形のプレビューと確定**: 直線・四角・丸の図形は、ドラッグ中にプレビューされ、操作を終えると確定する。
  - 根拠: [public/studio.js:L5](../../public/studio.js#L5), [public/studio.js:L207-L209](../../public/studio.js#L207-L209), [public/studio.js:L555-L557](../../public/studio.js#L555-L557), [public/studio.js:L576-L579](../../public/studio.js#L576-L579), [public/studio.js:L608-L617](../../public/studio.js#L608-L617), [public/studio.js:L626-L630](../../public/studio.js#L626-L630)

# 業務概要

## 業務領域

- 『漫画家になろう』は、共通のお題と各プレイヤー向けの秘密の指示に沿って2〜4人で漫画を描き、完成後に上映するブラウザーゲームです。
  - 根拠: [README.md:L1-L4](../../README.md#L1-L4), [reference/mangaka\_ni\_narou.html:L1458](../../reference/mangaka_ni_narou.html#L1458)

## 目的

- 中心体験は、各自が描いたコマを順番に上映し、最後に各自の指示を明かして、完成した漫画をPNGにできることです。
  - 根拠: [README.md:L3-L4](../../README.md#L3-L4)

## 主な機能

- **共同制作の流れ**: 画面は、ルーム作成と招待、共通のお題の選択、全員の準備完了後の開始、同時作画、原稿の提出、作品の上映とPNG保存を案内します。作画中の下書き自動保存と締切時の自動提出も実装されています。
  - 根拠: [public/index.html:L21-L27](../../public/index.html#L21-L27), [public/index.html:L41](../../public/index.html#L41), [public/app.js:L114-L135](../../public/app.js#L114-L135), [public/app.js:L166-L190](../../public/app.js#L166-L190), [public/app.js:L137-L163](../../public/app.js#L137-L163), [public/app.js:L166-L190](../../public/app.js#L166-L190), [public/app.js:L398-L402](../../public/app.js#L398-L402), [public/screening.js:L133-L175](../../public/screening.js#L133-L175), [public/screening.js:L259-L299](../../public/screening.js#L259-L299)
- **プレイ方式**: READMEに記載されたデモには、1人とCPU、1台での回し描き、同じブラウザー内の別タブでの同時作画があります。オンライン試遊の合意仕様では、4枠固定の部屋に2〜4人が参加し、準備後に主催者が開始します。
  - 根拠: [README.md:L26-L32](../../README.md#L26-L32), [docs/knowledge/zoom-trial.md:L7-L8](../../docs/knowledge/zoom-trial.md#L7-L8)
- **コマ割り計画**: 参加人数に応じて候補コマ数を返し、座席IDとコマ数からラウンドごとの担当を計画します。2人の場合は4または6コマです。
  - 根拠: [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L10-L32](../../src/panel-plan.mjs#L10-L32)

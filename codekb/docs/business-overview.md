# 業務概要

## 業務領域

- READMEでは、共通のお題と個人ごとの指示をもとに2〜4人で漫画を描くブラウザーゲームとして説明されている。
  - 根拠: [README.md:L3-L4](../../README.md#L3-L4)

## 目的

- オンライン試遊版は、2〜4人がコマを分担して一つの物語を作る漫画ゲームを提供する。
  - 根拠: [public/index.html:L5](../../public/index.html#L5), [public/index.html:L25](../../public/index.html#L25)

## 主な機能

- **作画からPNG出力まで**: 参加者が描いたコマを順番に上映し、最後に個別指示を明かして完成漫画を1枚のPNGにできる。
  - 根拠: [README.md:L3-L4](../../README.md#L3-L4)
- **作画機能**: 作画画面にはバケツツールと丸吹き出しを追加する操作がある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1620-L1654](../../reference/mangaka_ni_narou.html#L1620-L1654), [reference/mangaka\_ni\_narou.html:L1694-L1702](../../reference/mangaka_ni_narou.html#L1694-L1702)
- **素材カスタマイズ**: 素材カスタマイズUIは、キャラクター・お題・バッジのシートやロゴ・背景を読み込み、自動分割と外周の白背景透過を行い、個別PNGを保存できると案内している。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1793-L1819](../../reference/mangaka_ni_narou.html#L1793-L1819)
- **上映と保存UI**: 上映画面には、完成コマを順にめくる操作がある。
  - 根拠: [demo/practice.html:L1740-L1784](../../demo/practice.html#L1740-L1784)
- **上映と保存UI**: 上映画面には、1枚の漫画画像をPNGで保存する操作がある。
  - 根拠: [demo/practice.html:L1904-L1909](../../demo/practice.html#L1904-L1909)
- **開始設定**: 開始画面では参加人数を2〜4人、制限時間を90秒または3分から選び、CPU共作、1台回し描き、別タブ同期のプレイモードを選択できる。
  - 根拠: [demo/practice.html:L1468-L1498](../../demo/practice.html#L1468-L1498)
- **作画機能**: 作画画面ではGペン、丸ペン、ベタ太、網点、バケツ、消しゴム、パーツ移動・選択の各ツールを選べ、インク色とペンの太さを設定し、操作を戻す・進める・全消しできる。
  - 根拠: [demo/practice.html:L1622-L1654](../../demo/practice.html#L1622-L1654)
- **上映と保存UI**: 上映画面ではコマを手動でめくるほか、オート上映を切り替え、秘密の指示を表示できる。
  - 根拠: [demo/practice.html:L1748-L1753](../../demo/practice.html#L1748-L1753)
- **上映と保存UI**: 上映画面では絵文字のライブ反応、定型コメントと自由入力コメントの送信、ページ配置の切替を操作できる。
  - 根拠: [demo/practice.html:L1763-L1783](../../demo/practice.html#L1763-L1783)
- **音響ミキサー**: 音響ミキサーではBGM、効果音、Gペン執筆音の音量とBGMの曲調スタイルを調整でき、効果音を試聴できる。
  - 根拠: [demo/practice.html:L1834-L1878](../../demo/practice.html#L1834-L1878)
- **上映効果音**: 上映画面には効果音の切替ボタンがあり、パネルの表示に合わせて音を合成して再生する。
  - 根拠: [public/screening.js:L113-L138](../../public/screening.js#L113-L138), [public/screening.js:L140-L170](../../public/screening.js#L140-L170), [public/screening.js:L250-L274](../../public/screening.js#L250-L274)
- **制限時間とプレイモード**: 開始画面では、制限時間を90秒または3分から、プレイモードを1人＋CPU、1台回し描き、別タブ同期から選べる。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1486-L1497](../../reference/mangaka_ni_narou.html#L1486-L1497)
- **完成作品の自動保存と本棚管理**: 最終コマを公開すると、合成PNGを本棚用レコードとしてIndexedDBへ保存し、本棚から表示・PNGダウンロード・削除できます。IndexedDBへの保存に失敗した場合は、レコードをメモリ内の代替配列に追加します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L5173-L5176](../../reference/mangaka_ni_narou.html#L5173-L5176), [reference/mangaka\_ni\_narou.html:L5422](../../reference/mangaka_ni_narou.html#L5422), [reference/mangaka\_ni\_narou.html:L5457-L5473](../../reference/mangaka_ni_narou.html#L5457-L5473), [reference/mangaka\_ni\_narou.html:L5276-L5294](../../reference/mangaka_ni_narou.html#L5276-L5294), [reference/mangaka\_ni\_narou.html:L5475-L5514](../../reference/mangaka_ni_narou.html#L5475-L5514), [reference/mangaka\_ni\_narou.html:L5516-L5525](../../reference/mangaka_ni_narou.html#L5516-L5525)

# 業務概要

## 業務領域

- 共通のお題と各参加者だけに配られる指示をもとに、2〜4人で漫画を描くブラウザーゲームである。
  - 根拠: [README.md:L3](../../README.md#L3)

## 目的

- 共通テーマと秘密の指示に沿ってコマを描き、完成した作品を上映会として披露する体験を提供することが目的と読み取れる。 (推定)
  - 根拠: [reference/mangaka\_ni\_narou.html:L1457-L1459](../../reference/mangaka_ni_narou.html#L1457-L1459), [reference/mangaka\_ni\_narou.html:L1740-L1752](../../reference/mangaka_ni_narou.html#L1740-L1752)

## 主な機能

- **ロビーとゲーム開始**: 主催者がお題をカード、ルーレット、自由入力から選び、参加者の投票で決めることもできる。全員が準備完了を押すと、主催者が執筆を開始する。
  - 根拠: [public/index.html:L148](../../public/index.html#L148), [public/index.html:L150](../../public/index.html#L150)
- **オンライン試遊の進行条件**: オンライン試遊は4つの固定枠で、2〜4人が準備した後に主催者が手動で開始する。3人の場合は6コマが標準で、3コマの短編にも切り替えられる。公開一覧と番号入力は今後の対象である。
  - 根拠: [README.md:L10](../../README.md#L10)
- **作画と上映**: 参加者は自分用の指示を見て作画し、完成時または時間切れに提出する。完成後はコマと指示を順番に上映し、漫画をPNGとして保存できる。
  - 根拠: [public/index.html:L152](../../public/index.html#L152), [public/index.html:L154](../../public/index.html#L154), [public/index.html:L156](../../public/index.html#L156), [README.md:L4](../../README.md#L4)
- **漫画パーツ機能**: 漫画パーツ機能は、パーツの作成、寸法計算、Canvas描画、画面効果を提供する。
  - 根拠: [public/parts.js:L32-L37](../../public/parts.js#L32-L37), [public/parts.js:L42-L55](../../public/parts.js#L42-L55), [public/parts.js:L274-L289](../../public/parts.js#L274-L289), [public/parts.js:L291-L332](../../public/parts.js#L291-L332), [public/parts.js:L334](../../public/parts.js#L334)
- **上映画面**: 上映画面は公開済みのコマを表示し、リアクションを受け付け、完了後にPNGをダウンロードできる。
  - 根拠: [public/screening.js:L412-L425](../../public/screening.js#L412-L425), [public/screening.js:L190-L196](../../public/screening.js#L190-L196), [public/screening.js:L220-L247](../../public/screening.js#L220-L247), [public/screening.js:L55-L67](../../public/screening.js#L55-L67), [public/screening.js:L315-L344](../../public/screening.js#L315-L344), [public/screening.js:L446-L455](../../public/screening.js#L446-L455), [public/screening.js:L492-L499](../../public/screening.js#L492-L499)
- **参照用デモの作画モード**: 参照用デモには、1人＋CPU、1台で回し描き、別タブで同時作画の3つの作画モードがある。
  - 根拠: [README.md:L28](../../README.md#L28), [README.md:L29](../../README.md#L29), [README.md:L30](../../README.md#L30)
- **参照用デモのコマ数と制限時間**: デモのコマ数は2人で4または6、3人で3または6、4人で4で、制限時間は90秒または180秒である。
  - 根拠: [README.md:L32](../../README.md#L32)
- **図形ツール**: 作画スタジオには直線、四角、丸の図形ツールがあり、ドラッグで始点と終点を決めて輪郭を描けます。 (推定)
  - 根拠: [test/studio.test.mjs:L580-L599](../../test/studio.test.mjs#L580-L599)
- **パネル取得の再試行**: パネル取得に失敗すると、コマの表示欄に「原稿を再読込」ボタンが表示され、押すと同じパネルの取得を再試行する。
  - 根拠: [public/screening.js:L359-L374](../../public/screening.js#L359-L374), [public/screening.js:L384-L406](../../public/screening.js#L384-L406)
- **破損パネルのPNG保存**: 画像のデコードに失敗するか寸法が800×600でない場合、そのコマを欠落表示にして準備完了として扱い、上映完了後に他のコマとともにPNGへ保存できる。
  - 根拠: [public/screening.js:L354-L359](../../public/screening.js#L354-L359), [public/screening.js:L190-L196](../../public/screening.js#L190-L196), [public/screening.js:L342-L343](../../public/screening.js#L342-L343), [public/screening.js:L446-L450](../../public/screening.js#L446-L450), [public/screening.js:L484-L490](../../public/screening.js#L484-L490)

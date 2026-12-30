# 業務概要

## 業務領域

- 「漫画家になろう」は、2〜4人で一つの物語を作り、各自が描いたコマを順番に上映して最後に指示を明かし、完成した漫画をPNGにできるゲームとして説明されている。
  - 根拠: [README.md:L3-L4](../../README.md#L3-L4), [public/index.html:L5](../../public/index.html#L5), [public/index.html:L25](../../public/index.html#L25)

## 目的

- タイトル画面では、共通テーマと参加者ごとの秘密の指示に沿ってコマを描き、ライブ上映会を楽しむゲームとして紹介している。
  - 根拠: [demo/practice.html:L1456-L1459](../../demo/practice.html#L1456-L1459)

## 主な機能

- **人数に応じたコマ割り**: 2人の場合、コマ数の候補は4または6で、計画結果には人数、コマ数、ラウンド数、ラウンドごとの担当が含まれる。
  - 根拠: [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L25-L32](../../src/panel-plan.mjs#L25-L32)
- **お題選択と提出**: お題はカード、ルーレット、自由入力から選べ、投票で決めることもできる。時間切れになると、描いたところまで自動で提出される。
  - 根拠: [public/index.html:L147-L155](../../public/index.html#L147-L155), [public/index.html:L151-L155](../../public/index.html#L151-L155)
- **原稿編集**: 作画画面には複数のペン種、バケツ、消しゴムの道具と、吹き出し編集領域がある。
  - 根拠: [public/studio.js:L58-L80](../../public/studio.js#L58-L80), [public/studio.js:L74-L80](../../public/studio.js#L74-L80)
- **上映と保存**: 上映画面はコマ送りとリアクションに対応し、完成画像のPNGダウンロードを扱う。
  - 根拠: [public/screening.js:L41-L54](../../public/screening.js#L41-L54), [public/screening.js:L31-L34](../../public/screening.js#L31-L34), [public/screening.js:L480-L487](../../public/screening.js#L480-L487), [public/screening.js:L434-L494](../../public/screening.js#L434-L494)
- **現行デモのタブ同期**: 現行デモは同じブラウザー内のタブごとに担当枠を選び、全員分の指示を含むお題を共有する。
  - 根拠: [docs/knowledge/README.md:L16](../../docs/knowledge/README.md#L16)
- **オンライン試遊のルーム仕様**: 合意済みのルーム仕様では部屋は4枠で、参加者が2〜4人かつ全員が準備完了しているとき、主催者が手動で開始する。満席や全員準備だけでは自動開始しない。
  - 根拠: [docs/knowledge/zoom-trial.md:L24](../../docs/knowledge/zoom-trial.md#L24), [docs/knowledge/zoom-trial.md:L25](../../docs/knowledge/zoom-trial.md#L25)
- **デモモードと制約**: デモには、CPUが残りのコマを埋める「1人＋CPU」、端末を渡して交代で描く「1台で回し描き」、同じブラウザーのタブごとに担当を選ぶ「別タブで同時作画」があります。コマ数は2人で4または6、3人で3または6、4人で4、制限時間は90秒または180秒です。
  - 根拠: [README.md:L28-L32](../../README.md#L28-L32)
- **オンライン試遊の開始条件と3人設定**: オンライン試遊の部屋は4枠固定で、参加した2〜4人が準備を終えると主催者が手動で開始します。3人の場合は6コマが標準で、3コマにも切り替えられます。
  - 根拠: [README.md:L10](../../README.md#L10)
- **素材カスタマイズ**: 素材カスタマイズ画面では、ロゴや背景、キャラクター・お題・バッジの画像を読み込み、シート画像を個別パーツに分割して画面へ反映し、パーツを個別PNGで保存できる。
  - 根拠: [demo/practice.html:L1798-L1822](../../demo/practice.html#L1798-L1822), [demo/practice.html:L2815-L2849](../../demo/practice.html#L2815-L2849), [demo/practice.html:L2932-L2936](../../demo/practice.html#L2932-L2936)
- **音響ミキサー**: 音響ミキサーではBGM・効果音・ペン音の音量とBGMの曲調を調整でき、効果音が鳴る際にはBGMを自動で下げる。
  - 根拠: [demo/practice.html:L1841-L1842](../../demo/practice.html#L1841-L1842), [demo/practice.html:L1845-L1859](../../demo/practice.html#L1845-L1859), [demo/practice.html:L1861-L1867](../../demo/practice.html#L1861-L1867)
- **完成後の保存・共有・再プレイ**: 完成披露後の画面から漫画画像のPNG保存、画像共有、同じメンバーでの再プレイ、本棚の表示に進める。本棚モーダルには保存された漫画コレクションが表示される。
  - 根拠: [demo/practice.html:L1904-L1909](../../demo/practice.html#L1904-L1909), [demo/practice.html:L1940-L1947](../../demo/practice.html#L1940-L1947)
- **素材画像の加工と適用**: 素材カスタマイザーは、ロゴ画像の外周白背景を透過し、キャラクター・お題・バッジのシートを個別パーツに分割するほか、ステージと作画デスクの背景画像を設定できる。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2814-L2826](../../reference/mangaka_ni_narou.html#L2814-L2826), [reference/mangaka\_ni\_narou.html:L2827-L2845](../../reference/mangaka_ni_narou.html#L2827-L2845), [reference/mangaka\_ni\_narou.html:L2833-L2838](../../reference/mangaka_ni_narou.html#L2833-L2838), [reference/mangaka\_ni\_narou.html:L2839-L2845](../../reference/mangaka_ni_narou.html#L2839-L2845), [reference/mangaka\_ni\_narou.html:L2875-L2882](../../reference/mangaka_ni_narou.html#L2875-L2882)
- **個別パーツのPNG保存**: 切り出した個別パーツはPNGファイルとしてダウンロードできる。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2931-L2935](../../reference/mangaka_ni_narou.html#L2931-L2935)
- **ミキサーの音量調整**: サウンドミキサーでは、BGM・漫画効果音・Gペン執筆音の音量を個別に調整できる。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1844-L1857](../../reference/mangaka_ni_narou.html#L1844-L1857), [reference/mangaka\_ni\_narou.html:L1849-L1852](../../reference/mangaka_ni_narou.html#L1849-L1852), [reference/mangaka\_ni\_narou.html:L1854-L1857](../../reference/mangaka_ni_narou.html#L1854-L1857)
- **BGMスタイル切替**: ミキサーには、王道ギャグアニメ風・熱血少年バトル風・ゆるふわ日常風の3つのBGMスタイルがある。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1860-L1866](../../reference/mangaka_ni_narou.html#L1860-L1866)
- **効果音に連動したBGM音量調整**: 一部の効果音を再生するとBGM音量が一時的に下がり、その後元の音量に戻る。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2443-L2445](../../reference/mangaka_ni_narou.html#L2443-L2445), [reference/mangaka\_ni\_narou.html:L2197-L2205](../../reference/mangaka_ni_narou.html#L2197-L2205)
- **マイ本棚**: タイトル画面からマイ本棚を開くと、保存された漫画コレクションを表示できる。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1506-L1510](../../reference/mangaka_ni_narou.html#L1506-L1510), [reference/mangaka\_ni\_narou.html:L1939-L1946](../../reference/mangaka_ni_narou.html#L1939-L1946)
- **本棚の作品管理**: 本棚画面は保存作品を一覧表示し、各作品に画像保存と削除の操作を表示する。
  - 根拠: [reference/mangaka\_ni\_narou.html:L5481-L5486](../../reference/mangaka_ni_narou.html#L5481-L5486), [reference/mangaka\_ni\_narou.html:L5490-L5513](../../reference/mangaka_ni_narou.html#L5490-L5513), [reference/mangaka\_ni\_narou.html:L5507](../../reference/mangaka_ni_narou.html#L5507)

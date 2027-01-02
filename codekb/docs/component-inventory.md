# コンポーネント一覧

## コンポーネント

- **作画スタジオ**: デモの作画画面にはバケツや吹き出しの操作と、800×600のオーバーレイ用キャンバスがある。作画テストでは塗りつぶしや取り消し、図形、スポイトなどの操作を検証する。
  - 依存先: なし
  - 根拠: [demo/practice.html:L1620-L1654](../../demo/practice.html#L1620-L1654), [demo/practice.html:L1679-L1682](../../demo/practice.html#L1679-L1682), [demo/practice.html:L1694-L1714](../../demo/practice.html#L1694-L1714), [test/studio.test.mjs:L48-L111](../../test/studio.test.mjs#L48-L111), [test/studio.test.mjs:L492-L523](../../test/studio.test.mjs#L492-L523), [test/studio.test.mjs:L580-L599](../../test/studio.test.mjs#L580-L599)
- **上映・結果画面のスタイル**: screening.cssは上映画面と結果画面のスタイルを定義し、画面の幅や高さに応じたメディアクエリを含む。
  - 依存先: なし
  - 根拠: [public/screening.css:L25-L45](../../public/screening.css#L25-L45), [public/screening.css:L105-L115](../../public/screening.css#L105-L115), [public/screening.css:L149-L157](../../public/screening.css#L149-L157)
- **作画画面のスタイル**: studio.cssは作画画面のスタイルを定義し、ツールの表示切り替えや紙の両側に操作を配置するレイアウトを含む。
  - 依存先: なし
  - 根拠: [public/studio.css:L1-L2](../../public/studio.css#L1-L2), [public/studio.css:L67-L79](../../public/studio.css#L67-L79), [public/studio.css:L195-L201](../../public/studio.css#L195-L201)
- **サウンドミキサー**: 参照デモのサウンドミキサーには、BGM・効果音・ペン音の音量調整、BGMの曲調切り替え、効果音の試聴操作がある。
  - 依存先: なし
  - 根拠: [reference/mangaka\_ni\_narou.html:L1833-L1879](../../reference/mangaka_ni_narou.html#L1833-L1879)

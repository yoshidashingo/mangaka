# API

## 外部API

- **Gemini API**: Googleの `generateContent` をブラウザーから直接呼び、お題をJSONで受け取る。APIキーは利用者が入力し、URLのクエリで送る。失敗すると内蔵の定型文に切り替える。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3663](../../reference/mangaka_ni_narou%20.html#L3663), [reference/mangaka\_ni\_narou .html:L1565](../../reference/mangaka_ni_narou%20.html#L1565), [reference/mangaka\_ni\_narou .html:L3685](../../reference/mangaka_ni_narou%20.html#L3685)

## 内部API

- **lobby\_update**: 設定と名前、お題の変更を、他のタブに伝える。受信側は制限時間を反映しない。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3772-L3782](../../reference/mangaka_ni_narou%20.html#L3772-L3782)
- **game\_start**: 全コマを作り直して作画を始める。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3783-L3791](../../reference/mangaka_ni_narou%20.html#L3783-L3791)
- **panel\_submitted**: コマの番号と画像を伝える。提出済みでも、後から届いた画像で上書きする。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3792-L3801](../../reference/mangaka_ni_narou%20.html#L3792-L3801)
- **reveal\_step**: 開いたコマの番号を伝える。上映画面にいて、次に開く番号と一致する場合だけ反映する。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3806-L3809](../../reference/mangaka_ni_narou%20.html#L3806-L3809), [reference/mangaka\_ni\_narou .html:L5129](../../reference/mangaka_ni_narou%20.html#L5129)
- **live\_emojiとlive\_danmaku**: 流れる絵文字とコメントを伝える。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3802](../../reference/mangaka_ni_narou%20.html#L3802), [reference/mangaka\_ni\_narou .html:L3804](../../reference/mangaka_ni_narou%20.html#L3804)

## エンドポイント

該当なし: サーバーのコードがなく、公開するHTTPエンドポイントもない。 (確認した範囲: ./)

## 契約

- **別タブ同期のチャンネル**: チャンネル名は `mangaka_room_` にルームコードを付けたもの。コードが空なら `7777` を使う。遊び方が別タブ同時作画でないタブは、届いたメッセージを無視する。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3747](../../reference/mangaka_ni_narou%20.html#L3747), [reference/mangaka\_ni\_narou .html:L3750](../../reference/mangaka_ni_narou%20.html#L3750), [reference/mangaka\_ni\_narou .html:L3771](../../reference/mangaka_ni_narou%20.html#L3771)
- **別タブ同期のメッセージ**: すべてのメッセージに、種類、人数、コマ数、制限時間、参加者名、お題が入る。種類ごとの項目はその後に加わる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3758-L3766](../../reference/mangaka_ni_narou%20.html#L3758-L3766)
- **コマ**: 番号、担当、作者名、役割、指示、画像、提出済みかどうかを持つ。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3840-L3849](../../reference/mangaka_ni_narou%20.html#L3840-L3849)
- **保存する作品**: `id`、`title`、`authors`、`createdAt`、`compositeUrl` を持つ。各コマの画像や指示は保存しない。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5459-L5465](../../reference/mangaka_ni_narou%20.html#L5459-L5465)
- **生成されたお題**: `title` があり、`prompts4` が配列であることだけを確認する。要素の数や文字数、`prompts3` と `prompts6` は確認しない。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3661](../../reference/mangaka_ni_narou%20.html#L3661), [reference/mangaka\_ni\_narou .html:L3675](../../reference/mangaka_ni_narou%20.html#L3675)

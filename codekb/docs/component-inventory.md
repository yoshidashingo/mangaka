# コンポーネント一覧

## コンポーネント

- **上映・結果表示コンポーネント**: public/screening.js は render(s) を定義し、title、counter、board、stage、controls、sound をコンテナに配置する。public/screening.css には上映画面と結果画面のスタイル区分がある。
  - 依存先: なし
  - 根拠: [public/screening.js:L92-L112](../../public/screening.js#L92-L112), [public/screening.js:L378-L407](../../public/screening.js#L378-L407), [public/screening.css:L25-L47](../../public/screening.css#L25-L47), [public/screening.css:L149-L167](../../public/screening.css#L149-L167)
- **CIワークフローのCodeKBジョブ**: .github/workflows/codekb.yml には jobs: の定義があり、runner に ubuntu-latest が指定されている。
  - 依存先: なし
  - 根拠: [.github/workflows/codekb.yml:L9-L20](../../.github/workflows/codekb.yml#L9-L20), [.github/workflows/codekb.yml:L11-L20](../../.github/workflows/codekb.yml#L11-L20)
- **上映画面のレスポンシブ配置**: 通常の上映画面では \#scene を縦方向に配置し、幅1000px以上、または幅600px以上かつ高さ520px以下では2列のグリッドに切り替える。
  - 依存先: なし
  - 根拠: [public/screening.css:L36](../../public/screening.css#L36), [public/screening.css:L105-L115](../../public/screening.css#L105-L115)

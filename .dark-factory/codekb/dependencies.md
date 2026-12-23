# 依存関係

## 外部依存

- **Dark FactoryのCLI** (版は不明): Claude Code経由のコミットの前後で、CodeKBの候補の検査と鮮度の確認に使う。リポジトリには含まれず、見つからない場合は警告してコミットを通す。
  - 根拠: [.claude/hooks/codekb.py:L23](../../.claude/hooks/codekb.py#L23), [.claude/hooks/codekb.py:L181](../../.claude/hooks/codekb.py#L181), [.claude/hooks/codekb.py:L211](../../.claude/hooks/codekb.py#L211)
- **Gemini API** (gemini-2.5-flash): お題の生成。任意で、APIキーがなければ使わない。資料には、このモデルが2026年12月1日に廃止され、後継へ転送されるとある。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3663](../../reference/mangaka_ni_narou%20.html#L3663), [docs/knowledge/research.md:L15](../../docs/knowledge/research.md#L15)
- **ブラウザーの標準機能** (版は不明): Canvas、Pointer Events、Web Audio、IndexedDB、BroadcastChannel、Web Shareを使う。
  - 根拠: [reference/mangaka\_ni\_narou .html:L4228](../../reference/mangaka_ni_narou%20.html#L4228), [reference/mangaka\_ni\_narou .html:L4412](../../reference/mangaka_ni_narou%20.html#L4412), [reference/mangaka\_ni\_narou .html:L2168](../../reference/mangaka_ni_narou%20.html#L2168), [reference/mangaka\_ni\_narou .html:L5279](../../reference/mangaka_ni_narou%20.html#L5279), [reference/mangaka\_ni\_narou .html:L3750](../../reference/mangaka_ni_narou%20.html#L3750), [reference/mangaka\_ni\_narou .html:L5441](../../reference/mangaka_ni_narou%20.html#L5441)
- **Python 3** (版は不明): 別タブ同期の確認で `reference/` をHTTPで配信するためと、CodeKBのフックの実行に使う。
  - 根拠: [.claude/hooks/codekb.py:L1](../../.claude/hooks/codekb.py#L1), [README.md:L17](../../README.md#L17)

## パッケージ間の依存

該当なし: ゲームは1つのHTMLファイルで完結し、パッケージに分かれていない。部品間の依存はコンポーネント一覧に示す。 (確認した範囲: ./)

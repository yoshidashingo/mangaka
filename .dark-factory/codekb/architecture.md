# アーキテクチャ

## 構成

- ゲームのコードは、CSS、HTML、JavaScriptを1ファイルにまとめたデモだけ。外部のスクリプトを読み込まず、進行はグローバルの `state` を各関数が直接書き換えて管理する。
  - 根拠: [reference/mangaka\_ni\_narou .html:L6](../../reference/mangaka_ni_narou%20.html#L6), [reference/mangaka\_ni\_narou .html:L1950](../../reference/mangaka_ni_narou%20.html#L1950), [reference/mangaka\_ni\_narou .html:L3126](../../reference/mangaka_ni_narou%20.html#L3126)
- データの保存先はブラウザーのIndexedDB。別タブとは `BroadcastChannel` で同期する。外部への通信は、利用者がGeminiのAPIキーを入れた場合のお題生成に限られる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L5279](../../reference/mangaka_ni_narou%20.html#L5279), [reference/mangaka\_ni\_narou .html:L3750](../../reference/mangaka_ni_narou%20.html#L3750), [reference/mangaka\_ni\_narou .html:L3657](../../reference/mangaka_ni_narou%20.html#L3657), [reference/mangaka\_ni\_narou .html:L3663](../../reference/mangaka_ni_narou%20.html#L3663)
- 製品版の候補として、静的配信にはCloudflare Workers Static Assets、別端末の同期にはDurable Objectsが調査されている。どちらもこのコミットには実装がない。
  - 根拠: [docs/knowledge/research.md:L9](../../docs/knowledge/research.md#L9), [docs/knowledge/research.md:L10](../../docs/knowledge/research.md#L10)

## コンポーネントの関係

- 主要な部品の関係。すべて同じHTMLファイルの中にあり、`state` を共有する。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3854](../../reference/mangaka_ni_narou%20.html#L3854), [reference/mangaka\_ni\_narou .html:L3755](../../reference/mangaka_ni_narou%20.html#L3755), [reference/mangaka\_ni\_narou .html:L5047](../../reference/mangaka_ni_narou%20.html#L5047), [reference/mangaka\_ni\_narou .html:L5276](../../reference/mangaka_ni_narou%20.html#L5276)

```mermaid
flowchart LR
  LB[ロビーとお題] --> RD[ラウンド進行]
  RD --> DR[作画]
  RD --> CPU[CPU原稿]
  RD --> RV[上映]
  RV --> PNG[PNG合成]
  PNG --> DB[(IndexedDB)]
  LB <--> TAB[別タブ同期]
  RD <--> TAB
  RV <--> TAB
  LB --> GM[Gemini API]
```

## データの流れ

- お題と人数から `panelsData` を作り、提出時にコマの画像をPNGのdata URLとして入れる。上映後は全コマを合成し、作品として保存する。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3840](../../reference/mangaka_ni_narou%20.html#L3840), [reference/mangaka\_ni\_narou .html:L4159](../../reference/mangaka_ni_narou%20.html#L4159), [reference/mangaka\_ni\_narou .html:L5422](../../reference/mangaka_ni_narou%20.html#L5422), [reference/mangaka\_ni\_narou .html:L5469](../../reference/mangaka_ni_narou%20.html#L5469)

```mermaid
flowchart LR
  T[お題と参加者名] --> P[panelsData]
  D[手描き層とパーツ層] --> E[コマのPNG]
  E --> P
  P --> C[完成PNGの合成]
  C --> W[works ストア]
  C --> F[ダウンロードと共有]
```

- 別タブには、全コマの指示を含むお題と、提出した画像がそのまま送られる。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3764](../../reference/mangaka_ni_narou%20.html#L3764), [reference/mangaka\_ni\_narou .html:L4169](../../reference/mangaka_ni_narou%20.html#L4169)

## 主な業務処理の流れ

- 別タブ同時作画の流れ。各タブは、そのラウンドの担当分がすべて提出されると次へ進み、最後のラウンドの後に上映へ移る。時間切れのときは、他のタブを待たずに残りを補って進む。上映の開示は、受信側も上映画面にいるときだけ反映される。
  - 根拠: [reference/mangaka\_ni\_narou .html:L3860](../../reference/mangaka_ni_narou%20.html#L3860), [reference/mangaka\_ni\_narou .html:L4167](../../reference/mangaka_ni_narou%20.html#L4167), [reference/mangaka\_ni\_narou .html:L4199-L4206](../../reference/mangaka_ni_narou%20.html#L4199-L4206), [reference/mangaka\_ni\_narou .html:L4145](../../reference/mangaka_ni_narou%20.html#L4145), [reference/mangaka\_ni\_narou .html:L5164](../../reference/mangaka_ni_narou%20.html#L5164), [reference/mangaka\_ni\_narou .html:L3807](../../reference/mangaka_ni_narou%20.html#L3807)

```mermaid
sequenceDiagram
  participant A as タブA
  participant B as タブB
  A->>B: lobby_update
  A->>B: game_start
  A->>B: panel_submitted
  B->>A: panel_submitted
  Note over A,B: 各タブがラウンドごとに提出を判定
  A->>B: reveal_step
```

- 締切になると、描きかけの現在のコマを提出する。1台共有でまだ担当が残っていれば次の担当へ渡し、それ以外は残りをCPUの原稿で埋めて次へ進む。
  - 根拠: [reference/mangaka\_ni\_narou .html:L4124](../../reference/mangaka_ni_narou%20.html#L4124), [reference/mangaka\_ni\_narou .html:L4130](../../reference/mangaka_ni_narou%20.html#L4130), [reference/mangaka\_ni\_narou .html:L4139](../../reference/mangaka_ni_narou%20.html#L4139), [reference/mangaka\_ni\_narou .html:L4140](../../reference/mangaka_ni_narou%20.html#L4140), [reference/mangaka\_ni\_narou .html:L4145](../../reference/mangaka_ni_narou%20.html#L4145)

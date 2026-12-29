# アーキテクチャ

## 構成

- オンライン試遊版では、Cloudflare Workersが静的ファイルの配信とAPIを担当し、各ルームに1つのSQLite Durable ObjectであるRoomを使います。
  - 根拠: [docs/deployment.md:L6-L10](../../docs/deployment.md#L6-L10)
- 参照用のreference/mangaka\_ni\_narou.htmlは、画面のHTML、ページ内CSS、ページ内JavaScriptを1つにまとめた構成です。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1407-L1409](../../reference/mangaka_ni_narou.html#L1407-L1409), [reference/mangaka\_ni\_narou.html:L1950-L1954](../../reference/mangaka_ni_narou.html#L1950-L1954)

## コンポーネントの関係

- オンライン試遊版では、public/app.jsが同一オリジンのJSON APIを呼び、src/worker.jsがルーム処理をRoomへ転送します。src/worker.jsはsrc/panel-plan.mjsの計画関数を使い、Cloudflare Workersがpublic/を配信します。
  - 根拠: [docs/knowledge/online.md:L43-L45](../../docs/knowledge/online.md#L43-L45), [docs/knowledge/online.md:L43-L45](../../docs/knowledge/online.md#L43-L45), [src/worker.js:L144-L160](../../src/worker.js#L144-L160), [scripts/stage.mjs:L23-L32](../../scripts/stage.mjs#L23-L32), [src/worker.js:L1](../../src/worker.js#L1), [src/panel-plan.mjs:L2-L6](../../src/panel-plan.mjs#L2-L6), [src/panel-plan.mjs:L10-L32](../../src/panel-plan.mjs#L10-L32), [docs/deployment.md:L6-L10](../../docs/deployment.md#L6-L10)

```mermaid
flowchart LR
    public/app.js --> src/worker.js
    src/worker.js --> Room
    src/worker.js --> src/panel-plan.mjs
    src/worker.js --> public/
```

- public/app.jsはpublic/screening.jsが公開するwindow.createScreeningを呼び出し、上映側にはfetchPanel関数があります。
  - 根拠: [public/app.js:L16-L20](../../public/app.js#L16-L20), [public/screening.js:L1-L2](../../public/screening.js#L1-L2), [public/screening.js:L204-L217](../../public/screening.js#L204-L217)
- reference/mangaka\_ni\_narou.htmlでは、タイトル画面、回し描き用の確認画面、作画スタジオ、完成披露とライブ上映の画面が同じページにあります。
  - 根拠: [reference/mangaka\_ni\_narou.html:L1451-L1453](../../reference/mangaka_ni_narou.html#L1451-L1453), [reference/mangaka\_ni\_narou.html:L1583-L1585](../../reference/mangaka_ni_narou.html#L1583-L1585), [reference/mangaka\_ni\_narou.html:L1599-L1601](../../reference/mangaka_ni_narou.html#L1599-L1601), [reference/mangaka\_ni\_narou.html:L1740-L1742](../../reference/mangaka_ni_narou.html#L1740-L1742)

## データの流れ

- オンライン版では、ルーム状態をJSONとしてSQLiteに保存し、原稿PNGをpanelsテーブルのBLOBとして保存します。パネル画像の取得にはPNGレスポンスを返します。
  - 根拠: [src/worker.js:L224-L229](../../src/worker.js#L224-L229), [src/worker.js:L187-L197](../../src/worker.js#L187-L197), [src/worker.js:L192-L197](../../src/worker.js#L192-L197)
- 参照ページの素材取り込みでは、FileReaderでデータURLを作り、画像シートをsliceSpriteSheetAutoで分割した後、applyAllActivePartsToUIを呼び出します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L2796-L2816](../../reference/mangaka_ni_narou.html#L2796-L2816), [reference/mangaka\_ni\_narou.html:L2827-L2844](../../reference/mangaka_ni_narou.html#L2827-L2844), [reference/mangaka\_ni\_narou.html:L2847-L2850](../../reference/mangaka_ni_narou.html#L2847-L2850)
- Roomのアラームは、有効期限に達するとストレージを削除します。有効期限を特定できない旧ルーム状態は削除せず、明示的な移行に委ねます。
  - 根拠: [src/worker.js:L178-L185](../../src/worker.js#L178-L185)

## 主な業務処理の流れ

- オンライン版の受入仕様では、ルーム作成と招待URLでの参加の後、座席Bearer認証でルーム状態を取得し、テーマ選択と開始をPOSTします。更新のたびにversionを増やして返します。ルーム処理はsrc/worker.jsからRoomへ転送されます。
  - 根拠: [docs/knowledge/online.md:L47-L49](../../docs/knowledge/online.md#L47-L49), [src/worker.js:L144-L160](../../src/worker.js#L144-L160)

```mermaid
flowchart LR
    public/app.js --> src/worker.js
    src/worker.js --> Room
    Room --> public/app.js
```

- public/app.jsのrefreshがAPIを呼び、pollは定期実行や上映タイミングからrefreshを呼びます。
  - 根拠: [public/app.js:L286-L299](../../public/app.js#L286-L299), [public/app.js:L303-L314](../../public/app.js#L303-L314), [public/app.js:L326-L333](../../public/app.js#L326-L333)
- 参照ページはルームコードを使ってBroadcastChannelを開き、同期メッセージをhandleSyncMessageで処理します。
  - 根拠: [reference/mangaka\_ni\_narou.html:L3746-L3752](../../reference/mangaka_ni_narou.html#L3746-L3752), [reference/mangaka\_ni\_narou.html:L3770-L3810](../../reference/mangaka_ni_narou.html#L3770-L3810)
- Claude CodeのBash PreToolUseフックは、候補文書がある場合にcodekb checkで検査し、不合格ならコミットを止めます。フックはBashコマンドに直接書かれたgit commitを対象とし、bash -cやスクリプト内のコミットは対象外です。
  - 根拠: [.claude/settings.json:L3-L14](../../.claude/settings.json#L3-L14), [.claude/hooks/codekb.py:L2-L8](../../.claude/hooks/codekb.py#L2-L8), [.claude/hooks/codekb.py:L7-L9](../../.claude/hooks/codekb.py#L7-L9)

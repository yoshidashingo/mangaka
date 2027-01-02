# 技術スタック

## 言語

- **JavaScript** (版は不明): WorkerとテストにはJavaScriptのES modulesが使われ、Node.js 22.19.0以上が必要です。
  - 根拠: [src/worker.js:L1](../../src/worker.js#L1), [test/client.test.mjs:L1-L5](../../test/client.test.mjs#L1-L5), [package.json:L2-L6](../../package.json#L2-L6)
- **HTML・CSS・JavaScript** (版は不明): 公開画面と参照デモにはHTML、CSS、JavaScriptが使われています。
  - 根拠: [public/index.html:L1-L14](../../public/index.html#L1-L14), [public/studio.css:L35-L38](../../public/studio.css#L35-L38), [public/studio.js:L182-L187](../../public/studio.js#L182-L187), [reference/mangaka\_ni\_narou.html:L1-L6](../../reference/mangaka_ni_narou.html#L1-L6), [reference/mangaka\_ni\_narou.html:L1950-L1956](../../reference/mangaka_ni_narou.html#L1950-L1956)
- **Python** (版は不明): CodeKBフックはPythonで記述されています。
  - 根拠: [.claude/hooks/codekb.py:L1-L2](../../.claude/hooks/codekb.py#L1-L2)
- **YAML** (版は不明): CodeKBのCI定義はYAMLで記述されています。
  - 根拠: [.github/workflows/codekb.yml:L2-L6](../../.github/workflows/codekb.yml#L2-L6)

## フレームワーク

該当なし: 提示された調査結果にフレームワークの記載はありません。 (確認した範囲: ./)

## ライブラリ

- **playwright-core** (1.63.0): playwright-coreはバージョン1.63.0が直接の開発依存として指定され、test/lobby.test.mjsでchromiumがインポートされています。
  - 根拠: [package.json:L11-L13](../../package.json#L11-L13), [test/lobby.test.mjs:L5](../../test/lobby.test.mjs#L5)
- **node:test** (版は不明): テストにはNode.js組み込みのnode:testを使用します。
  - 根拠: [test/client.test.mjs:L1-L5](../../test/client.test.mjs#L1-L5)
- **qrcode-terminal** (0.12.0): public/qr.jsにはqrcode-terminalのvendor/QRCodeをブラウザー向けにバンドルしたコードがあります。
  - 根拠: [public/qr.js:L1-L23](../../public/qr.js#L1-L23)

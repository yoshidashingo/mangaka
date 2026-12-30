# リバースエンジニアリングの記録

- 作成日時: 2026-12-30T04:55:29Z
- 対象コミット: 4bf218879fd1024bd3241ebae164ef91ddf7f062
- 解析範囲: 一部
- 詳しく読んだファイル: 52
- 概要だけ見たファイル: 0
- 読まなかったファイル: 0
- 除外したファイル: binary 19, blob\_size\_limit 12, obvious\_secret\_content 1

## 照合用データ

```json
{
  "coverage": {
    "analyzed": [
      "./"
    ],
    "file_counts": {
      "analyzed": 52,
      "skimmed": 0,
      "unread": 0
    },
    "kind": "partial",
    "omitted_files": {
      "binary": 19,
      "blob_size_limit": 12,
      "obvious_secret_content": 1
    },
    "skimmed": [],
    "unread": []
  },
  "created_at": "2026-12-30T04:55:29Z",
  "documents": {
    "api-documentation.md": "4b8ba0037967ac03dcf2c842d934d034229f950c5d42dd732fd8e0b3cf68f57f",
    "architecture.md": "61b5eb4e467b8724f9b05ca45aa5518d2df6296d3c39dbc350d378a70d7a6779",
    "business-overview.md": "f9157bd4324b4e0bcc4a51fece2a6f6176a4657363f9d2ca3fcb915c4b6d4a42",
    "code-quality-assessment.md": "8ad72d9d535a1ea1d3e1d9ca99d436b72b8affbd9c14f6c50b20eb4a4e8d06f5",
    "code-structure.md": "22e55a6da9ed3e565c9c23b362d7ca6c5743d6b05134e7477d1b25fa09041c2d",
    "component-inventory.md": "ee141834e5e2f2db1543cb362ddfc811e1d4ebf44124c1c997d786bc9db9b656",
    "dependencies.md": "fcdc3b4de238211b1938d17735b7a551c57b748a704dccadd52159cda9f44d66",
    "technology-stack.md": "429b0806892ae588216fbf402bc3e30c84e2bdf5c9c08ab15422106fb5ec489c"
  },
  "evidence": [
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 1,
      "path": ".claude/hooks/codekb.py",
      "sha256": "d682cbdb4c8b07518bf486c58990fc391783aa20a916bfb27ad211eb1d5c3642",
      "start": 1
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 59,
      "path": ".claude/hooks/codekb.py",
      "sha256": "3ebc39b2aac3ba0b096dc1953ac77a215d61b80f810544e9ed88e460ff88f8c6",
      "start": 36
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 109,
      "path": ".claude/hooks/codekb.py",
      "sha256": "2dcbbc9dc166e148d96f588dfb7fa5491a994c9bda77971c1194109285ad454f",
      "start": 105
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 171,
      "path": ".claude/hooks/codekb.py",
      "sha256": "6e1167ecb1c6e46fc0626238eee59ab9a9ecc4307aee48e081f1b64e36c48d31",
      "start": 150
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 204,
      "path": ".claude/hooks/codekb.py",
      "sha256": "d29d1ca1958f892503ca4790b5384c9b17f689842c963149f52f18a9f18389bd",
      "start": 196
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 218,
      "path": ".claude/hooks/codekb.py",
      "sha256": "f774c7e54d1ac1ee1cb4036945417f270670780c2b2ca183e23a42c46acd726f",
      "start": 207
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 239,
      "path": ".claude/hooks/codekb.py",
      "sha256": "0a9bbcd67068cdfb0073246ade25302bc65647106a45a66125a2634bc60946dc",
      "start": 221
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 260,
      "path": ".claude/hooks/codekb.py",
      "sha256": "ee5cd9d713dd16b048a24a0243347121be9aef3a688cf6ba87288cde26ef600e",
      "start": 242
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 274,
      "path": ".claude/hooks/codekb.py",
      "sha256": "6905f0866e3287784c65ca9c0bfc178708b30641ade663a170efaa58d6646efb",
      "start": 263
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 4,
      "path": "README.md",
      "sha256": "055ff4a606742b085a168ccdd47b4e7d2ff31ddd908578a2b48a592f259fa693",
      "start": 3
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 6,
      "path": "README.md",
      "sha256": "534d0df86909dabb30f1b05e53253034931ae98b520395317ee90009ef9e3a4d",
      "start": 6
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 10,
      "path": "README.md",
      "sha256": "ed094de8a78c0bd7cd90aceed77f64220430ef2dc8cdbe364421abf8cec5c6e1",
      "start": 10
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 16,
      "path": "README.md",
      "sha256": "269899c0355402f7aeed7bfe82ebdbaab689456470b7330e63bdfe2e8d94fab8",
      "start": 16
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 32,
      "path": "README.md",
      "sha256": "7b8e28e066dfe0c6a99a0a51d5be0384071fe5d12714ec1db119a42f742e89d5",
      "start": 28
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 39,
      "path": "README.md",
      "sha256": "19efa3638ea8f00b6874f6c95d69694d98a3dea6a2dc6fbfdfb2dc8e5641c8f0",
      "start": 34
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 6,
      "path": "demo/practice.html",
      "sha256": "24d3c5e5cc8f6f275c3042c898418c367dd403cdb8cd57ef97eec0635c68aec0",
      "start": 1
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 7,
      "path": "demo/practice.html",
      "sha256": "5bcbc7dd70ab03f99edf2ffe039e3303cee04ffff5e0ac1e7964a90fbcf356ae",
      "start": 1
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 6,
      "path": "demo/practice.html",
      "sha256": "1632002cf16513a8f5ab6b950d3c8ea7c87574116d1ec9f8c7970a8a0b65c84b",
      "start": 6
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 9,
      "path": "demo/practice.html",
      "sha256": "56c07ef2aeedc942949a8bdf6b563ba4bcec2f6800f0a3db0dd41ac2a35cc48b",
      "start": 6
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1459,
      "path": "demo/practice.html",
      "sha256": "5b09dd624233dc656189fba5cb53173d94799c96ef9048337b6dd465ce380da6",
      "start": 1456
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1465,
      "path": "demo/practice.html",
      "sha256": "5977fe48ea316c3873ab4f2ec12ede774fb906cde13b9d96f77d31992165531e",
      "start": 1465
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1632,
      "path": "demo/practice.html",
      "sha256": "c7789762e36519f82b8d1349a0919562b700fdc66b27213e779ca4727d67fd1e",
      "start": 1625
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1782,
      "path": "demo/practice.html",
      "sha256": "1ac12ee23cf0f02ecb3d41cdd4367369041f5be449dbdac54b5f44d9ba3542e1",
      "start": 1779
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1822,
      "path": "demo/practice.html",
      "sha256": "b91a05c6c1178e9f57e1bdd56d1b05f6f2f67ca658f3febce41a6ca053916993",
      "start": 1798
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1842,
      "path": "demo/practice.html",
      "sha256": "bae3f86dbdaf7252c1a2b5aad2a4d17b2e1215f9f9be2918deba0a0c768fa9de",
      "start": 1841
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1859,
      "path": "demo/practice.html",
      "sha256": "ac25f64e66e3bd9cceeeec90599033331cb417f2911f19249c00e1e5f4bc221f",
      "start": 1845
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1867,
      "path": "demo/practice.html",
      "sha256": "a40f922a5918147223d8f3f8d4c6371833135d8b7e44eb2a5974fa528e3c779a",
      "start": 1861
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1909,
      "path": "demo/practice.html",
      "sha256": "2e94b24c20ee110afbe218bcd23f84f0376aa20757e68feac45a5605a030f7fa",
      "start": 1904
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1947,
      "path": "demo/practice.html",
      "sha256": "b9e93bebbd977684924a13c959f464d706b0e884d6f4ffdbfca51d518797c34d",
      "start": 1940
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1951,
      "path": "demo/practice.html",
      "sha256": "cf14a32120c034eafc76d4138166beb8c7a968a3633a0008e74f406dd9d2126d",
      "start": 1951
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1955,
      "path": "demo/practice.html",
      "sha256": "e770e5b526b6daf61f630a7086bfcf2cf95b6237270249ef0e71b8f2058cf396",
      "start": 1951
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1956,
      "path": "demo/practice.html",
      "sha256": "c435ff1f5502840b8eb7714befe60f1c9cafb103ea7b9bd18a4a679580e120ad",
      "start": 1951
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 1955,
      "path": "demo/practice.html",
      "sha256": "bf13b1f6dcbe365f226b2d7ef5de43deef49b58fff579d917800ca08aef4c8ca",
      "start": 1952
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2150,
      "path": "demo/practice.html",
      "sha256": "854c54cdcee5d1e28e25c8630bdb8d420a4651fd16dcdf5f10bc7a8745559eb8",
      "start": 2148
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2173,
      "path": "demo/practice.html",
      "sha256": "706696c199ca5a43e217780bcf8452c3e05eed25f5db31281e93178778db1055",
      "start": 2168
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2641,
      "path": "demo/practice.html",
      "sha256": "b8d07bebbb14393b8c1fdc7eb1185b7e82cb46c334eb465eb131c793d4893064",
      "start": 2639
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2647,
      "path": "demo/practice.html",
      "sha256": "b60818d7b80a5aa9e81d48668ab132fe7c01f4ee4bcbade41eb1fcd46746c3f2",
      "start": 2642
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2807,
      "path": "demo/practice.html",
      "sha256": "de1ab6dd31b269098eb10a446b3f5dc82ccd5cdf9bca818e84f45b97d2cad29f",
      "start": 2803
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2849,
      "path": "demo/practice.html",
      "sha256": "73c61ca37220fff594fc5476fc5aabf988e9c831422bddc56639c4446cbc63d4",
      "start": 2815
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2864,
      "path": "demo/practice.html",
      "sha256": "dae2445d3e3cd6ac3ea1920e74f94847e7d1bf8a429a08be6541885c6c552124",
      "start": 2854
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2936,
      "path": "demo/practice.html",
      "sha256": "91efe93fb8ff481ab5bdbafefef7677375c6fb8ad6e45f5fba4e33b5bc940efb",
      "start": 2932
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 2972,
      "path": "demo/practice.html",
      "sha256": "f7892068241d2ccb2b966089d0890c999bc4dadcc101771bb40f4776b8339cf8",
      "start": 2970
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 3100,
      "path": "demo/practice.html",
      "sha256": "e4c059c36d6c757fdd65c472a6ad875ef86d7237fae62ccc9ae92694f5253576",
      "start": 3090
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 3182,
      "path": "demo/practice.html",
      "sha256": "05626c22ad2ed8aa86a60fe5e058b8b0a264a4e29953deeec53c3cc1aa426a13",
      "start": 3180
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 3459,
      "path": "demo/practice.html",
      "sha256": "420521a3bfeb8f3e121fe002cdd4d035ac0c5c6195ac3e355667332c2255abc5",
      "start": 3455
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 3484,
      "path": "demo/practice.html",
      "sha256": "c9df08afa766b976b15c8e728f1448931d950e0b44e50f9f0db7ffc08e3bde59",
      "start": 3479
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 3695,
      "path": "demo/practice.html",
      "sha256": "644c94b73e72cc7d34ab9eb23042e05d54c03997ff6927524653c14ef4baa101",
      "start": 3669
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 3773,
      "path": "demo/practice.html",
      "sha256": "3a4a931b8756c4bcbabd49e09b220160c048a614f230f4177f9f674e37608a13",
      "start": 3767
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 5324,
      "path": "demo/practice.html",
      "sha256": "4316975e12895e7d9d5e20b60c9cd057aece0f4d18caf85c9765959b5b06928e",
      "start": 5306
    },
    {
      "blob": "bb2824634b9b37c6a38035ab7c70cc7455910cea",
      "end": 5476,
      "path": "demo/practice.html",
      "sha256": "29d03f717582e1b0c79d27b2bfb5399b644d3dfa624894327a733be6de8c845c",
      "start": 5464
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 28,
      "path": "docs/deployment.md",
      "sha256": "9bda9b02506766bcafa72755c100658081c564761fa54e4ef29a4a1e031f2085",
      "start": 6
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 8,
      "path": "docs/deployment.md",
      "sha256": "8c546bf0f910988ad4fe8fa6f1be3547c99638e99329be515f485d05fed66d8e",
      "start": 8
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 28,
      "path": "docs/deployment.md",
      "sha256": "25107c128ca1007eae7ad482d059c743e5b54488cda9ca5a33bc0d01c83491cb",
      "start": 28
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 57,
      "path": "docs/deployment.md",
      "sha256": "47fb7f727054148fdde2aeb0f127bae28b0bf6a2d42abbca4dcd9d721d80175e",
      "start": 43
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 57,
      "path": "docs/deployment.md",
      "sha256": "6cf846ece10929a9281f1d4f568035ad2743eed2a35ec3a46a9fb414a062d85b",
      "start": 45
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 62,
      "path": "docs/deployment.md",
      "sha256": "7b95400127f67053446eb824efd31eb9bb78ebd345db7473509a23508a23d9f8",
      "start": 61
    },
    {
      "blob": "bf88cde463cc42ec455bc46a0eac4cc163578d29",
      "end": 86,
      "path": "docs/deployment.md",
      "sha256": "9095c865e0b40a17dc708093861cff13f0e3c58e83fa52bb38b7721b9a0b5c81",
      "start": 73
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 3,
      "path": "docs/knowledge/README.md",
      "sha256": "7ca4a644726b220180cc3378080a160919dcaa674214ec79999b83230ba59b0a",
      "start": 3
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 16,
      "path": "docs/knowledge/README.md",
      "sha256": "a4fb94267679877a1fa21d24924ada5be3ac16531d904c84ed7855c08a0afe1f",
      "start": 16
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 33,
      "path": "docs/knowledge/README.md",
      "sha256": "89de867ad4a5db68008924bf2a6ffa92318fc6150e4c6110a761c4801b623b63",
      "start": 33
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 36,
      "path": "docs/knowledge/README.md",
      "sha256": "8db5cecba56afa3b08d9076cfecad2d75e791d2e32818571990822deda3e866d",
      "start": 34
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 41,
      "path": "docs/knowledge/README.md",
      "sha256": "29cfb97906c15c085094d123648aa650a03c00409e46b8e35dac343f39e43bd9",
      "start": 37
    },
    {
      "blob": "6e5ed6e1255caa1ed435e8e05b98269806a0e3ff",
      "end": 5,
      "path": "docs/knowledge/factory.md",
      "sha256": "8958f97f158a8b03abd76ad91559da5b99951b040195309396ff2d71b0fe50a5",
      "start": 4
    },
    {
      "blob": "6e5ed6e1255caa1ed435e8e05b98269806a0e3ff",
      "end": 19,
      "path": "docs/knowledge/factory.md",
      "sha256": "9327873096292048a7b99dbb531e251f3fdf2e356f52641196cb1e148280c811",
      "start": 14
    },
    {
      "blob": "6e5ed6e1255caa1ed435e8e05b98269806a0e3ff",
      "end": 19,
      "path": "docs/knowledge/factory.md",
      "sha256": "22df169d3eed6f108c88396ce2d2a5896d5744ad58721fd58aa4cd53f233eed6",
      "start": 18
    },
    {
      "blob": "9381c14c66cf2b9a4ddb1e36001be405e4be9225",
      "end": 45,
      "path": "docs/knowledge/online-later.md",
      "sha256": "0343671d77c8d8b69e2d497868210faa8217be36e1ee24d25e639c6dd6853951",
      "start": 42
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 3,
      "path": "docs/knowledge/online.md",
      "sha256": "7ca4a644726b220180cc3378080a160919dcaa674214ec79999b83230ba59b0a",
      "start": 3
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 45,
      "path": "docs/knowledge/online.md",
      "sha256": "81f35f1138992fc20e41b28b4db7a6db97a8485a2a27114915caee3bee2195f1",
      "start": 43
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 45,
      "path": "docs/knowledge/online.md",
      "sha256": "8a9e1b6c244aef268077121dd6a3d8338fd85a0de22c6a64eea6093ebc5588d3",
      "start": 44
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 48,
      "path": "docs/knowledge/online.md",
      "sha256": "376d6a63650c64f8ccd4227c513a5dabc9d5d9e09780fe2f6015aa28e349ef2b",
      "start": 44
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 48,
      "path": "docs/knowledge/online.md",
      "sha256": "160768787ac82f85329d82314579b162045ebca80b9b415c22525e01dfed4a12",
      "start": 47
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 48,
      "path": "docs/knowledge/online.md",
      "sha256": "16e82fe1e06055bee2e6111fdd12057a1672dfbb99ff5b29ff547da970fa9ecf",
      "start": 48
    },
    {
      "blob": "9146fa43c6105c2c6959234d53661e371d4d22fb",
      "end": 39,
      "path": "docs/knowledge/verification.md",
      "sha256": "5ad7fd6353e088051a035e9203808c653f233cf52043bfe0767453db68468820",
      "start": 36
    },
    {
      "blob": "199df80f6de4e64822b8a3bad6a8f1277598206a",
      "end": 24,
      "path": "docs/knowledge/zoom-trial.md",
      "sha256": "7ff3a7cb3ef027d19459132e90258ed0bf5f125d0154685c30a5125ea60ad606",
      "start": 24
    },
    {
      "blob": "199df80f6de4e64822b8a3bad6a8f1277598206a",
      "end": 25,
      "path": "docs/knowledge/zoom-trial.md",
      "sha256": "27abc7dc2846eeb53023cac9748e9bd84412c733cbe23508fed52a6274a379d0",
      "start": 25
    },
    {
      "blob": "17d378a860acd229be4408d3d61a550ec2316fe7",
      "end": 2034,
      "path": "package-lock.json",
      "sha256": "91fd7b01fed28fede044bbf0a5e547c60dbbcd15f8a3ca1a9caca1e172c31142",
      "start": 2029
    },
    {
      "blob": "d346025127670b282a0f7a5154e33b802726fd72",
      "end": 9,
      "path": "package.json",
      "sha256": "84ca93dde1dfee2b3b9e3de2f32f231c88ad6cb93f60447190f5dd1af61e932a",
      "start": 5
    },
    {
      "blob": "d346025127670b282a0f7a5154e33b802726fd72",
      "end": 6,
      "path": "package.json",
      "sha256": "d3931f443ae63a4db224c7a2e5cc3d623132c5e0a7f67ec199762d709664c9f6",
      "start": 6
    },
    {
      "blob": "d346025127670b282a0f7a5154e33b802726fd72",
      "end": 9,
      "path": "package.json",
      "sha256": "ce269545222deb78dd6c8f9b374bba058f7bef6282d8f6508fab0f052cd180fe",
      "start": 7
    },
    {
      "blob": "d346025127670b282a0f7a5154e33b802726fd72",
      "end": 9,
      "path": "package.json",
      "sha256": "3a2764c1ce7700c8e5b7d83fdfe2c4c33af228e75da7cb9631b077f67d85bf91",
      "start": 8
    },
    {
      "blob": "d346025127670b282a0f7a5154e33b802726fd72",
      "end": 13,
      "path": "package.json",
      "sha256": "2066232aff341a43e073e1ebf3b04693bf1752033150c03a5aad401c17dac042",
      "start": 10
    },
    {
      "blob": "d346025127670b282a0f7a5154e33b802726fd72",
      "end": 13,
      "path": "package.json",
      "sha256": "1b504832840fbdcdf1b4b3b42fd511c982099ae51fd677369b028e5d649ec1ce",
      "start": 11
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 5,
      "path": "public/app.js",
      "sha256": "0be22cf0bc11f975468cc1626d252da5a54f5c6b017c5e8bd189c9147b1b45d4",
      "start": 1
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 73,
      "path": "public/app.js",
      "sha256": "3f65c2a88777260d71406d4ed2b3b658aee73f5fc2bed13daee0087fe1e93592",
      "start": 65
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 163,
      "path": "public/app.js",
      "sha256": "04a8a294913ee1eb949e53e9a607933546443e6638d1a22dd27862c60228e4f1",
      "start": 151
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 154,
      "path": "public/app.js",
      "sha256": "d83c120f1301daf1deb1ce40cbb52a20cd06f76e1a0c6f8a43166f1037a702d3",
      "start": 153
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 163,
      "path": "public/app.js",
      "sha256": "3f57bbb0305a631cf13e6d9d1dbd092c3090eaa07e49f780f4ad808b45e21210",
      "start": 155
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 190,
      "path": "public/app.js",
      "sha256": "99d5aae146cd5182ec99abc880d6d26dcfdf44bf646ab8a2cb20cf53106628ae",
      "start": 184
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 206,
      "path": "public/app.js",
      "sha256": "1b576c55d6e2524d37eeb8d298e8ae381bbd1144b0650c924df2ced0c035b23f",
      "start": 184
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 205,
      "path": "public/app.js",
      "sha256": "4786da6d9fc1efb073623210d5d09d4a5baf60dba1402e1a3746a5292f6326f2",
      "start": 198
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 304,
      "path": "public/app.js",
      "sha256": "e2483a6aa42189cf37f267d219fbbd7c518af167f7238678b9c1dd41d52097fc",
      "start": 289
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 311,
      "path": "public/app.js",
      "sha256": "9af9de559c5c676258e1eb8417b1fa89ff8e49cefda9f47712378483dc42154e",
      "start": 289
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 327,
      "path": "public/app.js",
      "sha256": "950e9254ebc24e28bbe91ce5bdd64e741508bc9ddd4223d6e9644982e9d57243",
      "start": 314
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 559,
      "path": "public/app.js",
      "sha256": "a3535763583af87fba8535770620c35bdc501e9ca1fc77a4d9bb516ed6b94eba",
      "start": 552
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 626,
      "path": "public/app.js",
      "sha256": "2fc7fd1f48c41f91e0cd48c2d6d35d75112b5367c67d3ef93bfb541e59673c39",
      "start": 552
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 645,
      "path": "public/app.js",
      "sha256": "938c9937c3f1f51017dc965f10c0f8dfa8498e021b04898501d87d3dc051f388",
      "start": 629
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 679,
      "path": "public/app.js",
      "sha256": "48074648c383b9a91801b49f262a89b89ea9ff13373d353c343242ba7bfd695a",
      "start": 671
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 701,
      "path": "public/app.js",
      "sha256": "31a34b782d24273387566ae348667494a3c706183eb368e1ca935b1f92a99290",
      "start": 691
    },
    {
      "blob": "5fd7a5b5c33b81736b1696f5fa4c92f21e75d219",
      "end": 786,
      "path": "public/app.js",
      "sha256": "194dea5c64e0be461f0d47661abd3841618c93bf66c2aebf2a633f78d7178b34",
      "start": 737
    },
    {
      "blob": "a8501b3d323247521dff7984dcf1e5524c282138",
      "end": 14,
      "path": "public/index.html",
      "sha256": "3fc336fc3f12101c695c0e10625d9c5c195e27aa82f923315c8f392bc496cbb9",
      "start": 1
    },
    {
      "blob": "a8501b3d323247521dff7984dcf1e5524c282138",
      "end": 5,
      "path": "public/index.html",
      "sha256": "a10072db6972c44602098ef543b8df88e90a1bbb48b08dd9095adb322abd8e7e",
      "start": 5
    },
    {
      "blob": "a8501b3d323247521dff7984dcf1e5524c282138",
      "end": 14,
      "path": "public/index.html",
      "sha256": "d0af4cf99e175727de60c794ffdf806bc19cc7e31a84315695bcb863b365bf1d",
      "start": 9
    },
    {
      "blob": "a8501b3d323247521dff7984dcf1e5524c282138",
      "end": 25,
      "path": "public/index.html",
      "sha256": "15708a8d177c79e3ee0ca4dfdeda63c21c1264396ff2e2c297a02f319c7f06a8",
      "start": 25
    },
    {
      "blob": "a8501b3d323247521dff7984dcf1e5524c282138",
      "end": 155,
      "path": "public/index.html",
      "sha256": "71dfcc85a88ff8c70baf40ef3d0d60660874e1a53ccfb65c09e3a9a59370e92f",
      "start": 147
    },
    {
      "blob": "a8501b3d323247521dff7984dcf1e5524c282138",
      "end": 155,
      "path": "public/index.html",
      "sha256": "00f3841dae8f3a827953005951b3b4388cb14b272d93616bff4c804ef56a2040",
      "start": 151
    },
    {
      "blob": "cab633a15b6ae385a954e80cd88c4617c2a6e876",
      "end": 2,
      "path": "public/ink.js",
      "sha256": "ab19604005e7cbb79cc99e6c53828c45961f1a425b4365c89de8e6749d3f60bb",
      "start": 1
    },
    {
      "blob": "cab633a15b6ae385a954e80cd88c4617c2a6e876",
      "end": 31,
      "path": "public/ink.js",
      "sha256": "eb0606589697b87fa40756a81198be1b2a9287df4f6a72f131e476f10325a3c7",
      "start": 22
    },
    {
      "blob": "cab633a15b6ae385a954e80cd88c4617c2a6e876",
      "end": 115,
      "path": "public/ink.js",
      "sha256": "083ac92802661582d3c24ecad79001e5a82a6939e72d5a2ee7572dccc62dd4f3",
      "start": 73
    },
    {
      "blob": "af5ca36a24f9fb81e780998555b96feb3f161588",
      "end": 2,
      "path": "public/parts.js",
      "sha256": "bb62b36ccb898c27dfffbd34c8060301b3abffbb5312addd9dcb3cc771afa298",
      "start": 1
    },
    {
      "blob": "af5ca36a24f9fb81e780998555b96feb3f161588",
      "end": 2,
      "path": "public/parts.js",
      "sha256": "f0701f8c150f86059d0c8ac64bc16858648c9fb59896a139860c4e71cef16b4d",
      "start": 2
    },
    {
      "blob": "af5ca36a24f9fb81e780998555b96feb3f161588",
      "end": 45,
      "path": "public/parts.js",
      "sha256": "e4ed731a0d9c6fa242950d03e9a95292857b6c7827e25bd449fd4f9efcaa9776",
      "start": 32
    },
    {
      "blob": "af5ca36a24f9fb81e780998555b96feb3f161588",
      "end": 289,
      "path": "public/parts.js",
      "sha256": "99f9e7eca0c19bf080aba69ea6bcc3c9012f55238f74e7485c7c2fe16671d6e1",
      "start": 274
    },
    {
      "blob": "af5ca36a24f9fb81e780998555b96feb3f161588",
      "end": 334,
      "path": "public/parts.js",
      "sha256": "91cc11ec27f7324d0a1846ed79d2f2460b72a9b6e0a1c278363f075796e21688",
      "start": 334
    },
    {
      "blob": "d02d8e198ab5b8b67042f58e51076e2256a94f88",
      "end": 18,
      "path": "public/qr.js",
      "sha256": "b680240330ae520473de6d037ac86f32cd1a8efcb75152b0c88ebb6a0b1c9f6a",
      "start": 1
    },
    {
      "blob": "d02d8e198ab5b8b67042f58e51076e2256a94f88",
      "end": 20,
      "path": "public/qr.js",
      "sha256": "a38efa9edab51119bac6209ee6eb8d3751c91b4e0c06476501eb05ed0661a801",
      "start": 20
    },
    {
      "blob": "d02d8e198ab5b8b67042f58e51076e2256a94f88",
      "end": 222,
      "path": "public/qr.js",
      "sha256": "c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4",
      "start": 22
    },
    {
      "blob": "d02d8e198ab5b8b67042f58e51076e2256a94f88",
      "end": 245,
      "path": "public/qr.js",
      "sha256": "ef8e59612817788398943e9b86325ce9a5b0d4dab55340c364ec4f0f98fa2b1d",
      "start": 245
    },
    {
      "blob": "6cfeb7f72ee3f99cb157c932d6124d321a6f3a24",
      "end": 37,
      "path": "public/screening.css",
      "sha256": "086e17786faf2f68503c9df93efabe84f137eaa25706a9540872db4a24f3d791",
      "start": 25
    },
    {
      "blob": "6cfeb7f72ee3f99cb157c932d6124d321a6f3a24",
      "end": 113,
      "path": "public/screening.css",
      "sha256": "9cf8259b6a8dd0203fc4f85b59363f5901220ba3279c92a229180914133e8cdd",
      "start": 103
    },
    {
      "blob": "6cfeb7f72ee3f99cb157c932d6124d321a6f3a24",
      "end": 150,
      "path": "public/screening.css",
      "sha256": "eeca59b64a599b3b067678e1159f6b7c69656e1341a78bcd57ea91ecd4be3d1f",
      "start": 143
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 1,
      "path": "public/screening.js",
      "sha256": "9b338d7d4182341a3e8880610638801115520f64adc55f6c8e50463c98607bd2",
      "start": 1
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 2,
      "path": "public/screening.js",
      "sha256": "1bc321d17b1459de8f7463f7c39ec1d4e523dddd65a002dbb1678f519b751886",
      "start": 2
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 31,
      "path": "public/screening.js",
      "sha256": "efa184f6bf680d86257533e43c7f2e0cb443c3f987a4a6d33d539e60fadb1b46",
      "start": 31
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 34,
      "path": "public/screening.js",
      "sha256": "675e955440a52c286d80f19a4677704824220b5453e1e8d76fe4eb4a8322d048",
      "start": 31
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 54,
      "path": "public/screening.js",
      "sha256": "e9c94b2e75a51127d46625f0fce77ff154342875604100593d440621bdf79f25",
      "start": 41
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 53,
      "path": "public/screening.js",
      "sha256": "0119e7bb5112553ed3b7d1c788d1b46b37a4973ce4dbcca05cc96ac65503afee",
      "start": 49
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 78,
      "path": "public/screening.js",
      "sha256": "176bf6512a55268cd9f09b5a27a291499724df4bb882672f8b933dc502b3097a",
      "start": 74
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 100,
      "path": "public/screening.js",
      "sha256": "0495dabc3886a2e8abe2367583b87a0d93c63117616bd2c23db5e93a97a27298",
      "start": 80
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 116,
      "path": "public/screening.js",
      "sha256": "335e942db90e8c797068ef85319326f77b87941359c8a391e3d1aeb18c60e8bf",
      "start": 109
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 125,
      "path": "public/screening.js",
      "sha256": "e7574aaa25452a95f23a018cc35ace6f75107568923d29d6af946d1e01121796",
      "start": 118
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 185,
      "path": "public/screening.js",
      "sha256": "ec8bb9f30f711a0211e97672e24b8595c5630bf6697e4b8d0ffc8ad6a205f2d9",
      "start": 178
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 205,
      "path": "public/screening.js",
      "sha256": "cbeaa27afee404ff82d358eb8335b9e8a1cad1982b91f16be4df8541330929ee",
      "start": 194
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 346,
      "path": "public/screening.js",
      "sha256": "1c08c4665d83a58e91ff4a5b62452cae35d8abfe2bee2f7e4d55e3a5e7a89c2e",
      "start": 334
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 346,
      "path": "public/screening.js",
      "sha256": "f3bd615705f9e4218191ccbb1660ad23dd80e456d9b3c6f30de914368cb05c36",
      "start": 339
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 343,
      "path": "public/screening.js",
      "sha256": "2cc6485539be15f11d1ecfbb166d7a53d115aea8fcdd6152dc0036d8d041056c",
      "start": 343
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 360,
      "path": "public/screening.js",
      "sha256": "bf1b503b75e92573e88354dc07ab22da92808ace8ece58825724fa715e96fca6",
      "start": 347
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 417,
      "path": "public/screening.js",
      "sha256": "089117df0ea77e7ec37fc3e0be25fe4d6816dff0a5a80a1bd75cf1b598bfab7f",
      "start": 366
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 414,
      "path": "public/screening.js",
      "sha256": "b03f5e4590bc93abbf7e058a97143e0c67456ba34f6ee1161457aa3e81b1ef2f",
      "start": 400
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 494,
      "path": "public/screening.js",
      "sha256": "cae4f8105c965a6e0cb3c45d718363d61502c41e793184ff73e4be3a799f05f2",
      "start": 434
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 487,
      "path": "public/screening.js",
      "sha256": "20d6e2e3e5942cb0b7129af5fd2d5627b9b13379864a3c7b2f18eaa4e4bafd99",
      "start": 480
    },
    {
      "blob": "897d9488e8b73d213449cb1bc7753e124d61af6e",
      "end": 496,
      "path": "public/screening.js",
      "sha256": "8d3e3b73b26a77da761bee3a4f3ecd894fe51108cb5af16b2bc7d4736be1f7c2",
      "start": 496
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 3,
      "path": "public/studio.js",
      "sha256": "ed9cabd8f22d591dc4024b935e08c49fa6a54effbdcf934bab814611b7c6e204",
      "start": 2
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 3,
      "path": "public/studio.js",
      "sha256": "445395cf58cd9d914ec9a851b1ca04d74410b533e1ed84b629b4eb8b53917275",
      "start": 3
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 46,
      "path": "public/studio.js",
      "sha256": "fcf1a94576e19897abd81680e407a0e92257adf80a4b99a67bd042aae2efcde3",
      "start": 36
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 94,
      "path": "public/studio.js",
      "sha256": "aaad181b5e86b5d596c2c249d8bf94a406f5e033354cbe26238bd44c250d8ae1",
      "start": 36
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 40,
      "path": "public/studio.js",
      "sha256": "9f93820a59d59a458aaeb5d75c7bb2163753e928d08042e7c8410692febbb8e4",
      "start": 40
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 80,
      "path": "public/studio.js",
      "sha256": "f37dabf1c4c1634cf679041445e8f31c2fcbbd69679a7714aea0724d6ee1a1ee",
      "start": 58
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 80,
      "path": "public/studio.js",
      "sha256": "6bd0a37ca72ff6058a845ace7fb3b8d4a77eb10dad86d94474b05a326b0ade7d",
      "start": 74
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 183,
      "path": "public/studio.js",
      "sha256": "0156c0121041e257f8ca8f4f08246c5761ff9ffb9f287cc6a2751cf23bc3c709",
      "start": 178
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 183,
      "path": "public/studio.js",
      "sha256": "9f66ba167c8ba15ffc78dfe9d9969d839180072a5423a66d8241c2a83932b110",
      "start": 183
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 216,
      "path": "public/studio.js",
      "sha256": "c434226c3d50f3da46944548b016161b5a8e43284a3d6e74f0f6cca4a6ee79ca",
      "start": 201
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 286,
      "path": "public/studio.js",
      "sha256": "6143e1e1ef4d600781be583bf8fca0c10cfc28f29be06962dd2dc391d6f92fe1",
      "start": 248
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 459,
      "path": "public/studio.js",
      "sha256": "ba85148c5085298cae0b3358ced17b1d4d050ab0e72dad23efeb08c3e62563e4",
      "start": 406
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 458,
      "path": "public/studio.js",
      "sha256": "ae0a48db6d013885d522b41f5d26c744ea71c5a98fe664afdb4c79ba078fe7cf",
      "start": 457
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 583,
      "path": "public/studio.js",
      "sha256": "5101fc7619f1ad283a3ac7599dda859a8c8e18e0e31f2c17e8f3b16143b05d3d",
      "start": 557
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 599,
      "path": "public/studio.js",
      "sha256": "353e9400d8d928e96faa052e3d4e4e3aa51c8605d95a7fece163ad175dc5cff3",
      "start": 557
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 558,
      "path": "public/studio.js",
      "sha256": "095fa0f1117b5ea40434140dde1a340c720ddbf326212e191838d4b156d316bc",
      "start": 558
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 560,
      "path": "public/studio.js",
      "sha256": "3af34602ae66a4a32d1f785e1cbea81442d4bf1256c8336d614450fb6ef3ef58",
      "start": 560
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 562,
      "path": "public/studio.js",
      "sha256": "557b89665ce679ea3872ab44bf2928ca045481f26932efbb53403edfff15b218",
      "start": 560
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 576,
      "path": "public/studio.js",
      "sha256": "052eab69621389195276a9927b4c2a4889c31d3f9386d11eb32228b29532dcd6",
      "start": 574
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 584,
      "path": "public/studio.js",
      "sha256": "a7b06048f825608bb705c0ca7f680f5f98b2b4d75be1ab84ab1ff47f865fd005",
      "start": 584
    },
    {
      "blob": "d2a31f2d35fe7c750a9a60c9c4c3d25dda0585e5",
      "end": 599,
      "path": "public/studio.js",
      "sha256": "c8c4b6fa2676418543163736667169c4ef211a7efd21ba153b17e5fcdeefa9c5",
      "start": 584
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 5,
      "path": "public/style.css",
      "sha256": "6d0a0da74e5e1c993ae130ab0a8e222961701278ca598b367703e738c1f1165f",
      "start": 3
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 9,
      "path": "public/style.css",
      "sha256": "7cb8958546c3738c027c82f705e711ca2c9c432bbd2b17fec81e364d7612b52d",
      "start": 3
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 16,
      "path": "public/style.css",
      "sha256": "0d6b7269f46a69d2fa2e41ebf23838223b92981ccb002190895e12b6c1b3af76",
      "start": 15
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 85,
      "path": "public/style.css",
      "sha256": "920d57d66519822f252a5c622b5abe2fa5fdf35e3e5b7b96e78666bca5d1dce5",
      "start": 81
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 123,
      "path": "public/style.css",
      "sha256": "9281de6771c0ed955ac1ef8ae74d3371117222a08f7b682fb9bcaea84139d11d",
      "start": 119
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 176,
      "path": "public/style.css",
      "sha256": "de43250109c15b92e0ee0163e410fb48a5838e54bd4c303cf94a7e32ddfcb160",
      "start": 173
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 268,
      "path": "public/style.css",
      "sha256": "c11ba7a1e3a80fbb46b04bf1ba4493d45e0f28c441fc27b75c084b99f51171e9",
      "start": 263
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 275,
      "path": "public/style.css",
      "sha256": "161bebdc5f950127bb0b15f7cf4f2815f6cfd4937996897a10b16baa64e2396b",
      "start": 272
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 278,
      "path": "public/style.css",
      "sha256": "314379d23fcbfdef39e1d379271ec14e8ffbdf40deb0e875b51de2e52d6f87f0",
      "start": 272
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 278,
      "path": "public/style.css",
      "sha256": "6c0e5e6cde97c76f22dce46a3ba312698d5f76f8d0cf18213138fb1b1b6f9b4a",
      "start": 278
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 290,
      "path": "public/style.css",
      "sha256": "fb1f6e48c64e386fbe9b12bc10b21bae493c15692f2765587b7a4b1defc24d3e",
      "start": 287
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 305,
      "path": "public/style.css",
      "sha256": "c7472e3bfee16c7f9f9c3b00ff7ce0f4147b60818a237c555b373540d47de127",
      "start": 299
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 318,
      "path": "public/style.css",
      "sha256": "3697543a4195ed71e5bfb4560b6acdeae1e288210dc1ccd3e04860eea6326f78",
      "start": 299
    },
    {
      "blob": "278f32619604504e6b60a6f2c4b3bdb22e0ef473",
      "end": 318,
      "path": "public/style.css",
      "sha256": "dc727777a229cdbc5ad925c3c626506ba1a717dfae55e25cc20eb56f154a8f1f",
      "start": 312
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 6,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "24d3c5e5cc8f6f275c3042c898418c367dd403cdb8cd57ef97eec0635c68aec0",
      "start": 1
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1448,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "144acdfdec63773a7157389cc2f6d08f651d7c9b1360420198f06896e09811ba",
      "start": 1442
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1510,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "57c787c629d1d41ffcb50146b6651cffdd9a28d20a935da0688fc67f3988c78a",
      "start": 1506
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1857,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "42020f4288247b589ec7d1e5724c61d953ea90679fe0db8d2449ee794a88dcd2",
      "start": 1844
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1852,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a440686a8062cd986f2b0db539c527db6dde4e080e529a8d3caa375da7fb4565",
      "start": 1849
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1857,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "4a531cd53a06026e894ab5c31d7a0f1e1a906809306d9b1e827f359176bfda89",
      "start": 1854
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1866,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a40f922a5918147223d8f3f8d4c6371833135d8b7e44eb2a5974fa528e3c779a",
      "start": 1860
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1946,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b9e93bebbd977684924a13c959f464d706b0e884d6f4ffdbfca51d518797c34d",
      "start": 1939
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1950,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "cf14a32120c034eafc76d4138166beb8c7a968a3633a0008e74f406dd9d2126d",
      "start": 1950
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1955,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "c435ff1f5502840b8eb7714befe60f1c9cafb103ea7b9bd18a4a679580e120ad",
      "start": 1950
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2190,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "8e4847d22bb2711724b4170fe654773bcbc52fe9e41d0117b9904c14d40573f0",
      "start": 2171
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2205,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "9c8404ab44a5de720fc0b8273503c4fb6d511108e1994649741c09c9a40bfeae",
      "start": 2197
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2357,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "2a05c7124e480e00fef92bab1fdd3a77fc4f7242e74cb5b0352ce8dc5c6eef46",
      "start": 2320
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2445,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "41f8af98b1d93cf962301df826acd3d1bd1dd69fadfe378512abd91a421dfb68",
      "start": 2443
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2826,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "72c08eb711ba00c02cd18365536c33fc31c5089b8640fd10ef2bcd6327fb699a",
      "start": 2814
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2845,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a01bc72c2c7b1c266b3511c70c21fb83a80fac7206a85111dec9f0d8d6749e5b",
      "start": 2827
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2838,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a39438babe6827ed81626679359b03c1c570630963b73604b6717e25cbbff0a3",
      "start": 2833
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2845,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "da1541b56271f375c3123e95d4622c985903ba6c4f1278563b0a4f93d4fa8acb",
      "start": 2839
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2882,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a2d4425acf45e41e3cf648e9ad12bfb226b8cf3433409644b695bb269c4b9cf2",
      "start": 2875
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2935,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "91efe93fb8ff481ab5bdbafefef7677375c6fb8ad6e45f5fba4e33b5bc940efb",
      "start": 2931
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3149,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "1708a5c8e72d3199f4ee9db1acf57e066b71ed3a589c669953cc7fab490cb8cb",
      "start": 3126
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3669,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a8dfc49916414da9aa28e201c3e2f6f4e9e0f197fc25f49f9eb6241bc1317453",
      "start": 3659
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3678,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b6edfbeb115306c67462d9fd59a7c1d67adc34ea26d98beb1168981c32a8e5b2",
      "start": 3671
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3753,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "de2f473fcc207268ba068a44c61df91ae4404a95c77df3345b9cf0eb11b468c5",
      "start": 3746
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3767,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "c5d7d113bcc450af54214835a1eb62f73bc79d2d56dcac8ae2f2abbc97777c7e",
      "start": 3755
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3782,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "f77c9780a460e423449bef89fe785a18cd94932ac350281b06bf292292be35e5",
      "start": 3770
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4289,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "f743aeabdb2653eb06d09838b7ee6febefbbb7751c2105c963561c00146158ed",
      "start": 4283
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4315,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b656c72f14eae20968668cb1d0221bf33d55ba857a6191a260feacad6a2f53d1",
      "start": 4292
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5287,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "885a15130ded3bdf47ffc19131c012cb918e8bebc010056b0dd69ae12e48084d",
      "start": 5271
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5303,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "ed444e2c402d2e640d0fe20d57c8f9e0aa4fcb5e297e6fb5d1185b34d382074a",
      "start": 5297
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5473,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "9d206ffb36055d65e64101ed871fb98ce453bc98aa854e8e8163b76dd5c3af64",
      "start": 5457
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5486,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "8c561e61a9365e34b9d22edee951e4a062330d1003fd74032b64e167df42b688",
      "start": 5481
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5513,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "3559c65c63f4f865b3ad481623e2a35940b2587dc6a25c1f448d9e0cb810c2d5",
      "start": 5490
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5507,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "471473c042903e525e76bedd88f08e2ca090fee2adc678ef8f940247ceb617ad",
      "start": 5507
    },
    {
      "blob": "c0f6d1952a0c356fe130ec153c8622d67f9191c7",
      "end": 6,
      "path": "scripts/art-test.mjs",
      "sha256": "a25f27978748958ca99c7c7b98c6048079ae9fe389927475a9eb6f614f91f797",
      "start": 6
    },
    {
      "blob": "c0f6d1952a0c356fe130ec153c8622d67f9191c7",
      "end": 46,
      "path": "scripts/art-test.mjs",
      "sha256": "c25e30b15bbe55579f27174922f4d1585bb514369f8ab993c16fba2e470b7113",
      "start": 34
    },
    {
      "blob": "da307d3bf076be079efcfbd0f652575f80947d92",
      "end": 65,
      "path": "scripts/check-local.mjs",
      "sha256": "6a8cc13235e01885f0b6f778d2cbb9caba713683e608b894a142753721c9bb3d",
      "start": 50
    },
    {
      "blob": "436df1245c09137e91e7bb3c3f98f9e0e17d77d7",
      "end": 13,
      "path": "scripts/stage.mjs",
      "sha256": "055625756b0a0f5a9c511da1c7391c26233cd9e59018593a8c35c79a057ca1af",
      "start": 6
    },
    {
      "blob": "436df1245c09137e91e7bb3c3f98f9e0e17d77d7",
      "end": 40,
      "path": "scripts/stage.mjs",
      "sha256": "cae263c9386c35e587da6d194e6ebfedea90d4d00e940cc1c9c5e6c8aa6c252f",
      "start": 35
    },
    {
      "blob": "436df1245c09137e91e7bb3c3f98f9e0e17d77d7",
      "end": 42,
      "path": "scripts/stage.mjs",
      "sha256": "5ab1ebb9a795eff2bbd738dee3eeb94b90590922c9cbbc1bb3b9f2996a9620f2",
      "start": 35
    },
    {
      "blob": "8e5f08c8b0497d13410ef26e774d9d05160d0c5a",
      "end": 6,
      "path": "src/panel-plan.mjs",
      "sha256": "a0b17cf2b23a34b8e8d4e47a805e481d5e60f00a96a984c3496acc27f43f0051",
      "start": 2
    },
    {
      "blob": "8e5f08c8b0497d13410ef26e774d9d05160d0c5a",
      "end": 32,
      "path": "src/panel-plan.mjs",
      "sha256": "00a56d6ea7e2c71372eaac4c25036c7ba48d8106542c7631f39237140daf4e55",
      "start": 10
    },
    {
      "blob": "8e5f08c8b0497d13410ef26e774d9d05160d0c5a",
      "end": 32,
      "path": "src/panel-plan.mjs",
      "sha256": "560ea8553b87a7fa598edf7c97baf98fa758d8e7063092df71befc1bde3cdfb8",
      "start": 25
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 1,
      "path": "src/worker.js",
      "sha256": "bfbdf68f2b2cbd4bc5e4c60ca29ffa4c86ba31b563205ab2a9ac4f7669b44b59",
      "start": 1
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 5,
      "path": "src/worker.js",
      "sha256": "a3ac70afc613caefca8c348625e2b53e5c66564054b61af55e941a90a83d9cc5",
      "start": 3
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 123,
      "path": "src/worker.js",
      "sha256": "9c62a469c50ac70a7a2e488182b83e2b6a8da4261e720686c640674646a9e0a2",
      "start": 117
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 183,
      "path": "src/worker.js",
      "sha256": "8fa04a75285d82bd91ca1b51d768e659e28679d8adb4ac08afba2410038d494a",
      "start": 165
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 209,
      "path": "src/worker.js",
      "sha256": "6f49e98be7681e8793ab636aaec61423d61e0ac74cdb3e09d052655959720a8b",
      "start": 185
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 241,
      "path": "src/worker.js",
      "sha256": "d94bfdce13d5608ddabe029068de3fd962c237bf149db0eaf6c8729d6d0e0636",
      "start": 212
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 290,
      "path": "src/worker.js",
      "sha256": "a4a3a267864f3bc71eb4364363e68856a1d8a2db3210dd5280fdf5d1d576fbd2",
      "start": 260
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 297,
      "path": "src/worker.js",
      "sha256": "71e68880f2d4a0c5079b6fa15451bdddf82c965de702f55f4518229e623a4154",
      "start": 293
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 320,
      "path": "src/worker.js",
      "sha256": "d746f26720fe721bc3cb8a0a1bb39f7c22e490450e4bc959d1d55d5489d20489",
      "start": 293
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 315,
      "path": "src/worker.js",
      "sha256": "ffcf98c32330da896599872e96251341c4b46aca088c375252b5d12ad4b04bff",
      "start": 308
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 320,
      "path": "src/worker.js",
      "sha256": "7614138067c8fd095dc9d189e5d20405a39419da466b3b58fcae69cf1ef7f4c0",
      "start": 317
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 367,
      "path": "src/worker.js",
      "sha256": "9c36e0449c9efc64c53d86fc6ab740450c362dea5c5039bc1d486a6af3a2cae9",
      "start": 362
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 395,
      "path": "src/worker.js",
      "sha256": "ecb0b1800549e323347fbcdd211e6ff3c021e7d22c7dcd8feb3965b2e7f41689",
      "start": 370
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 395,
      "path": "src/worker.js",
      "sha256": "8350b8eb659fe8f967ab033cb2f073da2fee539bfbf665e2fb87268fd96beecb",
      "start": 389
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 400,
      "path": "src/worker.js",
      "sha256": "5277758ec45f37ec7feaff91d37abdc4cafbe725d6f545ec2567335665a18735",
      "start": 397
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 468,
      "path": "src/worker.js",
      "sha256": "af31d44e2cb4bc24e18d6142927fd08ce92816a92fb039adbf6ad81bdfd75c90",
      "start": 466
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 512,
      "path": "src/worker.js",
      "sha256": "7c06077a2f85e1a0a119bf435d33a8d52c49dff0eda02b604fa154b6ddc94605",
      "start": 507
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 628,
      "path": "src/worker.js",
      "sha256": "e8e311ce604a1c5da26d895d5de87eb245219cff735de04f96020aa0f29214fe",
      "start": 596
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 673,
      "path": "src/worker.js",
      "sha256": "550a43f4b37edc925539ffa6e5046dbc7b31f38fd7d7ac3d5890f85953cdde4e",
      "start": 662
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 748,
      "path": "src/worker.js",
      "sha256": "a8ffc5e6f8ac99cbde2a7c3dfa3768470983715be0a14a89d926526c4fb70524",
      "start": 712
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 735,
      "path": "src/worker.js",
      "sha256": "825f1068742b98dc74e68c91e1948574b10cbe82ea62d21ed8e1bef21d5afbdd",
      "start": 728
    },
    {
      "blob": "af592c3202bcf1d69e5f73dc42eacd7b20caf826",
      "end": 904,
      "path": "src/worker.js",
      "sha256": "3e5c89c054398eb1807f31392fa1ffa9bbb21043f5be9e69e79f3cdd19e64f3e",
      "start": 881
    },
    {
      "blob": "dc5bd5e40a47ccb742a67894ab178efe16e84554",
      "end": 7,
      "path": "test/client.test.mjs",
      "sha256": "0798a2908348a59d1263e9e685e5e3c4f67d06935f36d07a1655a88ec337b70e",
      "start": 1
    },
    {
      "blob": "7cf195b94980b2890312c53021ceb675df7b14b0",
      "end": 5,
      "path": "test/lobby.test.mjs",
      "sha256": "64662763fa2c07d96bdada568fee3008c12dde2795556311cd2db26190b9316d",
      "start": 1
    },
    {
      "blob": "7cf195b94980b2890312c53021ceb675df7b14b0",
      "end": 5,
      "path": "test/lobby.test.mjs",
      "sha256": "435da46b5d506363ac747177bde4f643d5c5442db8394b2f2c57afde3e6632fd",
      "start": 5
    },
    {
      "blob": "7cf195b94980b2890312c53021ceb675df7b14b0",
      "end": 595,
      "path": "test/lobby.test.mjs",
      "sha256": "35a53b00c3d8053b39bc5a6f93437c941c5efc4fdc0a1507c0e1742809762e53",
      "start": 568
    },
    {
      "blob": "7cf195b94980b2890312c53021ceb675df7b14b0",
      "end": 591,
      "path": "test/lobby.test.mjs",
      "sha256": "ec19620db009cd94e3f4de2d4499af717ed4bb904828b12ceb54f0dd7f731834",
      "start": 588
    },
    {
      "blob": "a012aa4afe680ac14ffb6a3510acf1cb3689b430",
      "end": 42,
      "path": "test/markup.test.mjs",
      "sha256": "a3bcb9b3298e6eeab9a1032aad997007b96184820d28f0118a0dd45c7d0b1e8e",
      "start": 17
    },
    {
      "blob": "7d15ad277e4a7fdb37b8ed777fa4f1e7aa69291f",
      "end": 3,
      "path": "test/panel-plan.test.mjs",
      "sha256": "3df22f37785e77aeaa521401cea3bb0de755397d9b1f388cca6e1504cdc1567e",
      "start": 3
    },
    {
      "blob": "7d15ad277e4a7fdb37b8ed777fa4f1e7aa69291f",
      "end": 60,
      "path": "test/panel-plan.test.mjs",
      "sha256": "224c40def054abae5be7f522db0922cb1791e52b09a865c43ec10e199b94483a",
      "start": 5
    },
    {
      "blob": "b227083f097ef3899703e4102569083b7d45be3a",
      "end": 4,
      "path": "test/room.test.mjs",
      "sha256": "ecba34c21ffd3131c7431c7d0f68475d13ce8756a11836f4e945139bb2755727",
      "start": 1
    },
    {
      "blob": "b227083f097ef3899703e4102569083b7d45be3a",
      "end": 87,
      "path": "test/room.test.mjs",
      "sha256": "b06021ca1dee7730dc928080efe9220f15dd0493dabba163e7684d8f3676f90a",
      "start": 69
    },
    {
      "blob": "548bc5333e94d76e0007dff3678e3d6f2a167dc5",
      "end": 21,
      "path": "test/studio.test.mjs",
      "sha256": "d6b11e80c2ab85db364a78b3b2f836f7482f92e27682cd0291d58146283d66be",
      "start": 10
    },
    {
      "blob": "c2cb9ac78094b6c67502887fd535e2ac7e6be99d",
      "end": 3,
      "path": "wrangler.jsonc",
      "sha256": "62b6266e927da25b3e0822c6ee4a133538f9603c835e4ea051ede0f8c1666f61",
      "start": 3
    },
    {
      "blob": "c2cb9ac78094b6c67502887fd535e2ac7e6be99d",
      "end": 10,
      "path": "wrangler.jsonc",
      "sha256": "ab7ff660ca3eabb104df48a5bc7d7ad178755b7d130676b3a4c28db4c2d52312",
      "start": 3
    }
  ],
  "language": "ja",
  "revision": "4bf218879fd1024bd3241ebae164ef91ddf7f062",
  "schema_version": 1,
  "source_fingerprint": "ae4942ad7219597c04a0c22b28063a4a37a600c0851b49db655e6f51c65e10e0"
}
```

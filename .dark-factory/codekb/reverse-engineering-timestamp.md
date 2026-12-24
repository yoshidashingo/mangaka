# リバースエンジニアリングの記録

- 作成日時: 2026-12-24T11:01:55Z
- 対象コミット: c34a21bcea5fd4f2ffa20897842a62cb3a5c05f8
- 解析範囲: 一部
- 詳しく読んだファイル: 12
- 概要だけ見たファイル: 1
- 読まなかったファイル: 0
- 除外したファイル: blob\_size\_limit 6

## 照合用データ

```json
{
  "coverage": {
    "analyzed": [
      ".claude/",
      ".gitignore",
      "README.md",
      "docs/"
    ],
    "file_counts": {
      "analyzed": 12,
      "skimmed": 1,
      "unread": 0
    },
    "kind": "partial",
    "omitted_files": {
      "blob_size_limit": 6
    },
    "skimmed": [
      "reference/"
    ],
    "unread": []
  },
  "created_at": "2026-12-24T11:01:55Z",
  "documents": {
    "api-documentation.md": "aa9c575f6321bebf39a43d45fa7dfa70e8cfb11968c048d4435af5f072691f5b",
    "architecture.md": "1dcf2abb49f472e71ef8f68d1edd40103bdbd94dd25f217a3025f2c8eabed15f",
    "business-overview.md": "87ff41058844aca5f67c3230e11c087761a6f32908c1e40d281d5e5fa00428ae",
    "code-quality-assessment.md": "367fe41616681c11dc22c8e6cfc5118e769a276e36839ab6918ed259a747e6e2",
    "code-structure.md": "99e6e157224bd706a889033361c7edaf9a4dbdfba4f97cc2590fb4a7b8151c19",
    "component-inventory.md": "6281f271712642a5600e2eb65e1ca552a5cd5dd6d54d7c7bd44d50c7c046cefc",
    "dependencies.md": "3dd92452b969bb19676350b58a4b382842869643f968bb619cea1823cbd2a65e",
    "technology-stack.md": "b3b5ec667351ef51e15898e128057934e1ebf190073fb96ff02c2eeb13b525db"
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
      "end": 7,
      "path": ".claude/hooks/codekb.py",
      "sha256": "5a07de7b440461c16621083c0e036077aeb28e5ebec013397c73c006f8d4ee1d",
      "start": 7
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 8,
      "path": ".claude/hooks/codekb.py",
      "sha256": "a0746ce242018932e58981708e0183fd2b289796cd3a51877d5cff0daddd46c5",
      "start": 8
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 9,
      "path": ".claude/hooks/codekb.py",
      "sha256": "b750893c47f45c6f187618180e7801483c0302f4ed4d1db602308e5367693369",
      "start": 9
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 16,
      "path": ".claude/hooks/codekb.py",
      "sha256": "17ea74bb79ba96edc39a8382a97f22993b80cc4088b3e2717a98917c60c1dd5a",
      "start": 16
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 23,
      "path": ".claude/hooks/codekb.py",
      "sha256": "81891420e44bd26cf8599b91477cb10b060140bbb1ac5e066f5f8f07ee68ede8",
      "start": 23
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 150,
      "path": ".claude/hooks/codekb.py",
      "sha256": "a933a938491e0da6b6280284c651a1ccd4f39a5743a9f5fe57721fb8f5e6f86a",
      "start": 150
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 196,
      "path": ".claude/hooks/codekb.py",
      "sha256": "1eae8a86bbb12a4b2ac46e7f9024b9986830ff12e31bc83b1475e6930e5bc287",
      "start": 196
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 221,
      "path": ".claude/hooks/codekb.py",
      "sha256": "1ed03f61f4318c1c85da43f47b38ed9658d88dfb0f889d47146fb927d4e1ce33",
      "start": 221
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 223,
      "path": ".claude/hooks/codekb.py",
      "sha256": "6e325414cdb943c2e72711d18ec29232ae35b6b07bf015c03037a543d348348e",
      "start": 223
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 226,
      "path": ".claude/hooks/codekb.py",
      "sha256": "4ca01696d578ae96c5942cea305fe13459674c3ce4084169b70f1c5efcd7d526",
      "start": 226
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 237,
      "path": ".claude/hooks/codekb.py",
      "sha256": "8d437a9adeca6d89309c4f17b9ba008282641c7ee4f190aeb23e0a7e4949c798",
      "start": 237
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 242,
      "path": ".claude/hooks/codekb.py",
      "sha256": "dd077a0bae543a290826d120c691b4731d71c3ba3b9d73c7b681e48eee237cc8",
      "start": 242
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 272,
      "path": ".claude/hooks/codekb.py",
      "sha256": "2ccdd132e028396f443f86ff4ba2f8d36483899b23e51a0b69c4eea3c4e6c0cb",
      "start": 272
    },
    {
      "blob": "e939be3f366601676d0afb8d502bb1068f403608",
      "end": 4,
      "path": ".claude/settings.json",
      "sha256": "1818e90207442d8c97e457b50b25cc5dd4c8093647e3c89e4be01885841760d2",
      "start": 4
    },
    {
      "blob": "e939be3f366601676d0afb8d502bb1068f403608",
      "end": 17,
      "path": ".claude/settings.json",
      "sha256": "cf1662e4b661fedec0a18b15afd363088f2cf970169a29833445af51e3917007",
      "start": 17
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 1,
      "path": "README.md",
      "sha256": "62bf27d4f6564c3ccc8c83a9a07e6a0552539e24f36b70f329ca98523f52f30e",
      "start": 1
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 3,
      "path": "README.md",
      "sha256": "a32195a5198bd43fbc8a176cfdd183be477e3ffd06b451be5c808dfaf387656c",
      "start": 3
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 4,
      "path": "README.md",
      "sha256": "9586fa1b3783882b22c1e7d56ce11224ed95e017f9f49ef2e5c6ff12fcf523e3",
      "start": 4
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 6,
      "path": "README.md",
      "sha256": "6101a4c457968628f0fe6f79a2c2ceb780b73e3b7054f7ff412ef0d6e7c04cf6",
      "start": 6
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 10,
      "path": "README.md",
      "sha256": "bc1ab8ddcdae5ab52c4a39ada8340721a4317fc6ac466f57a18011fe7c82408c",
      "start": 10
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 17,
      "path": "README.md",
      "sha256": "01264b697ec8e80a187e452bb829d491267aec770d4bb574b64d066fcf832338",
      "start": 17
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 24,
      "path": "README.md",
      "sha256": "40ad3ca6f2c0c938d712deb0090b3f60b7a7a6d908b8d1e563fe17552fc0853d",
      "start": 24
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 32,
      "path": "README.md",
      "sha256": "203c96a750df1d2adf5753fb40f1437b7ba2c3f1576a74632f8160c63b985ec0",
      "start": 32
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 37,
      "path": "README.md",
      "sha256": "fba3289b352d8c0821cebc562db07ba817a4b753dcd0586f5ce4dcc556c26373",
      "start": 37
    },
    {
      "blob": "02e2412d77d2015d706584902e52bf5089b7f76f",
      "end": 43,
      "path": "README.md",
      "sha256": "35542a34e8e0c93127257fc303274440f3be509353a97ad30554c6b088f22e75",
      "start": 43
    },
    {
      "blob": "ab078a947a3ec837ff29c67fc3af9091d07ed417",
      "end": 1,
      "path": "docs/knowledge/README.md",
      "sha256": "68fa6ff0b173003a4f4f1826f03eb681da4eac559e06347e121e6ca87d14690b",
      "start": 1
    },
    {
      "blob": "ab078a947a3ec837ff29c67fc3af9091d07ed417",
      "end": 3,
      "path": "docs/knowledge/README.md",
      "sha256": "6101214a1ebaad2fa2d2672d73ac3c99b525925a0dd841fb0d3cb42994320470",
      "start": 3
    },
    {
      "blob": "ab078a947a3ec837ff29c67fc3af9091d07ed417",
      "end": 4,
      "path": "docs/knowledge/README.md",
      "sha256": "0376c904df3b169d3b3f1a93cecb8c8dc6aebe8d37d55aef03b62ffe9e8aa9ee",
      "start": 4
    },
    {
      "blob": "caed1c7bde775a83e1db583945c9f044b4cfd188",
      "end": 7,
      "path": "docs/knowledge/drawing.md",
      "sha256": "9f2584fbbed8d0dc578780ff8ea28e83d7f845449d754e6232a77f39ca03d527",
      "start": 7
    },
    {
      "blob": "caed1c7bde775a83e1db583945c9f044b4cfd188",
      "end": 15,
      "path": "docs/knowledge/drawing.md",
      "sha256": "3320b7b126c6138fb1bd152dfcb118e344932b4282e01adf7c8feacbff7555ba",
      "start": 15
    },
    {
      "blob": "6e5ed6e1255caa1ed435e8e05b98269806a0e3ff",
      "end": 1,
      "path": "docs/knowledge/factory.md",
      "sha256": "12ce304adda8b215e6748affd0fbdedbb9a4b9e195e1873606b9e2ea04019185",
      "start": 1
    },
    {
      "blob": "3623ad328bf94f177f929082223ebecfb3ac6222",
      "end": 5,
      "path": "docs/knowledge/game-flow.md",
      "sha256": "75ceeb177666c89792cbe4e5de36707c2b33c778c58b32459b68a6ed7f6a55f5",
      "start": 5
    },
    {
      "blob": "3623ad328bf94f177f929082223ebecfb3ac6222",
      "end": 7,
      "path": "docs/knowledge/game-flow.md",
      "sha256": "11a3b749f4bb58d3d0d0e48fda23fc0b4bf579bcbe5a5650a8870cd3ccd3757f",
      "start": 7
    },
    {
      "blob": "3623ad328bf94f177f929082223ebecfb3ac6222",
      "end": 11,
      "path": "docs/knowledge/game-flow.md",
      "sha256": "af06205327554e3506720e952d34a80b472dbe2f6f46fb96f7f359af003948a2",
      "start": 11
    },
    {
      "blob": "3623ad328bf94f177f929082223ebecfb3ac6222",
      "end": 13,
      "path": "docs/knowledge/game-flow.md",
      "sha256": "42b948cc74141ab0228920de385a8a4168083e002a76e12b5fdb75cb6e6b0947",
      "start": 13
    },
    {
      "blob": "3623ad328bf94f177f929082223ebecfb3ac6222",
      "end": 17,
      "path": "docs/knowledge/game-flow.md",
      "sha256": "24cf19e10e9e515c330bb9cd9675268bc5d66b7fcf12ff3cec8adab9511dfe3b",
      "start": 17
    },
    {
      "blob": "9eece39761c3549ce546763b0feab8f097bdc0fb",
      "end": 5,
      "path": "docs/knowledge/research.md",
      "sha256": "5fbeb7eb0ea78ef35f0c0638223c205235982f06d1d872fbd7b6c867677df5cc",
      "start": 5
    },
    {
      "blob": "9eece39761c3549ce546763b0feab8f097bdc0fb",
      "end": 9,
      "path": "docs/knowledge/research.md",
      "sha256": "3652f778ca0414067f13ec96c233742c0dc6713f4d66e8a7bbcbf9d75b412cc0",
      "start": 9
    },
    {
      "blob": "9eece39761c3549ce546763b0feab8f097bdc0fb",
      "end": 10,
      "path": "docs/knowledge/research.md",
      "sha256": "95470c37d7ee67181aa7ae6a24f32e4e4d364d6e05ffbc6eecde21139ee6d808",
      "start": 10
    },
    {
      "blob": "9eece39761c3549ce546763b0feab8f097bdc0fb",
      "end": 15,
      "path": "docs/knowledge/research.md",
      "sha256": "60e81a13256187e81cc710a909bbb8af3a821b0eed3a28207958b1197a7b2e69",
      "start": 15
    },
    {
      "blob": "9eece39761c3549ce546763b0feab8f097bdc0fb",
      "end": 25,
      "path": "docs/knowledge/research.md",
      "sha256": "5f44fea74dfaa114620e6ca0f065d188b9003142d98e1eff7db798cf9a6f31b7",
      "start": 25
    },
    {
      "blob": "d42a354cadeccf9286bacaaec952b52e99eb4d7e",
      "end": 7,
      "path": "docs/knowledge/services.md",
      "sha256": "68989633d1ecef2d132e1fa1c6544e80839fd46548a0b1a86cd74efaa062a11e",
      "start": 7
    },
    {
      "blob": "d42a354cadeccf9286bacaaec952b52e99eb4d7e",
      "end": 15,
      "path": "docs/knowledge/services.md",
      "sha256": "55e1247a0f4f25207cb59c64f7326006c72534cd6ff2cd8db2f259bba7d9106c",
      "start": 15
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 3,
      "path": "docs/knowledge/verification.md",
      "sha256": "10e18c005501b0b80ff525a0fc4c78376b6442be25749c71f442e90c6770796c",
      "start": 3
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 4,
      "path": "docs/knowledge/verification.md",
      "sha256": "a041756a3522dbd976b9df67fce05dcf19e4b01d125f1b5b017afe3a27210b5c",
      "start": 4
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 7,
      "path": "docs/knowledge/verification.md",
      "sha256": "4f8926cd95998ef63db98aebf14128afb8dc8bcbff8fa483f9a2e649a14dcaa1",
      "start": 7
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 18,
      "path": "docs/knowledge/verification.md",
      "sha256": "202a35c709b11e29b2bfc5ea925f0b065cc381b0891ec1f5d00301f04cb35736",
      "start": 18
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 22,
      "path": "docs/knowledge/verification.md",
      "sha256": "8a764105ba2c33d56394c2a62fe134485d75863aadd5d6c54feb82612c9d9d59",
      "start": 22
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 23,
      "path": "docs/knowledge/verification.md",
      "sha256": "4af367e5b6e3dbdcc8eebe27450c12a39680a0d206a4e1112c3670fddfdd2990",
      "start": 23
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 24,
      "path": "docs/knowledge/verification.md",
      "sha256": "82b90b891b4582fb76137967d3dd1b00840c0bb0a1a891cb97ee20455473f3ab",
      "start": 24
    },
    {
      "blob": "7141c9aa930dc634f2f25647105ef2e90aab3daa",
      "end": 27,
      "path": "docs/knowledge/verification.md",
      "sha256": "ef95b06b79c194ce4d21918dbb823916ee72b885d08570d9f67a72b7817693b0",
      "start": 27
    },
    {
      "blob": "40324d7edad04efb9261bb214c005e39bbe94a67",
      "end": 7,
      "path": "docs/knowledge/works.md",
      "sha256": "5371af72b8192344d86ae4c5506af20b397bbb0ec10097a605d3422692d8a906",
      "start": 7
    },
    {
      "blob": "40324d7edad04efb9261bb214c005e39bbe94a67",
      "end": 14,
      "path": "docs/knowledge/works.md",
      "sha256": "20d66be3ddbea13945fca0ee38469d64e169765daad7f1cb2d27d49af5cee009",
      "start": 14
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3d0b6f5e309df8fce8815f908dd6821b0496cf43cd9fb4ff7ea9c0ce74770826",
      "start": 1
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "70b73ee98494d3733b4f6a5f5dcf095d2e56914b072120024cab116f14e9e6a8",
      "start": 4
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 6,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "1632002cf16513a8f5ab6b950d3c8ea7c87574116d1ec9f8c7970a8a0b65c84b",
      "start": 6
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1452,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ece19946e6bef82a740390f9ed384ee3f4cd730f3bc8b5f48c75c70145f864a4",
      "start": 1452
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1470,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ef6fd5f153dc74f8d6d869370f37e3de09ea9abea34e222e0af004158492b402",
      "start": 1470
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1495,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ddc4ca31c861df9690799310021610f266ffea9ee52831c5c099514a09c0c5e9",
      "start": 1495
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1496,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7ae7b53f6c3e736cc498af86eade16a164bcebbf9e8d4ead048746156da1f14b",
      "start": 1496
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1497,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "095e5d202a47d6f876061cc1e932fb6f215a6d5253030ffc53ab16ed4cb5aed6",
      "start": 1497
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1503,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "dd3116b68fcff89c8d907d4fd51aa6ba7012502c8b32dbe9f23f27d5fc921c84",
      "start": 1503
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1516,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2ad7328ed754c5d13edb1356a890b210a15d320cfbff74de5a7418ad49333889",
      "start": 1516
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1565,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "4715a9b7db7a1dbeadea3e3efaeaa07645b4b51658359be67cf39ac3d2066811",
      "start": 1565
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1584,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9e6132d38273006642995f036f9ece24fbd57a32d1c7e929bba17c2a40b2799b",
      "start": 1584
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1600,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "15a10171334cba702b0c332e2bf50d4a76751153a4c4660c433b3d3b2704e376",
      "start": 1600
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1625,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "4b6acd8aa0e1538c9243c6e91e5a8ecdbc55e09a7ddbb5e2eb09f3d9a2e45973",
      "start": 1625
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1629,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0af72c435d1f3b6c5a094b74425b98e2a77644ef1e2ee24b3e5e7d66896215a2",
      "start": 1629
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1741,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0794899dc2b3f011a07e0475f2b5ccf826315572b805c7d959ad1e18d58f0a7f",
      "start": 1741
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1950,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "cf14a32120c034eafc76d4138166beb8c7a968a3633a0008e74f406dd9d2126d",
      "start": 1950
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1959,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d50a44875c70e330bd5c7247fb0a751bfa86610f4abb5862e2bbad5e25fc5905",
      "start": 1959
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1988,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7e584f8f0bd8e45584b7c8580c56e358eb7c29a8bc935fd320168492626b66b0",
      "start": 1988
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2099,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "bb997806dccb7084e414592458eec682c542c1c5a163ceee9afd35bab0a00dd2",
      "start": 2099
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2105,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "08c4659c8a5de2a86f469fe7ac39c79d6a59d17fecdfe65d81f3682e3b5d0a65",
      "start": 2105
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2113,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9489ce073beb441e2d64ad965213d312da43268ebffb063af6fc5d42318a55c4",
      "start": 2113
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2120,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "811270aed15653917c95eae4a59a9e8d1661d5a96a6b22697e593da78a31602d",
      "start": 2120
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2148,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "832171a5a7290200e6667647f7e070225417765678e959c0e6e0acb592e39f22",
      "start": 2148
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2167,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "08ef627e54b8867e3551b4f4ce939e7562e55cbb18014909059e8b9e83b07430",
      "start": 2167
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2168,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "44b435fe1779bd439d1e0c2b3dc78d2f4e822c918dee52f5aa35427633d67f6d",
      "start": 2168
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2180,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0793f3bd4e7cf3c385ac5f909e44d259f2dca903737b13b754c224fbe53de978",
      "start": 2180
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2182,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "e641827bdbbacc51a17b0d275e9719922ef022f7430efd6305d846a27625d409",
      "start": 2182
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2207,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3f955bed1a98d8234bf136e1198d635846d3ba942234fbe42769ce12e4933186",
      "start": 2207
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2413,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "06919acfbedbb276b8abb94e5d496a83258d6f30fa60c234f88a97ffc1813707",
      "start": 2413
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2639,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "018251aae4b90772d87b8d4145b647dd03f80d7733eb2cd9d45589cc88592611",
      "start": 2639
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2724,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0c012519ab08de62a1bce3b5e1420b4b173525bec04d04730804cdc17b7f520b",
      "start": 2724
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2796,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f1b9bd16c5bfaf14e88719f088ddf995598485e738d20eeb5e1d488bf7e6115a",
      "start": 2796
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2826,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "e4db44f0656b3b13c4129667f85df23076d69b3a1efe5cba336b2dbc0f4256f6",
      "start": 2826
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2849,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "32e902dc0448529ea07dc1e5f3bfd4428fc1007cbe6a0ce0370e21429871022e",
      "start": 2849
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2899,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0aa344a00927292475f031bd9e23eda5ef5fb1d7929f76e85c5950ffd85191aa",
      "start": 2899
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2965,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7b9d4cd9495a746c664b09e0676d23a4727944037c6d13b3f3598c766a4c927f",
      "start": 2965
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2995,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d640ee8f2eb21cd9d71df29a88818e836b93a99b840bc0144c1410774d5e0924",
      "start": 2995
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3037,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9123fdd52151482f1669f8f3351de0a40e55547f36846d88b1d9d09cb383a313",
      "start": 3037
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3044,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "fb7947e054da0356e25264157983c90464057bb6a33bba23aa1b746393d4fe51",
      "start": 3044
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3047,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "27254364344ec571ffb34ede0d51fe7a70dd77e04d491d2da2a66cc74f716d15",
      "start": 3047
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3089,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d07bc54a889ac3b27d29843b10475deb16e6c5ec5ede5258b08f051837bab44c",
      "start": 3089
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3103,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "441ef6b430cbff5429a678f35023ba9b2b1871ce216bbf5bb99b275202042dad",
      "start": 3103
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3104,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "8881a5f51858c167b5bacd2465388ddac2f53746dbf9fffcdd19efdb9a7c764e",
      "start": 3104
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3106,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "4efb66865c0b970e4b62902f180347211a6d5dc22b144b8b80ccdaf450a34654",
      "start": 3106
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3126,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5f724029a230462b1c14a29b03c4ec4e8c2c91810bd348a8d4560fc5c47e74c1",
      "start": 3126
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3155,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "93d836030a77ce2ec03973859e4ebdac449240dc34bf66e756738069b27252ca",
      "start": 3155
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3180,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3a4e9597d237fc2b9bcff5ce924b4d48099c6a6f754fd0aff8feccc5becc5b6b",
      "start": 3180
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3182,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0440877db2bb60c384960f4e7be858bc8ef1fbccdf3df92f9577c8b54c38e398",
      "start": 3182
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3188,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "a26dbffb636332baa441d31d947f0747e59fc834f021624a5bc7f38753cb3ac0",
      "start": 3188
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3395,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "292f11ee07c8994a4c30ed8977c3227c1d44b1b5ea52aa152a80d09214e3b209",
      "start": 3395
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3407,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "18cf8ce2c9319fac35c7a91a829edcd63ba1f60d85211910820229ae99c7ee5b",
      "start": 3407
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3417,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7cb8a9da2facf8582d25b00c6a3c8d901fa640bda6dc5483d311ad917e697d72",
      "start": 3417
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3418,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "32e902dc0448529ea07dc1e5f3bfd4428fc1007cbe6a0ce0370e21429871022e",
      "start": 3418
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3431,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "305a17d1e6a27f9cb31af327896e0dd57e9cd568da4dc15e6614a747243301c9",
      "start": 3431
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3432,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7ba812f2a7c3dc7e55338e3958f6a13d629314a52cafc609f494f376e4355eb0",
      "start": 3432
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3435,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5f1afb7917470279f1fb25493a4ab7870a94e2e0139211e62adc4e4606bd0a4c",
      "start": 3435
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3436,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "68d91974f3af5e68221bc0bae15ed5785487225ee6a19a2d2b450705b4b1a3a9",
      "start": 3436
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3441,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "72ed6a46830a6fa0cfdb17b17c572f72c99ef45e791377c6b3ac46bc6a9f6d36",
      "start": 3441
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3442,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d68d28565fc96ed85ded11455af80d0f71af7a412de81f9fd84830ba4c9bca09",
      "start": 3442
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3447,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f1cb6b508e46418b5c2f4e9b274d0383027427b91c5847d2192cc120e73945e1",
      "start": 3447
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3461,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7d8562f8c36465a3db5930b7ea1978ab59ddfc271f43ffe27277c643a97b15c2",
      "start": 3461
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3465,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7385c0d02464d3b69395c4ce7f7ba1c69a80af8935439ee6d7e3da5ee0b449ef",
      "start": 3465
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3469,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "a840ef8ec37da591419994510a647c4391de049ffa5cff09f2c6315bee5e146a",
      "start": 3469
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3471,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "e576fb2ca4c7436cd3ebe5dbf5a277b52ffe36fd9d16d36e8a7605f52c46c731",
      "start": 3471
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3484,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d4b058f03bd93140add95c12cdeb20f36ec857c210d21fa7aeb95a4b2d75fe41",
      "start": 3484
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3490,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "16235bcf28b79eda4ba0fdf3d88f17fd8065cade47273546a6d2b143febbc544",
      "start": 3490
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3521,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "90a3424483fcbe711d29a3b06153dc3c293e0bfc270e547162c3f5b75b648e6e",
      "start": 3521
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3531,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9991915c19bd08e2a07352449ba995391faae4a63e0a9873cd91d619bdfd73b7",
      "start": 3531
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3548,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d6053036d2b44e2b9ec1059cf903b9a4ec75df08a1f15f23b540444626372d62",
      "start": 3548
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3557,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "33a804be37e148fc86a23c0a1c0f8edac6bdd195292509a75e64bfd8e2532e21",
      "start": 3557
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3558,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6c2ff29125e030053ea4b5bf867d513c0d29facad81a443cfc745b309497369d",
      "start": 3558
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3563,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2aa96a19ff2de3518e2565f5b83f07db07f3597e782975cb81017c31a4043c72",
      "start": 3563
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3564,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5546a07baf3bc68954a8076012a7f64360f11ebfb22ba08c44df7d011719881a",
      "start": 3564
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3568,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ba3fd1f43bc2656a58ae4fd0876bff668841bca94e9c499fa8bb73ffcfa45026",
      "start": 3568
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3573,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f4108dae08536c559ac1d64f422f2eb7663d51ae2646221ebc48f18c633b4792",
      "start": 3573
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3584,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "1d36c8e9b59b9b767a63db2c850b579c3cbb5b04ba64ea178adbac5d769a4690",
      "start": 3584
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3596,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "c7b3f51f7802ce179d62e8f4dc186743a919bf9cb72c3f4bb00f502c62d7d10f",
      "start": 3596
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3605,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5977f5f557865f3f0c94d5517dba8b414b6f4e028eaa0063de8cc588c47affc3",
      "start": 3605
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3615,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "50aed5c2b8b5ba44cdd15fbdd9a8b27cc928f0d5aedd23343afda8b76ad27e5b",
      "start": 3615
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3617,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "beff3cd8b4ba07074d10145b1fe8d9802d42fc1e0c5c7dd1412fd8cd7beb2c51",
      "start": 3617
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3618,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "211f435221b12b8bc0e3165a1bb5dda6d2dde457f3b69bfe371b059b40ae9485",
      "start": 3618
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3620,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "33e0edeaa97055f91ae73b45bbb5e1bbb7ffdc367b1874f9d1d903563123e695",
      "start": 3620
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3633,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2792c3a2812f8b12885ecf78948efd71b67db04beaa288ca9804c5e02cada9e4",
      "start": 3633
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3648,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5ad44c4b34d27eaf2966d8314160f1fc3f7afa630d79645c038fde618df13872",
      "start": 3648
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3657,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5531bb052766a34b7eda9086a59fede4c52cce5c155b998bcf1d9ba71878f438",
      "start": 3657
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3661,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6c001275237680fbcbe3ed3c1623ea5f014bfcb32af06d8729632627e894bebe",
      "start": 3661
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3663,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f9d235679f0fb30685fe97821c9c92a2671fd75e7835db73d445cfd763fca509",
      "start": 3663
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3675,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3fee0a5481936b9eb6c4902db9906b43d392090f3f5bfca9684689b3ebfc9be3",
      "start": 3675
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3685,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5a2b566cd056a7a5d68b070fed55fa664c1a571ac5135a2923e10dbd409009f8",
      "start": 3685
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3743,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f4b69f1a8c6390d13ce3b177fdb6274d3690cf28a319804bbd1f2d138675145a",
      "start": 3743
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3746,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d0efc9b366d97735239a82b6181283a13820dbef2a16e18bd26f8ab16254f793",
      "start": 3746
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3747,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d32640222101421407c74da6bf2f230eb58bf3d6cc91476160e073d86899ea01",
      "start": 3747
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3750,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "caeef59de4bdd1baede6eb14c1b7a40429507aa1ba0ae2b7cb9aaedebdddae1b",
      "start": 3750
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3752,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f29f2dcd884cb4df73e3797691380eebd89aa44ecd64117c7c045b1bd20007cb",
      "start": 3752
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3755,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0ce2f7360b2969da5c48866f15c9c648ed5a3c102d2f4cbcd75249d83264d1fc",
      "start": 3755
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3766,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d15274d605b004a7f232979af6d55da63f7efe95e7c20522e8260b947b700dd4",
      "start": 3758
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3764,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "af344d60735b87b2fbc1ec3c412bf2af98088de8a0e5824841936d79ba33f54e",
      "start": 3764
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3770,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "81a376a62c02c06d108068820df74e29d2da14db208cb0d80a868b5c5ee020c6",
      "start": 3770
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3771,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "320e819a6cf19e93b33ba4551c494ed4a1c3a70c2ca8bfc3c6b421872187f047",
      "start": 3771
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3782,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9fc0ee5e37120170b01a64eeec16dc34e40618c48c1aaf1dd303bc6e0db3e079",
      "start": 3772
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3778,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0aa344a00927292475f031bd9e23eda5ef5fb1d7929f76e85c5950ffd85191aa",
      "start": 3778
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3791,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9f8da97f020823bd715069639473b24f0a18cd1b9aa864d9d697d992ceca3c6e",
      "start": 3783
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3789,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "095bdbf1dd122a221c4553082142551e13385b0d5fcbef70627e670799be1d9e",
      "start": 3789
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3801,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "61c1249ae694291b9490cf6bd1f503fbcf8b8dc469abcd186c8ddd9b3cab8948",
      "start": 3792
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3796,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "db1f292f888c49a2619106981efc2a4ca4614646617c1a4147028067df5c7215",
      "start": 3796
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3800,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3d6c822115b4512530ac7f127896c607d60e2ab915de33fe983b6dd5378cd153",
      "start": 3800
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3802,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3fd89d33c6f9a6bd5c16491c211a90984dd9e594137c9f0686b0887587718dc5",
      "start": 3802
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3804,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "90e0427fdb7505e62dbfce2ef1f671b3cec5434f43a1548ab4b13822514ac8f7",
      "start": 3804
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3805,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "eda69c001ad49ee2dc16bc32a092f9074589baa4aaaee6cd94ca468cf1267911",
      "start": 3805
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3809,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6097636bb6aa6b46a2778ae031d00a13d273035f73d73ae8bf1c85c1f3f4fa48",
      "start": 3806
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3807,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "730f459cc6fce7c0cd826a9c3a7c4bb73d502a2f0099f35dbe5fde89bb96df8a",
      "start": 3807
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3808,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "87c5cd8aa7c947f4c3d206eab548e68331a3b25ef598ba1912b38d1d21c70c1a",
      "start": 3808
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3814,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "1b821c04ac7c74d58276e78b5606eda143c7a1ed4cf79e61ab8646dc8c25ffbe",
      "start": 3814
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3839,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7023bd86242b3bd69ff7d7700951dceae193d18f52e796c829ff8184cd29a57c",
      "start": 3839
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3840,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f2c7fef9ce39252a698bb19bb44ccef673b9b897a96a78d927b77df915a53e83",
      "start": 3840
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3849,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6f784328a47f813b0e4d2bc12454f9ecb63ef56e4e73d6529633b25a11c7b288",
      "start": 3840
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3854,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6fe4d344ade0fa3d01cec21647fbab270538555d3d9be80307d8c8f61c51be0e",
      "start": 3854
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3857,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "8a118064b6cee5425f50e293cdfeca5a097132dbca76027cd1db648c873b32c2",
      "start": 3854
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3860,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "a0e276b98af13e0044a1b8d9ea3736c5542d2402ffc03366043a1d14081095b7",
      "start": 3860
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3861,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ec778dda77ddc970bb8120a840be9640302febdf4b9db3f36a16466199504da8",
      "start": 3861
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3928,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f7a60470a173ebd61eb71b21a32a782b5bf87e2d0a866b116fd8a1a76f89323a",
      "start": 3928
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3948,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f4108dae08536c559ac1d64f422f2eb7663d51ae2646221ebc48f18c633b4792",
      "start": 3948
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3961,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3dae52e46dc09844b27e3c3a5acb00fdd427211ffdf3e3d32af2ed08db97453e",
      "start": 3961
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4006,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5463180896677e54ecc772fff8ff37eac922fdf3687b97f500af7fef73ad59bb",
      "start": 4006
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4124,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5c06ae82f25cae50ba0637eb14ddf559c7bfd2828173af2de39c7725175bc02a",
      "start": 4124
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4146,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "8f85042ab3171166bff6ac4e6f06877473595bb5a6e0423fd74ebead97da82fa",
      "start": 4124
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4130,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2b3220927ee47b19ec9adb91b11a3ce9071a3fad574a0bdef43a1f3ef4ad941c",
      "start": 4130
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4139,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "62c58e0318a21d41a67ed04b1a4e1f32561350bc47bf865858942f62f258d6b1",
      "start": 4139
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4140,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "07a9fb4f0fc480a6a914b4fb9b9d18166691c1d29e9769da73fcd5bb9ad5ba2e",
      "start": 4140
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4145,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "945d617163ea45fa9b5ebc4dac3b2d03b258fe4961b8e57ae4f48e633deae6c9",
      "start": 4145
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4148,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6c10fc819f58297d5252a0f0479f0b01caece548e66e9cb360842f172a8d48b0",
      "start": 4148
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4155,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "6083ae4f739988ccf42700a3f9c41a8714e3cd1b01838d5bdb849f7f1f08b284",
      "start": 4155
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4159,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "dd7d12c1daad622e0bdf3f46795029c6b3213d0edd6672e9ca6f76330d668adb",
      "start": 4159
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4167,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "87557f25cc5c86941f9fe4fcc424dda4cbb93f35faba639321b26593ce053eb6",
      "start": 4167
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4169,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "8d3dca1b5088d6f1f61f643885b93850c2b2e642b11a8941e6dc42e4445cafaf",
      "start": 4169
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4197,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9e80d710d23bbc59dacf61c4d3c830e1b6e96b6c727b278c13db902c43d00a71",
      "start": 4185
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4190,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "88aa6f9ece8a7cf160268656d7c479cea1f2c1f7716226e2dfc459a7f00ed28e",
      "start": 4190
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4206,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "b5091c3f4d966cf563a741a68a4f428db6a3c502fcbca9907e3390c8a4bec250",
      "start": 4199
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4208,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "36712b1f06e9db0e046b67d72c109198ee098737ebf8b052bb8d52734b459f6e",
      "start": 4208
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4220,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "3bb1208e57819617421fe50bbcd6077f52e6c6e2266bad7e0cd1e834124b4ebf",
      "start": 4220
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4225,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "661993970329cd6dcc3fb1dee745b97b1ea14ac5602c5cce7c6e7d7f04b3514a",
      "start": 4225
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4228,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "bacddb9cd2a5119d0348e74692fa9a454454c1d28b336d54ab196ab35767dfe3",
      "start": 4228
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4283,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "c2e44dc3cdb23f18adb25d69c39b17e1486fa22220a8ab9761c2ebc4c65020fd",
      "start": 4283
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4292,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "a576dc1ea9b5fd0184d5f9ebf6bb25062d4ed6083c6c73b497752935cbe43579",
      "start": 4292
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4294,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f4108dae08536c559ac1d64f422f2eb7663d51ae2646221ebc48f18c633b4792",
      "start": 4294
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4378,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "a96e384fe68c607b9c402d7213ccd3191ec0bc0f78a7e05ba3bd2863b75085ff",
      "start": 4378
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4412,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "218d892ec78c2c70ea2549d8199b022e25902f786dbf2d1ceba30ce7f64fcb9f",
      "start": 4412
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4456,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "096c08abd16c8f774e038c54ba5693956b6001c5640a750bd1340b9cc1145261",
      "start": 4456
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4537,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2a07718a1df1f68e36d963d11a210fd47d12fc432f7bb231393c86092bd5b484",
      "start": 4537
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4646,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5924299d299496e2a7e8150d82d71f0b05c260c6c304d217957f68e81d0e83a1",
      "start": 4646
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4677,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "c8bd2bfbcf4746d8efa931a5305f03a943696d1b1f77751fbd81941636bc78ae",
      "start": 4677
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 4770,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f695f55b4aa25ec81b567addd98dfe5f2d3c1467d0e64e2fef21ba442590bf3e",
      "start": 4770
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5027,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d7d809e464faeedacc005741d23546f4c7494ceef065524c1b18b17ce3cc55b0",
      "start": 5027
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5038,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ed4f4b70f57f0e6d36ae46b0f2e228526c21ad606fb8f9656a723b4d734e4b47",
      "start": 5038
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5041,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "72ed6a46830a6fa0cfdb17b17c572f72c99ef45e791377c6b3ac46bc6a9f6d36",
      "start": 5041
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5047,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "51d360c252a0a800507b5de811a0b5db870d0bbb70ca3dc0d1a36831d56c2f87",
      "start": 5047
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5048,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "441ef6b430cbff5429a678f35023ba9b2b1871ce216bbf5bb99b275202042dad",
      "start": 5048
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5084,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "70d073d5c0cf46c561b5985ba414bfa7b4349329f6a99fab588766edba04957b",
      "start": 5084
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5099,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "64782bc785c3ee94a810dcbecf57be44a9be88032cf8d117f9c69a3638e1423f",
      "start": 5099
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5112,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "136b2365c298d3943ded9c94eacff5aac99e7e7d3f44817e662d912bc0a559bc",
      "start": 5112
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5128,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "31490cf77a85a36d4d7420ad4757ff6e8b01d08ce86a57e92bbd5a21ef81c4ed",
      "start": 5128
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5129,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0adbd1c27999e5463b10acafe6d1493fcf8ae735d1303f312955f319cbeeb84d",
      "start": 5129
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5134,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "e5cb502402fa9223aa12bdd37fa3c950dcc8228afe05e2a0525773dcb035c077",
      "start": 5134
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5164,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "52c53c64019df305d0f561f012297b9fe876324a77fb66d9b828ab471c9e41b2",
      "start": 5164
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5175,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2e53f690c48b5f6a147542bd08971c78cff6e9f556647ba4c3548c5a0a2c2794",
      "start": 5175
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5191,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "29b0ddb0eaead6c6ecf558c4118ded0011eed0ff65d1cfe76340977961aac229",
      "start": 5191
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5205,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "d50b0c356524923162ed4194456527c51fd369a04a67e8e3a434b56965da65ab",
      "start": 5205
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5269,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "34fc1cdaf64a81ecb8b8b1c60a4c19aa49dba60f4dce46575e417bca49fc4f91",
      "start": 5269
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5276,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "2aed7b1d21f0a81b6720045748afeea57197402e743f22e9174ff3b7b6430af9",
      "start": 5276
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5279,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "7a1f9438bdedca6a84f9589c570bef18281f50f71ca72db522f1b616972176ce",
      "start": 5279
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5302,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f29f2dcd884cb4df73e3797691380eebd89aa44ecd64117c7c045b1bd20007cb",
      "start": 5302
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5306,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f4108dae08536c559ac1d64f422f2eb7663d51ae2646221ebc48f18c633b4792",
      "start": 5306
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5324,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "de83aec9971c74455e20e992fbef9f92756d0ba0907427572875609a30df2d21",
      "start": 5324
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5345,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9a5bcf2b9bc984bf4f0646f049ec326b2fa941c19c28bbbff74fbbb225cd7e32",
      "start": 5345
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5422,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "9f828fbc0b211fad2b746a4cf183cb96bc8e475769354f0390d112d6b779ba68",
      "start": 5422
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5426,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "32e902dc0448529ea07dc1e5f3bfd4428fc1007cbe6a0ce0370e21429871022e",
      "start": 5426
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5434,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "4a18ef5952822f52f24e4fd6c6d0fdc13d76bc72d8d8b6756506dece7cfb2c33",
      "start": 5434
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5441,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "a1a935667f33343a58d8faeedd751f6797038d9de09caf4a91621d5caf7d83ae",
      "start": 5441
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5449,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "70de5cf8f1e3bea5b1c54db037f8b94f13e68af03d3c9781063005d04f02d488",
      "start": 5441
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5448,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "f29f2dcd884cb4df73e3797691380eebd89aa44ecd64117c7c045b1bd20007cb",
      "start": 5448
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5453,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "c14f144a4e66fc10238959e952f74f8c5c887679c56df3e104c91bc6adc10e6f",
      "start": 5453
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5454,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "ccd1facccdab4e555e79da03f745268d78c9aa9c1f3c38a223680e65a3f36a07",
      "start": 5454
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5457,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "069c4e53f10ac70860660399df6bd00eb1ab3b525334e8971872ca1d63edd8be",
      "start": 5457
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5465,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "4550328e30f43e40e5152fd8b3e8f3587db4224ba4d759a21d1d7f8e2880c521",
      "start": 5459
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5472,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "5cec6c787dcd8f60f62ce7da0e4dbe638493bd75b05596fa10b51102b5ccc66f",
      "start": 5468
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5469,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "8ebb0412f2d2f07fdb86ec2291b45faf92e216838668fae37cd69e982f89dd96",
      "start": 5469
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5532,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "86a0f852fa1bc2766dcda588e8d934c1cde9e3676d487d76538627e9e36d956d",
      "start": 5532
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5548,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "0b7ab89c5c06b19137620aff5a79c90203f48d33b6c728f67279223c689e33b0",
      "start": 5548
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 5560,
      "path": "reference/mangaka_ni_narou .html",
      "sha256": "69d3ca1a4f1fa2799183c629c03f2d0a873daf975cfc8f935db990f1a05b242a",
      "start": 5560
    }
  ],
  "language": "ja",
  "revision": "c34a21bcea5fd4f2ffa20897842a62cb3a5c05f8",
  "schema_version": 1,
  "source_fingerprint": "be72892df8abbf0ed1075840cb376b16acfa8cc33ff9107756444b4fa53ed62d"
}
```

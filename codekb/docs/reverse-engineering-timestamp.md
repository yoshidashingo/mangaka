# リバースエンジニアリングの記録

- 作成日時: 2026-12-29T11:54:20Z
- 対象コミット: e90e9cf1bc715ea6c2574b7f6a7bc7707e249aa9
- 解析範囲: 一部
- 詳しく読んだファイル: 45
- 概要だけ見たファイル: 0
- 読まなかったファイル: 0
- 除外したファイル: binary 6, blob\_size\_limit 6

## 照合用データ

```json
{
  "coverage": {
    "analyzed": [
      "./"
    ],
    "file_counts": {
      "analyzed": 45,
      "skimmed": 0,
      "unread": 0
    },
    "kind": "partial",
    "omitted_files": {
      "binary": 6,
      "blob_size_limit": 6
    },
    "skimmed": [],
    "unread": []
  },
  "created_at": "2026-12-29T11:54:20Z",
  "documents": {
    "api-documentation.md": "f0b7681f1bf86580131bd2c81061062916bbffc026cc5bf5dc17d0e3bc177434",
    "architecture.md": "e6375e037e068936d02f6add8662540598ca4b71214de141a6f6506919bb37f8",
    "business-overview.md": "b7b8455de003313e06e567e0f844c67480cef14fe5e939cad47523656e78e82f",
    "code-quality-assessment.md": "a2366e103213d807cb1097b8cc5b98f8cfa46350b85df239bd5664ea85071e40",
    "code-structure.md": "4650c64ab3a2b5818ef3cda4e2cc0655bc0a693b3ad1405817e1329797698f48",
    "component-inventory.md": "33d590727036b5111a09bf46849e00ef6ece860877be967f9a890bc633c4cd67",
    "dependencies.md": "40584df9bdc5f5bf1d9066f224f7e37779a6b1e0e363f51d3abe36d97a361d71",
    "technology-stack.md": "f26947a37ef8c43763a0730723ff1316c5c062a8009d7e98f9e99093cf47f454"
  },
  "evidence": [
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 2,
      "path": ".claude/hooks/codekb.py",
      "sha256": "0c1a0944a3652bb17562ddaa119b19e2001cb2bb667162d940300258cd251eb8",
      "start": 1
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 8,
      "path": ".claude/hooks/codekb.py",
      "sha256": "f3872abc2ef96ff95f1f207bd8cd36aec613e90a022056791e974295e80343a9",
      "start": 2
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 9,
      "path": ".claude/hooks/codekb.py",
      "sha256": "0ba7b72e93533efb7dfe8d98af67c9014c0ab82d04878df37eb17f10cc1294f2",
      "start": 7
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 20,
      "path": ".claude/hooks/codekb.py",
      "sha256": "05b5fcae3ac604efeb29b8b6d19a4463bde218d2a84c318f482df54812e078da",
      "start": 12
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
      "end": 89,
      "path": ".claude/hooks/codekb.py",
      "sha256": "5b249bac8c71128bb7992d337a17eed99fa2c7a3407857495d7cd693eff34c16",
      "start": 62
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
      "end": 218,
      "path": ".claude/hooks/codekb.py",
      "sha256": "680f07247fae120970e941027dc7866d329415213e2bfc302c7288c024183ac5",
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
      "sha256": "2abec0ab39bc4bce79e5a134435d42a87363e3c05b6409b80aa1c7151942106a",
      "start": 207
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 227,
      "path": ".claude/hooks/codekb.py",
      "sha256": "6e0824141a69865f9a62f269d73af1eba59fbdb1b9559874e85fcc07689f371b",
      "start": 221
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
      "sha256": "675a816fb6dba36adf5be5fe7a1f9ec6e22cbc1e415c4b6e899221ea71fb4b3b",
      "start": 221
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 260,
      "path": ".claude/hooks/codekb.py",
      "sha256": "c88c9efcdaacea164bc39dfdc005e9f2fabab2aad37142744bfe87c2c2c8823d",
      "start": 250
    },
    {
      "blob": "0ba68c2596192db3c1688e68ba7bfaf0971a3d0a",
      "end": 284,
      "path": ".claude/hooks/codekb.py",
      "sha256": "f7dd28a3b26b1825c11b367dbc9197dcf8e8c5788df0e5584a0a93c02a47cac9",
      "start": 263
    },
    {
      "blob": "e939be3f366601676d0afb8d502bb1068f403608",
      "end": 14,
      "path": ".claude/settings.json",
      "sha256": "abc980575a74a4aedc9e48950e047dd95f7c0adb06267f79eb1a953c881e39e4",
      "start": 3
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 4,
      "path": "README.md",
      "sha256": "d54e726185cdafc0abf4ec6b352751f769d59b374499627122f7458b0b4619a2",
      "start": 1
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
      "end": 16,
      "path": "README.md",
      "sha256": "269899c0355402f7aeed7bfe82ebdbaab689456470b7330e63bdfe2e8d94fab8",
      "start": 16
    },
    {
      "blob": "55abac8c945d61cf2ee770f25937ce6a67f51010",
      "end": 32,
      "path": "README.md",
      "sha256": "a4b32307fb1a2a311fe9531c1aa89892024eb1d918a05257a9a995cd041fa554",
      "start": 26
    },
    {
      "blob": "2602033d2c371db2dfe1bb215a3fcbe9ffec19fb",
      "end": 10,
      "path": "docs/deployment.md",
      "sha256": "840006dc3e5b08a74691a890b4fc3fbdf4cf554fc5b0351b8d8bbbcbf108fdbe",
      "start": 6
    },
    {
      "blob": "2602033d2c371db2dfe1bb215a3fcbe9ffec19fb",
      "end": 10,
      "path": "docs/deployment.md",
      "sha256": "f9024e0c85a0b8cfbd57c32557ff57ed617c232ca07b0f9be6cd27f9479efaa0",
      "start": 8
    },
    {
      "blob": "2602033d2c371db2dfe1bb215a3fcbe9ffec19fb",
      "end": 21,
      "path": "docs/deployment.md",
      "sha256": "925e5cca9da1bb03f5c8ab19b08984287d9b09645f46350c855cf6faaa08547f",
      "start": 14
    },
    {
      "blob": "2602033d2c371db2dfe1bb215a3fcbe9ffec19fb",
      "end": 26,
      "path": "docs/deployment.md",
      "sha256": "3a71db3d8d2f75da9d1b2a3f03da05f613cc405d5c3d33efe28ac0b625b38dc6",
      "start": 16
    },
    {
      "blob": "2602033d2c371db2dfe1bb215a3fcbe9ffec19fb",
      "end": 26,
      "path": "docs/deployment.md",
      "sha256": "1a03a8058c404056681fe10d5504fd90eda97fdff4f4ce629e2f2721c9e78545",
      "start": 24
    },
    {
      "blob": "2602033d2c371db2dfe1bb215a3fcbe9ffec19fb",
      "end": 35,
      "path": "docs/deployment.md",
      "sha256": "1e81cddb0883e106cfc436851864187d306b60e4c81ec250a99907b12edff03f",
      "start": 30
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 45,
      "path": "docs/knowledge/README.md",
      "sha256": "31fefadad5542311416139c51defce28d76bdbd3a0fe16a7821515f594c1e464",
      "start": 31
    },
    {
      "blob": "dfbee689f2f52c3d58c18fc52f8a2f5ca83d264d",
      "end": 45,
      "path": "docs/knowledge/README.md",
      "sha256": "0629aade98d93bc4934270d6d6e58d29049d68ea3b8158147d36d8aee73ecfd5",
      "start": 43
    },
    {
      "blob": "6e5ed6e1255caa1ed435e8e05b98269806a0e3ff",
      "end": 5,
      "path": "docs/knowledge/factory.md",
      "sha256": "9ca397ca4b6ba6bfbef4bb226d28ef372ee682b8aa9347f8656fca126b852ad7",
      "start": 3
    },
    {
      "blob": "d076d3ed69fa47a0a54fb4f456b74d14898c80ff",
      "end": 37,
      "path": "docs/knowledge/online.md",
      "sha256": "a26dfb3c861259e7b6183db7f0f522d7285a24cf4ed89f93f7fc8a241cedfbd1",
      "start": 33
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
      "end": 49,
      "path": "docs/knowledge/online.md",
      "sha256": "37840fda6ae45fab0ef8826aa3eecc126ecd36ac41b772cd847b9b82cb0a55ca",
      "start": 47
    },
    {
      "blob": "cebcd20417519356bdfa29ef6329b909ee6df51f",
      "end": 8,
      "path": "docs/knowledge/zoom-trial.md",
      "sha256": "2c5090cc0078ef683ace54f73cece361c651e7f2e9004edc11695fef3b460a7f",
      "start": 7
    },
    {
      "blob": "a02bc5baacc8d3b9db3965edb2559129a721fe6f",
      "end": 1797,
      "path": "package-lock.json",
      "sha256": "b6057f62e414192a21107e79c621a99177d6d549d120ed57018543d66a885384",
      "start": 1791
    },
    {
      "blob": "9a7c32be9dd06f595b64f1552ca71f17053c7efc",
      "end": 5,
      "path": "package.json",
      "sha256": "d469ac1301670598fcaf9663f9ec0c1f129441db8fa74a97e473e6de896b58dd",
      "start": 4
    },
    {
      "blob": "9a7c32be9dd06f595b64f1552ca71f17053c7efc",
      "end": 5,
      "path": "package.json",
      "sha256": "d3931f443ae63a4db224c7a2e5cc3d623132c5e0a7f67ec199762d709664c9f6",
      "start": 5
    },
    {
      "blob": "9a7c32be9dd06f595b64f1552ca71f17053c7efc",
      "end": 8,
      "path": "package.json",
      "sha256": "61152675c3f44b1ee5da168f589ee3cc8e05e783f40b77db2bd836073ed217c9",
      "start": 6
    },
    {
      "blob": "9a7c32be9dd06f595b64f1552ca71f17053c7efc",
      "end": 9,
      "path": "package.json",
      "sha256": "a7bfaafc3070de374b3877d9facc9dbf3420b834b57053e6d63e2779bcc3d6fb",
      "start": 6
    },
    {
      "blob": "9a7c32be9dd06f595b64f1552ca71f17053c7efc",
      "end": 13,
      "path": "package.json",
      "sha256": "16e882e8ce4776ece81618af7306e6dd7bba3cc3c530793cd43ea43efc3b6227",
      "start": 10
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 2,
      "path": "public/app.js",
      "sha256": "67ed831bb9641411409a13ca923de39caeee08d8d2f4f47a8f96136a0a2263b2",
      "start": 1
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 15,
      "path": "public/app.js",
      "sha256": "d83c120f1301daf1deb1ce40cbb52a20cd06f76e1a0c6f8a43166f1037a702d3",
      "start": 14
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 20,
      "path": "public/app.js",
      "sha256": "928eb1e2419a373d2c8c32feac4bc9af96cbba01cb0a00ac63a6e6b226874962",
      "start": 16
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 43,
      "path": "public/app.js",
      "sha256": "5df069d93147a7f81fe08178f5c55917b6496a3d04d655ed58ead2146eabce46",
      "start": 37
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 135,
      "path": "public/app.js",
      "sha256": "0fb2f273a86c64d4b3937221707b3d4284e2a05149d3f7996815c5cd518a981d",
      "start": 114
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 127,
      "path": "public/app.js",
      "sha256": "ff19c012be194d7a5dfbd08574bd2e4594f97b56e507a309af3609c6b6084bde",
      "start": 126
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 163,
      "path": "public/app.js",
      "sha256": "fd89f2b56cc9f9316da234de2fe3d1dd7a17a3133e7655eb0e0e5e556630fc49",
      "start": 137
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 150,
      "path": "public/app.js",
      "sha256": "763e457a55a5718a48a7c90c9b8bbf8a8dc2fb1ab6f53d8029236ccc6d7dfb95",
      "start": 149
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 190,
      "path": "public/app.js",
      "sha256": "22923043e94c8592723345d5fb991dfc5167933e9c73283e5ad05559f441d813",
      "start": 166
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 299,
      "path": "public/app.js",
      "sha256": "eb57fc6549156d48505d7447a183427ccb5d92da32beff604d7e0beb8e177349",
      "start": 286
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 314,
      "path": "public/app.js",
      "sha256": "da8afb44f5ee634efff64b50363a9e69927313b92b0d2e80b0ed2892c1c450bf",
      "start": 303
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 333,
      "path": "public/app.js",
      "sha256": "54783d10f6fb60c5ce8391dc8fddf3b9b377761fb2012e3598ab9448bae90ef8",
      "start": 326
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 367,
      "path": "public/app.js",
      "sha256": "a950a677acab6a3c019667d0c4998b2cea4b5f01be854e226b6e97bbf1e6b426",
      "start": 335
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 366,
      "path": "public/app.js",
      "sha256": "39c0db44d1a1f5d8c3035079c31596acd196b712e3f21853150f86db4f088ba2",
      "start": 344
    },
    {
      "blob": "7ceb2a8b26b6ffd32cb80d20971d3d8c6beecbd4",
      "end": 402,
      "path": "public/app.js",
      "sha256": "250aaa86cf2ec4430575d06dc153690704be169130c9790edd34eab255e09c9e",
      "start": 398
    },
    {
      "blob": "9b584fe7e004f7633aef09eb6dae33595b039198",
      "end": 13,
      "path": "public/index.html",
      "sha256": "e21972d30ec636b8fd1fc8ce59457d638465b8b615a62194a5f9dae457b7fd1e",
      "start": 6
    },
    {
      "blob": "9b584fe7e004f7633aef09eb6dae33595b039198",
      "end": 13,
      "path": "public/index.html",
      "sha256": "406a4a14f452e9deebdef548056c1d40c69dc4b21a9ba4b40f3672e0f3ded9b4",
      "start": 9
    },
    {
      "blob": "9b584fe7e004f7633aef09eb6dae33595b039198",
      "end": 27,
      "path": "public/index.html",
      "sha256": "7f171c8d125c941532f916d2f88e7c7d14f0b8fa6a889c0aebb4fb30372458d9",
      "start": 21
    },
    {
      "blob": "9b584fe7e004f7633aef09eb6dae33595b039198",
      "end": 28,
      "path": "public/index.html",
      "sha256": "0362de5a7239470b5663a98f1259122914c218d221203e05d02e93e04d6f30f1",
      "start": 28
    },
    {
      "blob": "9b584fe7e004f7633aef09eb6dae33595b039198",
      "end": 41,
      "path": "public/index.html",
      "sha256": "0e861a708f1d9f7c49d0c9db64aa98046b49702931cba727ad7ce5f38c1acb8e",
      "start": 41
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
      "end": 2,
      "path": "public/ink.js",
      "sha256": "a4fe172b9e3843f30e850cea5119976180abd2d05cdcd6c0a736419f2281a33f",
      "start": 2
    },
    {
      "blob": "23fee956d38f534ae3e4aed40e7a9b28ae2346dc",
      "end": 2,
      "path": "public/parts.js",
      "sha256": "bb62b36ccb898c27dfffbd34c8060301b3abffbb5312addd9dcb3cc771afa298",
      "start": 1
    },
    {
      "blob": "23fee956d38f534ae3e4aed40e7a9b28ae2346dc",
      "end": 2,
      "path": "public/parts.js",
      "sha256": "f0701f8c150f86059d0c8ac64bc16858648c9fb59896a139860c4e71cef16b4d",
      "start": 2
    },
    {
      "blob": "d8256d95d7a41ce89b0a585a1505d1e755a9b4eb",
      "end": 2,
      "path": "public/screening.js",
      "sha256": "d31b2d58e52d33cb7e8e89d6efdbbf70935920e65dd347950cfcbc42ccd2b282",
      "start": 1
    },
    {
      "blob": "d8256d95d7a41ce89b0a585a1505d1e755a9b4eb",
      "end": 2,
      "path": "public/screening.js",
      "sha256": "66865576af8621a98d9ef55dccd5a7eb73c9ff162e5bba525618b82980addcaa",
      "start": 2
    },
    {
      "blob": "d8256d95d7a41ce89b0a585a1505d1e755a9b4eb",
      "end": 175,
      "path": "public/screening.js",
      "sha256": "cd3e38cc08f8f46e20fc9b5d0b7ece5d293d4a005e574ad5e087fb92bf5c66a9",
      "start": 133
    },
    {
      "blob": "d8256d95d7a41ce89b0a585a1505d1e755a9b4eb",
      "end": 217,
      "path": "public/screening.js",
      "sha256": "918d617bbd5ef6c18f2ae6889cdc0c976affb7532b6267c170fba3e0880ae4c7",
      "start": 204
    },
    {
      "blob": "d8256d95d7a41ce89b0a585a1505d1e755a9b4eb",
      "end": 269,
      "path": "public/screening.js",
      "sha256": "e3f1e43f80e72b6c2cf6942ed41daddeb56972a96da27e0321ca17cc3a861b54",
      "start": 259
    },
    {
      "blob": "d8256d95d7a41ce89b0a585a1505d1e755a9b4eb",
      "end": 299,
      "path": "public/screening.js",
      "sha256": "422d692b3238620aa332aeee8c589a66604bd66b2bede3859d434040791a025d",
      "start": 259
    },
    {
      "blob": "3fed242e3e44569b4171ae437777ad033ccf37c8",
      "end": 2,
      "path": "public/studio.js",
      "sha256": "e3ad7a545ebf8bcb3187f03397c838545694efc00b800799c220bf3cde8bf134",
      "start": 2
    },
    {
      "blob": "3fed242e3e44569b4171ae437777ad033ccf37c8",
      "end": 3,
      "path": "public/studio.js",
      "sha256": "ed9cabd8f22d591dc4024b935e08c49fa6a54effbdcf934bab814611b7c6e204",
      "start": 2
    },
    {
      "blob": "3fed242e3e44569b4171ae437777ad033ccf37c8",
      "end": 66,
      "path": "public/studio.js",
      "sha256": "71c68659a2991d3359d4a1d7f18fcb7db279041f1211ccfadc9cc484c7af6987",
      "start": 58
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 3,
      "path": "public/style.css",
      "sha256": "8e3bd110687569f81b2b89b467c7225ca6c54fc62fed27033adb5a311f4c5989",
      "start": 1
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 6,
      "path": "public/style.css",
      "sha256": "2b9481d9242cd605f48ad924688bc13955f7fa5575be0748acb2cb5928a74875",
      "start": 1
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 2,
      "path": "public/style.css",
      "sha256": "3ff4d6559442ba5aacbdd93ab69f67deef68c224413229180eb80461738d0067",
      "start": 2
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 12,
      "path": "public/style.css",
      "sha256": "4fc665faec2df51a75f785e0ef4876a2a68b49f005c2657905fedd497df43b75",
      "start": 10
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 12,
      "path": "public/style.css",
      "sha256": "c7e0cf5b807ffd9934237f8f08d10be331a32582959ad6237fb1f6c2696c6328",
      "start": 12
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 30,
      "path": "public/style.css",
      "sha256": "2bdf3635b75bac48972c692405f4c37e767eb7e5d17b4745285d064abec39e78",
      "start": 27
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 70,
      "path": "public/style.css",
      "sha256": "79b68d1f67e6c224bc8477f5de1befd4416c52e71eb4ed7a8efe9d31da9998e6",
      "start": 70
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 90,
      "path": "public/style.css",
      "sha256": "2a39babd02400221c83ff1c3ce5aea83ebe88e64246ac74c76cff9bf69504e34",
      "start": 90
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 98,
      "path": "public/style.css",
      "sha256": "d4a66108ecf8a52ce89751d92be0dbe55482e09c2380332cfdc95cd1713e727a",
      "start": 97
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 104,
      "path": "public/style.css",
      "sha256": "5ed107dd7e46ab8b49eefdd8ecd234c29cd861648a842920653bf20b15dc7d28",
      "start": 104
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 118,
      "path": "public/style.css",
      "sha256": "4d5812b159e10b9ff79d97e4a80680111a5ba415a37dc0e45c92c6420c7b0cd1",
      "start": 118
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 121,
      "path": "public/style.css",
      "sha256": "cc3d16c0edd38855ffef32cce2909aae3ae0991e1daa420911f47911e6c1c187",
      "start": 120
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 123,
      "path": "public/style.css",
      "sha256": "8d68fd6af2820750eb1410554c102ba7995553fffdb7a7093fbc11ffac5fc00e",
      "start": 120
    },
    {
      "blob": "e754ec967341747721680535bd09f07d3c072754",
      "end": 135,
      "path": "public/style.css",
      "sha256": "d4c5a58b841f2a58c0d86d6ac4c11369d74969783ef5a4e3e6b44b6b75c276b7",
      "start": 131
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
      "end": 1409,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "6e30c8eab56e90fa069e594b04d10aee90c6864c04340cbea746de1392b44423",
      "start": 1407
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1448,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "e09f14e384f49f248786042f15aafa02377574e62eeed4c10675677d2f5eaf90",
      "start": 1444
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1453,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "e819c800f971d58d2f52df73c887a943848f15bc72c9f61954b6247090429b2f",
      "start": 1451
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1458,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "7a41366935dba7abc3e2fa166eb4b4ffc2b849989ea6980eff2f059c5d2a6f58",
      "start": 1458
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1504,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "342f5575012ebca5bf418a3c521bd7410040ac650f5c69c8ceb177e0ae3d0371",
      "start": 1502
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1585,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "672cd6a9bb7821a0f4b60e52a32558218fdd5109fef15b572348404732128614",
      "start": 1583
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1601,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "bf169461dfe3ecdff76891afc9b56d8f6ddcb42e060559d469375389933b4544",
      "start": 1599
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1734,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "2553344fd4175809dfafcb52b0e3a215e31ea43bd5c01a7492184a6c27836b1d",
      "start": 1732
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1742,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "734c746f9e8af7e246bd28f65da428da4912fdf44fefa7c5f5b99bed7a4d1b9d",
      "start": 1740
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
      "end": 1866,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a40f922a5918147223d8f3f8d4c6371833135d8b7e44eb2a5974fa528e3c779a",
      "start": 1860
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1879,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "a2c2a943bdb9b1b96a2a7160e712ad3555ec7a2d0eedcc15a5add08601000c1e",
      "start": 1869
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
      "end": 1954,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "e770e5b526b6daf61f630a7086bfcf2cf95b6237270249ef0e71b8f2058cf396",
      "start": 1950
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1954,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "bf13b1f6dcbe365f226b2d7ef5de43deef49b58fff579d917800ca08aef4c8ca",
      "start": 1951
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 1987,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "8cdc69fd83632e5b56cae9c7ecbffdd0bfeafc8458edfcb6fd8c9a0dd7f46a6b",
      "start": 1985
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2149,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "854c54cdcee5d1e28e25c8630bdb8d420a4651fd16dcdf5f10bc7a8745559eb8",
      "start": 2147
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2193,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "fd2fc65f78c574b38aff7d60a49cac3272e00386958c76c84e75cd7a4512e9a3",
      "start": 2167
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2640,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b8d07bebbb14393b8c1fdc7eb1185b7e82cb46c334eb465eb131c793d4893064",
      "start": 2638
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2646,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b60818d7b80a5aa9e81d48668ab132fe7c01f4ee4bcbade41eb1fcd46746c3f2",
      "start": 2641
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2816,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "50e4740a56eda1ec77fa111558b3571ad49344a66466ecc1cb4933c0a73d7d94",
      "start": 2796
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2805,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "9dfb98d42b9eb5c3883934cef26a8198a1a4a043cb317890ab52297afd6a2a4a",
      "start": 2802
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2844,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "77fdc50d92d0d9c83198378c211962abcaacebd39b7a593231bbe75e6b723b71",
      "start": 2827
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2850,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "812a452ad6fcbea55733ceffc63d60006cf0e9ed3c96b6e4cf8d1eab839b2461",
      "start": 2847
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 2971,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "f7892068241d2ccb2b966089d0890c999bc4dadcc101771bb40f4776b8339cf8",
      "start": 2969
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
      "end": 3181,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "05626c22ad2ed8aa86a60fe5e058b8b0a264a4e29953deeec53c3cc1aa426a13",
      "start": 3179
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3470,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "cb43d677b13c976af97b6cc37513558a8ea1684fe02549a9acbb77835c8dd2d6",
      "start": 3468
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3669,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b55e5fb128b45fc6e49facd47965221d2b6d6eb5fcf9c3b747e11f25c43b49dc",
      "start": 3648
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3688,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "440a203b225d23d8a872dd82efa2f62080e151b8186f0d7cb6cfa45ef4597bdb",
      "start": 3648
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3664,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "b217ddc690f03263e07df385d531a43fafcc7eb2173bddb9eb8736a97cda0904",
      "start": 3649
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3752,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "3a4a931b8756c4bcbabd49e09b220160c048a614f230f4177f9f674e37608a13",
      "start": 3746
    },
    {
      "blob": "de762dcb562a3234fcfb43d16e613e7b10364aef",
      "end": 3810,
      "path": "reference/mangaka_ni_narou.html",
      "sha256": "17ba43fd57b11c0134362f1f35b9bb0f992147e3a82280f098b65fa7994c23eb",
      "start": 3770
    },
    {
      "blob": "fe36be0c1858fd8d30aec5c3b195d7bbbc63ea0d",
      "end": 13,
      "path": "scripts/check-local.mjs",
      "sha256": "5d24332ca31bf67209a4a6e4b965ab0e157e1e723030c4ff3ab92ccee6165fee",
      "start": 11
    },
    {
      "blob": "fe36be0c1858fd8d30aec5c3b195d7bbbc63ea0d",
      "end": 52,
      "path": "scripts/check-local.mjs",
      "sha256": "5df324fddf637294bd004dc843361574b9b64fb53b51d8ad3062ad89eae2772a",
      "start": 40
    },
    {
      "blob": "fe36be0c1858fd8d30aec5c3b195d7bbbc63ea0d",
      "end": 64,
      "path": "scripts/check-local.mjs",
      "sha256": "7a6e96c8a634f9e3cd04109ab23a6f457c819bf5ae26e3c8517d4352c3d41553",
      "start": 50
    },
    {
      "blob": "57319a25abeaee13cf5f22d2225204313170e6b5",
      "end": 2,
      "path": "scripts/pack-art.mjs",
      "sha256": "e408c90769d12f64890abc75c3eb0f4e0fcd4e3d66926b51744c13649c0fe5e7",
      "start": 2
    },
    {
      "blob": "420f8b2b9feaccb871ea42557cad5213bbe1e31b",
      "end": 32,
      "path": "scripts/stage.mjs",
      "sha256": "dba137a534d63aba36bbad5337f895c8634e515001c3f568695a851ed62f5c3f",
      "start": 21
    },
    {
      "blob": "420f8b2b9feaccb871ea42557cad5213bbe1e31b",
      "end": 32,
      "path": "scripts/stage.mjs",
      "sha256": "c7b93edbd192b1a68d88a220cae8204b68ff4f3e88af7ec49de7506dc2220dc1",
      "start": 23
    },
    {
      "blob": "420f8b2b9feaccb871ea42557cad5213bbe1e31b",
      "end": 39,
      "path": "scripts/stage.mjs",
      "sha256": "cae263c9386c35e587da6d194e6ebfedea90d4d00e940cc1c9c5e6c8aa6c252f",
      "start": 34
    },
    {
      "blob": "420f8b2b9feaccb871ea42557cad5213bbe1e31b",
      "end": 53,
      "path": "scripts/stage.mjs",
      "sha256": "d8eb3146116c1245f4967b295f969cb66d16605236d1c87b43366678235cbd5b",
      "start": 34
    },
    {
      "blob": "420f8b2b9feaccb871ea42557cad5213bbe1e31b",
      "end": 49,
      "path": "scripts/stage.mjs",
      "sha256": "10835b79293f95608e28a0c02e5dfb884ffc0d457e71338dcb09dfe03e862e06",
      "start": 43
    },
    {
      "blob": "8e5f08c8b0497d13410ef26e774d9d05160d0c5a",
      "end": 2,
      "path": "src/panel-plan.mjs",
      "sha256": "f9aaf29631d3fc0941bdbbd04ab64f3233c1518b82c13ab16e1170023e2ae8b4",
      "start": 1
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
      "end": 10,
      "path": "src/panel-plan.mjs",
      "sha256": "58d14fe086c4b79d6d02a4847a38fc45b5d65dd7b29f97ff9a0947978811a316",
      "start": 9
    },
    {
      "blob": "8e5f08c8b0497d13410ef26e774d9d05160d0c5a",
      "end": 32,
      "path": "src/panel-plan.mjs",
      "sha256": "00a56d6ea7e2c71372eaac4c25036c7ba48d8106542c7631f39237140daf4e55",
      "start": 10
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 1,
      "path": "src/worker.js",
      "sha256": "bfbdf68f2b2cbd4bc5e4c60ca29ffa4c86ba31b563205ab2a9ac4f7669b44b59",
      "start": 1
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 160,
      "path": "src/worker.js",
      "sha256": "5a121aff034fbd6f2a21031b019cac32f27490de5a1b82d8b6623e334f25e412",
      "start": 144
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 163,
      "path": "src/worker.js",
      "sha256": "ffee1fe6518e63a82480f79bd9e9d5a88abdbf48ea89d02016dd20588b34178b",
      "start": 144
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 152,
      "path": "src/worker.js",
      "sha256": "c93f123d8f4167c7799c70f0e49ed2ad79bbf33e7551d34d194643d66ef5c8be",
      "start": 151
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 185,
      "path": "src/worker.js",
      "sha256": "ffcf98c32330da896599872e96251341c4b46aca088c375252b5d12ad4b04bff",
      "start": 178
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 197,
      "path": "src/worker.js",
      "sha256": "5ef49f47781e1cd1a881ffc6b3257181add52d1b4ee1027970114917798a4146",
      "start": 187
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 197,
      "path": "src/worker.js",
      "sha256": "9c36e0449c9efc64c53d86fc6ab740450c362dea5c5039bc1d486a6af3a2cae9",
      "start": 192
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 209,
      "path": "src/worker.js",
      "sha256": "cc245fa5ccbc9115d230eadd025f0f96e51a6c80023ba89767096e0ac951adf3",
      "start": 205
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 245,
      "path": "src/worker.js",
      "sha256": "2c6347766f28d5d6d24adb92e72289452e25f0864d601a18063676a2d2c928a7",
      "start": 217
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 229,
      "path": "src/worker.js",
      "sha256": "e584d4870aa34a0b6d78be397e42a958c02e3e048f4aa2ab3b79cf6411652b5c",
      "start": 224
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 245,
      "path": "src/worker.js",
      "sha256": "af31d44e2cb4bc24e18d6142927fd08ce92816a92fb039adbf6ad81bdfd75c90",
      "start": 243
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 253,
      "path": "src/worker.js",
      "sha256": "e2b383238a369cc447a97d25149cd69774de1abd9e6437bf2d70ab4bc48da982",
      "start": 243
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 259,
      "path": "src/worker.js",
      "sha256": "8dbd06c68fa056ef186bb3236f9321410b2c6299417d5093b3a45e21a1cc1f2f",
      "start": 254
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 411,
      "path": "src/worker.js",
      "sha256": "94e420ef90bd1262c7b8986d142dc8476772834afdc2b226a7644ceadc0624f8",
      "start": 409
    },
    {
      "blob": "4144d2fed99ed3703abd9a71de1339916c16079d",
      "end": 453,
      "path": "src/worker.js",
      "sha256": "aa01e39ae9d9b16ead5534ccf7a8c630c552b462042ce5bc5f7add7a5aa8b9e9",
      "start": 434
    },
    {
      "blob": "671ff8bc9130556a82f503127b6db5682a217987",
      "end": 5,
      "path": "test/client.test.mjs",
      "sha256": "e1df832749caf5dbb6f960f766d6bcfeeb5600b2d83f8530c2d7f70eb11650fa",
      "start": 1
    },
    {
      "blob": "8891ac837ccc07b83b0955c7b220dd3239d519ce",
      "end": 12,
      "path": "test/expiry.test.mjs",
      "sha256": "e14d39562fda4b0c03c81f4f2499683c5173f1e7d8f08c092ca6c7336a007ebe",
      "start": 10
    },
    {
      "blob": "331ed19dbc6ab91c8c84dc0000a900661e0335d4",
      "end": 5,
      "path": "test/lobby.test.mjs",
      "sha256": "435da46b5d506363ac747177bde4f643d5c5442db8394b2f2c57afde3e6632fd",
      "start": 5
    },
    {
      "blob": "331ed19dbc6ab91c8c84dc0000a900661e0335d4",
      "end": 120,
      "path": "test/lobby.test.mjs",
      "sha256": "02d355fad52e1ed819e43af5ce8f94ceb9b1772d0bb73d4abced44ec712d3a01",
      "start": 92
    },
    {
      "blob": "331ed19dbc6ab91c8c84dc0000a900661e0335d4",
      "end": 453,
      "path": "test/lobby.test.mjs",
      "sha256": "aec644c3a148a998b0372304af9376625561baef1b2be77ecbd5433c27ac3111",
      "start": 449
    },
    {
      "blob": "7d15ad277e4a7fdb37b8ed777fa4f1e7aa69291f",
      "end": 9,
      "path": "test/panel-plan.test.mjs",
      "sha256": "f7cc79f37068dee314521d19a091ef7a2737c66ccb67be8ae432b7a36deb936f",
      "start": 1
    },
    {
      "blob": "7d15ad277e4a7fdb37b8ed777fa4f1e7aa69291f",
      "end": 27,
      "path": "test/panel-plan.test.mjs",
      "sha256": "0187b7192cf7e7abe2b0f885b49b292d2e2eff6ffa68c92b92fa8e5d9a212b0e",
      "start": 5
    },
    {
      "blob": "7d15ad277e4a7fdb37b8ed777fa4f1e7aa69291f",
      "end": 49,
      "path": "test/panel-plan.test.mjs",
      "sha256": "573982772d307eae738f8104dfc9d56eefd3f73ce15d074abfcc848201adc3e5",
      "start": 30
    },
    {
      "blob": "7d15ad277e4a7fdb37b8ed777fa4f1e7aa69291f",
      "end": 61,
      "path": "test/panel-plan.test.mjs",
      "sha256": "b44ff4ab47f48e02f40620608e7633340c4192126f7d8b3827a6d8add9188902",
      "start": 51
    },
    {
      "blob": "8c99ef3291426f6ecc31d9e15afe93d83989b35c",
      "end": 37,
      "path": "test/room.test.mjs",
      "sha256": "dc2708d332f4a600d2fa4afb5c9875feac587754fb0d2698ea18e0c8eb14cc98",
      "start": 9
    },
    {
      "blob": "8c99ef3291426f6ecc31d9e15afe93d83989b35c",
      "end": 16,
      "path": "test/room.test.mjs",
      "sha256": "584920e3da65b51f1482695be39d548565185ace332933cbb06515900f40a2cf",
      "start": 10
    },
    {
      "blob": "8c99ef3291426f6ecc31d9e15afe93d83989b35c",
      "end": 37,
      "path": "test/room.test.mjs",
      "sha256": "38759e826f56d43d38e8eb4d0d46140f66d9c8ea348feb08fedf4ce5e2f4546f",
      "start": 27
    },
    {
      "blob": "8c99ef3291426f6ecc31d9e15afe93d83989b35c",
      "end": 203,
      "path": "test/room.test.mjs",
      "sha256": "ae81c3022a2c8b9bd133971410c028db5ca7e0733a7b07f66cdbf2b403cb93f4",
      "start": 192
    },
    {
      "blob": "8c99ef3291426f6ecc31d9e15afe93d83989b35c",
      "end": 257,
      "path": "test/room.test.mjs",
      "sha256": "a36664b728588c4fa7c765ad0f342d536335f0a6ebc2f8f88ea68de8487f16b0",
      "start": 234
    },
    {
      "blob": "8c99ef3291426f6ecc31d9e15afe93d83989b35c",
      "end": 357,
      "path": "test/room.test.mjs",
      "sha256": "daaab0d64018deaaa419bbd5b53706c3c1ede7b96cdb0b014693941aa989acf2",
      "start": 285
    },
    {
      "blob": "10d3ffb6ea4e4c5e8e0b7c86c6457ef3c19eb99e",
      "end": 5,
      "path": "test/studio.test.mjs",
      "sha256": "435da46b5d506363ac747177bde4f643d5c5442db8394b2f2c57afde3e6632fd",
      "start": 5
    },
    {
      "blob": "10d3ffb6ea4e4c5e8e0b7c86c6457ef3c19eb99e",
      "end": 22,
      "path": "test/studio.test.mjs",
      "sha256": "6f36a58ef87ba314a9929c18934bd4aecd671e66dc82798dbe66958176e47d2f",
      "start": 17
    },
    {
      "blob": "10d3ffb6ea4e4c5e8e0b7c86c6457ef3c19eb99e",
      "end": 63,
      "path": "test/studio.test.mjs",
      "sha256": "3b4fa596fadf1ee9f6e53b3878c14f357de4362162a49523c1520ed14ecea19f",
      "start": 54
    },
    {
      "blob": "10d3ffb6ea4e4c5e8e0b7c86c6457ef3c19eb99e",
      "end": 104,
      "path": "test/studio.test.mjs",
      "sha256": "3b7e22c38d0e6d845e7c7d7b5a34b91863b5bfd5ec3f0e6011d89e471389ea5c",
      "start": 66
    },
    {
      "blob": "10d3ffb6ea4e4c5e8e0b7c86c6457ef3c19eb99e",
      "end": 238,
      "path": "test/studio.test.mjs",
      "sha256": "b0a34a98de6fd5523a4f56c09ae621a6af2948983a96a3d0af287c027fc233d4",
      "start": 227
    },
    {
      "blob": "1fdd405d27b02fa5337ed92ac7703d451f2b5d8b",
      "end": 12,
      "path": "wrangler.jsonc",
      "sha256": "c2e3c5ff714fbb95a9f2c319b0fa4a36dfd164ada947fc59044c5f49d7d8b3bf",
      "start": 1
    },
    {
      "blob": "1fdd405d27b02fa5337ed92ac7703d451f2b5d8b",
      "end": 12,
      "path": "wrangler.jsonc",
      "sha256": "38fc7a7a1704dd58692fe668f46d9b63dd76667fc7718d9050079c03d3122129",
      "start": 7
    }
  ],
  "language": "ja",
  "revision": "e90e9cf1bc715ea6c2574b7f6a7bc7707e249aa9",
  "schema_version": 1,
  "source_fingerprint": "6641daba2c498b03c484400bcbe9dd45975bb1cf3381bb7ec360ac6ccba4b14f"
}
```

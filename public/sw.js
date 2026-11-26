// Galaxy Odyssey service worker. This file is a TEMPLATE: `npm run build` (the pwa plugin in
// vite.config.js) writes dist/sw.js from it, filling in self.__BUILD__ with
//   version  - fingerprint of this build's app shell
//   shell    - the app shell (page, built JS/CSS, manifest, icons): saved at install for fast starts
//   data     - the small JSON files in /data: saved at install (the first visit loads them before the
//              worker is ready), then always refreshed from the network first
//   files    - every model, image, audio clip and decoder with a short content hash: saved the first
//              time it is used (never all up front); a file is re-downloaded only if its hash changes
// The dev server has no sw.js, and the page unregisters any old worker there (see src/pwa/register.js).
self.__BUILD__ = {"version":"5b48896509a5-galaxy-odyssey","shell":["/","/assets/cosmic-amber.css","/assets/galaxy-odyssey.js","/icons/apple-touch-icon.png","/icons/icon-192.png","/icons/icon-512.png","/icons/icon-maskable-512.png","/manifest.webmanifest"],"data":["/data/assistant-index.json","/data/credits.json","/data/machines.json","/data/nasa-links.json","/data/photos.json","/data/sources.json"],"files":{"/assets/draco_decoder-C32yEggz.wasm":"b048235474","/assets/draco_decoder-Z1_iN-Ht.wasm":"11866a8962","/assets/draco_decoder-fzg4nYZr.js":"dc7f397e2a","/assets/draco_wasm_wrapper-DxJM36Ib.js":"6263f3a4b7","/assets/draco_wasm_wrapper-fZCQGLGb.js":"94c57ad1f8","/audio/narration/003f9912636e319f.mp3":"6793d9cebc","/audio/narration/0050caa9f4a5b6a8.mp3":"08a6f18ee2","/audio/narration/00c44a93a1722648.mp3":"b5c4e07d99","/audio/narration/04965a5c9654a87b.mp3":"1823eba67d","/audio/narration/07db709047e0f914.mp3":"cf7f788319","/audio/narration/08032eb690c173e5.mp3":"b10f8b1677","/audio/narration/0874591e8ddafa99.mp3":"193dd92e3c","/audio/narration/0956df21d0667a5c.mp3":"2db55bba0f","/audio/narration/0bc5ac0a27d2f6a5.mp3":"f6ebaca08e","/audio/narration/0d20060713b4f304.mp3":"a0e641ec17","/audio/narration/0f2a917f050ca6ad.mp3":"6656fc14a5","/audio/narration/123432fd4cc1a9b1.mp3":"4096fe1f7d","/audio/narration/13544b905a165c85.mp3":"e21574ae5e","/audio/narration/13f002521fe6c59e.mp3":"1ce58bcbf3","/audio/narration/1448165655e740fd.mp3":"d928ca412c","/audio/narration/14e2de312f6915c7.mp3":"277560d8ab","/audio/narration/15bb7ea10715bc6b.mp3":"8d5e58dcb2","/audio/narration/16935abe7e3b8d98.mp3":"66abb7fc92","/audio/narration/176384aff09d4f78.mp3":"2fba3ffdd3","/audio/narration/181c8c906e403134.mp3":"7abe2935f1","/audio/narration/18e8d7f826b1be70.mp3":"3462c9f382","/audio/narration/1f29c95b7a455298.mp3":"0bb0dd2c3f","/audio/narration/2114b1f069debd7a.mp3":"a2dd209b94","/audio/narration/216a20b756e49bda.mp3":"8025cbf4fa","/audio/narration/217b9c65cc53c8f1.mp3":"e20fd6c0fa","/audio/narration/2198503459bd76e3.mp3":"2738e3f8cc","/audio/narration/223691667ecd6694.mp3":"81af11788c","/audio/narration/23809a28b6ebafc6.mp3":"bcf3542b08","/audio/narration/242fdf24691897e2.mp3":"b0acceb79c","/audio/narration/24a8c5755251ea33.mp3":"628a02f699","/audio/narration/25b0938708b851f2.mp3":"94987c782d","/audio/narration/269aa53f57306592.mp3":"1738fa08d4","/audio/narration/2779bb5876eac864.mp3":"3c904e0b24","/audio/narration/27bf5608444c2323.mp3":"0371de6361","/audio/narration/28bd373e5cc77990.mp3":"7a6060c575","/audio/narration/2a08c1ba13145c10.mp3":"488189cea5","/audio/narration/2a720dab6eae4f44.mp3":"9247041d55","/audio/narration/2d62b8b2056b54fe.mp3":"6fcee4b342","/audio/narration/2db57ca18a650c30.mp3":"2ad92baf22","/audio/narration/2e70420e2be84c8d.mp3":"8eae8fa12b","/audio/narration/2f71ee2c73ed9e9c.mp3":"6f6ed6fb91","/audio/narration/31a6bed9c5e1fd17.mp3":"a1a3089992","/audio/narration/31cd6421ddd98d3a.mp3":"19112e1f65","/audio/narration/34d92ed3bca70d4c.mp3":"3150f60c8d","/audio/narration/35309f3d7d96f4f3.mp3":"e47950bed4","/audio/narration/369ba7d4920fc3da.mp3":"305ca14ec0","/audio/narration/37d2dcefcefee71e.mp3":"4ca3942baf","/audio/narration/37d2e841b4ef5312.mp3":"090cecd890","/audio/narration/3855ff15f835593e.mp3":"cd56e8006e","/audio/narration/3897e4c37e7020ee.mp3":"dd17f2823d","/audio/narration/38a85739016b8eca.mp3":"e297572093","/audio/narration/3ab628f91339b186.mp3":"98d8364526","/audio/narration/3cd3e0f97754fac1.mp3":"5790fc2d2e","/audio/narration/3ec66f7e4e2ba637.mp3":"3d4ffc5673","/audio/narration/4098e495f3d6cf21.mp3":"c60b8b86f2","/audio/narration/42c1727a107dd864.mp3":"56e2f0e3de","/audio/narration/446e7801f1300fe7.mp3":"6483d17faa","/audio/narration/448af6d5b91256f5.mp3":"17d58af06c","/audio/narration/4778ff8a166e6bb7.mp3":"0dd9deb49f","/audio/narration/485d301aeca928e2.mp3":"b94cf59add","/audio/narration/489e865357431e41.mp3":"880fde8f70","/audio/narration/4c3c3462c08e158f.mp3":"8ddf8242ba","/audio/narration/4e14e7d226217aec.mp3":"0192f52fdf","/audio/narration/4e4cf035022b2788.mp3":"fbd40f99a4","/audio/narration/4f68694b283ecda4.mp3":"de783c83a0","/audio/narration/5089f0fae924ddae.mp3":"e897b44bb4","/audio/narration/53b04b958a1a99cc.mp3":"9394308e06","/audio/narration/54b242d012a85759.mp3":"b27abe7846","/audio/narration/5517a5d42a367f74.mp3":"04cbabfa92","/audio/narration/56147acd8f429a16.mp3":"9ffaafc498","/audio/narration/563b3efd4ceeb1ca.mp3":"4267550f9d","/audio/narration/566976032e845633.mp3":"3c3445c5ec","/audio/narration/571925ed811b1665.mp3":"5f35ce0481","/audio/narration/58f4580a70ddbf0b.mp3":"f376c82dae","/audio/narration/5b3d1c7230ce907f.mp3":"1f7ef40f70","/audio/narration/5bc662907d011219.mp3":"8d6ad8b95f","/audio/narration/5f4f61ffe0aa73a1.mp3":"629a419291","/audio/narration/5f9a658bcb1917e7.mp3":"a0a098af25","/audio/narration/5fdd9db94ad4c334.mp3":"e855912195","/audio/narration/61e935d051d572d4.mp3":"23cc4e58a6","/audio/narration/655b27284c19e6d5.mp3":"32fffd58dd","/audio/narration/6663c34cf464b73d.mp3":"16e9ee86c3","/audio/narration/67094a4be2c7fc0e.mp3":"3694303d5a","/audio/narration/6728acc7ce9f0339.mp3":"5304cdeb8a","/audio/narration/672aef50ae8487f2.mp3":"d2a778bd11","/audio/narration/675ca77beb4ceb78.mp3":"3d467b0456","/audio/narration/683c10f33630bc93.mp3":"087ddea85d","/audio/narration/6ac8c21f9fd71bcf.mp3":"dc13570382","/audio/narration/6c290e6810d04c26.mp3":"9917e407ba","/audio/narration/6db5d154174ae9da.mp3":"f91e8806e5","/audio/narration/6ddcb6606644451c.mp3":"e3a895fd85","/audio/narration/6f3f778083934c25.mp3":"266d8de79e","/audio/narration/7044daff14a47754.mp3":"700e3ec9c2","/audio/narration/70b49f3d3ec842b7.mp3":"6a92559c31","/audio/narration/721e4a3be7cd432d.mp3":"788915d7d2","/audio/narration/721f10b7e1d686c7.mp3":"54c580dba1","/audio/narration/7269f824ac373b2e.mp3":"1c7b3cab97","/audio/narration/74b088f93a23c5e1.mp3":"ae44ed92f2","/audio/narration/76d90bfc3694ab5e.mp3":"5698a7ef9c","/audio/narration/76ec737cb0dc6042.mp3":"bbf197d15b","/audio/narration/7703aecb3a5ab189.mp3":"7bfaa0fae6","/audio/narration/77cd42474e3098ee.mp3":"bff194d5ec","/audio/narration/77f3e571b96eda3c.mp3":"23e4b82173","/audio/narration/78298e4346c619d4.mp3":"7e7d950487","/audio/narration/7890c470ac8adfbd.mp3":"7bd4ffddaa","/audio/narration/79acfb5836cf8f65.mp3":"09410d32b8","/audio/narration/7a6a685bb8ef6968.mp3":"b166400549","/audio/narration/7b3f4f96a16a5553.mp3":"279b07b105","/audio/narration/7cab945919059652.mp3":"52d5492dc6","/audio/narration/7d0c6655b04432c5.mp3":"362c6b142b","/audio/narration/7d7ea791251d96d6.mp3":"73b919e1fd","/audio/narration/7eebf2f2def2944d.mp3":"cf3267f794","/audio/narration/7f95a9b3b902d30e.mp3":"263b5b9922","/audio/narration/7fc41f3edf12a7fe.mp3":"766ed0ccb2","/audio/narration/7fedb0eec979cd02.mp3":"35c24f729e","/audio/narration/7ff5825b4ddb3d12.mp3":"f2dac6bb5d","/audio/narration/80226561770ab158.mp3":"9dfa9ed5f4","/audio/narration/80fa82a8ea452b88.mp3":"beed0f2012","/audio/narration/81c717c78be266d3.mp3":"7ab2e11d6c","/audio/narration/833ba9ab0d7565c8.mp3":"a5ad7289fe","/audio/narration/83a6e7c52addb4dd.mp3":"40e3c7eaac","/audio/narration/83b3306a94a34705.mp3":"8dd09435cb","/audio/narration/83d0144982fb2898.mp3":"ca2406fe9a","/audio/narration/84258f884edbd3cc.mp3":"f7206c4b0d","/audio/narration/842c9318993b833d.mp3":"43a93fc67e","/audio/narration/85eaeeef6b25872c.mp3":"34d58b6a64","/audio/narration/869c80d7fb9a1500.mp3":"598f8a43e1","/audio/narration/880adf27fb09ebf0.mp3":"5f699385ca","/audio/narration/88ac8ab0809e7d37.mp3":"1b2a1b6cdf","/audio/narration/89e29c6af149dee0.mp3":"a4beba3f28","/audio/narration/8a3af6dabb1f61f6.mp3":"c05c73e44d","/audio/narration/8a40378c38c1902d.mp3":"1be2477409","/audio/narration/8afbd7c0f8e61df3.mp3":"633a6ec122","/audio/narration/8c19fa9c1582ad38.mp3":"398c4bc07d","/audio/narration/8cb8d8d51e39f3f3.mp3":"803697825f","/audio/narration/8dee1da024e423da.mp3":"6bfcf482e4","/audio/narration/90fece03cbe34520.mp3":"3caef5b954","/audio/narration/916dccb93f64c473.mp3":"b4999c5657","/audio/narration/91f5acc6defbb3f3.mp3":"de622f5dd4","/audio/narration/9310064216bd6fd6.mp3":"e2af137dd7","/audio/narration/94536bd958491a96.mp3":"1ffbbbe2f0","/audio/narration/9490a5eec2902e29.mp3":"bd079c9944","/audio/narration/95229ad2c15755e2.mp3":"4c69efbbc0","/audio/narration/963507fcb5f0917d.mp3":"02908d120f","/audio/narration/9989baf11bb4abe0.mp3":"6231b384e0","/audio/narration/9c253599cba94fbf.mp3":"a1046ff0b3","/audio/narration/9cdb9303ea651f41.mp3":"201a8934db","/audio/narration/9e430a84f7ca329d.mp3":"324090108d","/audio/narration/9e48660b022019d5.mp3":"ff63782b5e","/audio/narration/9ecad83d9d4fc8b0.mp3":"30665cfd66","/audio/narration/9f5da168952cbabc.mp3":"9ac37ac947","/audio/narration/NOTICE.txt":"c8df91b26b","/audio/narration/a07acd8fffb9b7ab.mp3":"3235227035","/audio/narration/a15d8d38d0fb3904.mp3":"2f67dbe3c9","/audio/narration/a31f9da4136b29e7.mp3":"87f3012173","/audio/narration/a3c084826db7b6a9.mp3":"247a94693f","/audio/narration/a487d1b9decc21c6.mp3":"2bf2d7a3da","/audio/narration/a570e982ffd8af50.mp3":"673361bd0e","/audio/narration/a6fcf16932f6e4d0.mp3":"499ac412ef","/audio/narration/a6ffa2f95a22b550.mp3":"fa0dd7fed7","/audio/narration/a8a69b997d3728b8.mp3":"6a82aaf27e","/audio/narration/a8b37f09bee6499b.mp3":"6fcf0db65e","/audio/narration/a8efe5d775ec8c82.mp3":"537ac0198d","/audio/narration/a940d7defc8a69f5.mp3":"e221043af5","/audio/narration/a97361b56beff569.mp3":"822119f1d8","/audio/narration/aa18707477ec2488.mp3":"f6a84849c0","/audio/narration/aac70cf52c55358a.mp3":"53a22258f4","/audio/narration/ab94c3cc5c7cf334.mp3":"b58781c943","/audio/narration/ae9ded806c7d09f6.mp3":"521cdfeb54","/audio/narration/aef5294e8c919321.mp3":"b58c9afca5","/audio/narration/afb95c991732d284.mp3":"c0ddafc984","/audio/narration/b064c6ea63dbc9cf.mp3":"c8c7fea942","/audio/narration/b2f6567a484dfa5d.mp3":"4ce3eb0b2a","/audio/narration/b3a55d7b789c47e0.mp3":"54a0d95c28","/audio/narration/b47126efb2c4a125.mp3":"1b6f1aaa5c","/audio/narration/b5df6a8ce0fb5fd3.mp3":"efc7c54858","/audio/narration/b612ec549394d529.mp3":"3050e32fdb","/audio/narration/b68831fe9caaa0b2.mp3":"3093eb10d3","/audio/narration/b6e6474e081b6150.mp3":"4f64d5c29a","/audio/narration/b754dec26cd67e67.mp3":"c1d7604ced","/audio/narration/b7806e50e6b071ab.mp3":"56eb3f8f7a","/audio/narration/b7b2544d4599aa55.mp3":"21f121cbef","/audio/narration/b7c10d15b1051e5f.mp3":"1be9274762","/audio/narration/b7d37867b2c4f7fa.mp3":"76222c1b39","/audio/narration/b7f7475903b16428.mp3":"064d763952","/audio/narration/b9fca245a1176dec.mp3":"afdc286102","/audio/narration/bb20d491a0e1a0eb.mp3":"75e1bda55e","/audio/narration/bb9042bbaf0ec9c5.mp3":"2b8ab8c168","/audio/narration/bd73bebc210e9304.mp3":"afb75a6c8d","/audio/narration/be68e43bcb873ba7.mp3":"a986fcfd61","/audio/narration/c00b2c32844c3035.mp3":"4a079e2cb7","/audio/narration/c20b8dd27dab43ae.mp3":"1b1cbb013a","/audio/narration/c21cc3968e040c46.mp3":"1ac2d2c2cc","/audio/narration/c4648406b5f92737.mp3":"053a99703d","/audio/narration/c49dfc2cb285a128.mp3":"1427049249","/audio/narration/c67ea143b2af0b60.mp3":"0cc3191974","/audio/narration/c7ef6aee0a0db547.mp3":"b0640c56f4","/audio/narration/ca2241a8fd2171df.mp3":"ccd17968e9","/audio/narration/cb56fac2cd1aaea6.mp3":"1688212dbf","/audio/narration/cb603e90fb3c6c64.mp3":"1e02dbdbb4","/audio/narration/d0d7b0314c6c4dd5.mp3":"5f1e4f9190","/audio/narration/d12462c407b0955d.mp3":"9e6f1b8fc0","/audio/narration/d153609503bc354c.mp3":"bf1b7a4bdc","/audio/narration/d2f86405f7114767.mp3":"6313ade3bd","/audio/narration/d3ca96097e116ffe.mp3":"cdbbebf048","/audio/narration/d4d2e8fad758e1eb.mp3":"229d7220e3","/audio/narration/d4f3bba258bb7732.mp3":"156d728624","/audio/narration/d5cf3786a2f29ddb.mp3":"43e8d02509","/audio/narration/d81f7ed57e448cff.mp3":"4f20b556eb","/audio/narration/dd7395bc07b1d095.mp3":"fa6ddb6bf8","/audio/narration/df7d4bd2d9a8521b.mp3":"516611fd44","/audio/narration/e010cd48ef827529.mp3":"8c8c469629","/audio/narration/e1c344daf443f5bc.mp3":"426c8b32d8","/audio/narration/e266449e9f3919e1.mp3":"16be2c7b63","/audio/narration/e2b0dd47dab8a63d.mp3":"c9760b31ec","/audio/narration/e30b0144cf0d20a8.mp3":"4ed4a50546","/audio/narration/e3ac2b82655d34e5.mp3":"d408d433b3","/audio/narration/e4e0a549419bcf19.mp3":"0cad4a20c8","/audio/narration/e611bda84191b5dd.mp3":"30f65ac38b","/audio/narration/e6417320fcd58750.mp3":"e99691a8ea","/audio/narration/e7ab3e519aef6e39.mp3":"b296557373","/audio/narration/e83849fd6dcf34c6.mp3":"32bf7bfde4","/audio/narration/e9330fd878e1dcc7.mp3":"9261127325","/audio/narration/eaab1640fa072c0d.mp3":"13802172d9","/audio/narration/eac190130b0b3f68.mp3":"498bec7eb9","/audio/narration/eb27b64d84966e2a.mp3":"1deda49636","/audio/narration/ed23278d1f1f027e.mp3":"ad271ccbc7","/audio/narration/f125a3923c7f1cc8.mp3":"0c983ec76f","/audio/narration/f1fe5f8bf40bbb27.mp3":"512591b7af","/audio/narration/f5512f6f8686eead.mp3":"9929392464","/audio/narration/f5792b41f48020a0.mp3":"cba56a6f79","/audio/narration/f61f1c8cdf6aea22.mp3":"78c2389642","/audio/narration/f74980715b5bb352.mp3":"fb2090bfab","/audio/narration/f878b1cb9362c32a.mp3":"9bf2eacce7","/audio/narration/fb5ac7da0db36d64.mp3":"2cfdc0dc16","/audio/narration/fb800037b3e74158.mp3":"6b52c863ee","/audio/narration/fde62c993fd64311.mp3":"bc3f638502","/audio/narration/fed2d33cc4a26237.mp3":"4a517dcb2f","/audio/narration/ff6de753d6bc4c52.mp3":"8149d41872","/audio/narration/manifest.json":"6831c25201","/draco/README.md":"b3de22557c","/draco/draco_decoder.js":"dc7f397e2a","/draco/draco_decoder.wasm":"b048235474","/draco/draco_wasm_wrapper.js":"6263f3a4b7","/draco/gltf/draco_decoder.js":"eb0c7af7e0","/draco/gltf/draco_decoder.wasm":"11866a8962","/draco/gltf/draco_wasm_wrapper.js":"94c57ad1f8","/images/apollo11-lm/01.webp":"c4d8b890c8","/images/apollo11-lm/02.webp":"5557c123ba","/images/apollo11-lm/03.webp":"a4c8bef6f2","/images/apollo11-lm/04.webp":"f443dea015","/images/apollo11-lm/05.webp":"30323e7d82","/images/apollo11-lm/06.webp":"1cd1f3c959","/images/apollo12-lm/01.webp":"1e734bbdc0","/images/apollo12-lm/02.webp":"bcc88960d2","/images/apollo12-lm/03.webp":"37c80bc9d0","/images/apollo12-lm/04.webp":"916aa45284","/images/apollo12-lm/05.webp":"0aeceed549","/images/apollo12-lm/06.webp":"d86bb246d3","/images/apollo15-lm/01.webp":"4646c8b06b","/images/apollo15-lm/02.webp":"e4fa6278fe","/images/apollo15-lm/03.webp":"95a3a3e58c","/images/apollo15-lm/04.webp":"505d22da39","/images/apollo15-lm/05.webp":"832ea698da","/images/kepler/01.webp":"c63975111e","/images/kepler/02.webp":"a7dea503d6","/images/kepler/03.webp":"53d5f6c187","/images/kepler/04.webp":"4c79bdb34f","/images/kepler/05.webp":"8594d69d93","/images/kepler/06.webp":"4b0593ac72","/images/kepler/07.webp":"505579abcc","/images/kepler/08.webp":"b1de987913","/images/kepler/09.webp":"e8aa2154c4","/images/kepler/10.webp":"45170ab010","/images/mars-pathfinder/01.webp":"156386dd89","/images/mars-pathfinder/02.webp":"82f4b13a5c","/images/mars-pathfinder/03.webp":"f18b13ec87","/images/mars-pathfinder/04.webp":"834eba85e4","/images/mars-pathfinder/05.webp":"6908b40f98","/images/mars-pathfinder/06.webp":"553ac4d844","/images/near-shoemaker/01.webp":"75544f9a3f","/images/near-shoemaker/02.webp":"fd429375a6","/images/near-shoemaker/03.webp":"bbb0482a91","/images/near-shoemaker/04.webp":"f53670e520","/images/near-shoemaker/05.webp":"b4726648e0","/images/near-shoemaker/06.webp":"cf56d7b3a7","/images/near-shoemaker/07.webp":"f2a033c241","/images/near-shoemaker/08.webp":"153ec87031","/images/near-shoemaker/09.webp":"ca0f20f43d","/images/near-shoemaker/10.webp":"03b944b1d4","/images/near-shoemaker/11.webp":"96a4efbaba","/images/near-shoemaker/12.webp":"fbc67efa39","/images/near-shoemaker/13.webp":"e20e7902a6","/images/surveyor3/01.webp":"c53c6b75f9","/images/surveyor3/02.webp":"4e1e0238d0","/images/surveyor3/03.webp":"57862b470a","/images/surveyor3/04.webp":"b6c47b6f53","/images/surveyor3/05.webp":"996b13a256","/images/surveyor3/06.webp":"d0dbc26eeb","/images/ui/deepspace-chip.webp":"84d4be329e","/images/ui/mars-chip.webp":"ff9f89abda","/images/ui/moon-chip.webp":"c586dd4b57","/images/viking1/01.webp":"13e7118162","/images/viking1/02.webp":"e0ef475227","/images/viking1/03.webp":"848997a288","/images/viking1/04.webp":"26dd5e5e8d","/images/viking1/05.webp":"eee1537bbd","/images/viking1/06.webp":"ceef8a89f1","/models/earth/Earth.fbx":"648f341175","/models/earth/earth_2k.jpg":"6172e350cf","/models/earth/earth_4k.jpg":"ca9d886ae1","/models/earth/earth_optimized.glb":"1323dac20e","/models/lem/apollo_lm.glb":"cd021eb235","/models/lem/apollo_lm_far.glb":"4a4138f010","/models/mars/mars.glb":"eecbe7a38d","/models/mars/mars_2k.jpg":"fd3ad0a077","/models/mars/mars_4k.jpg":"094365a3ba","/models/moon/cinematic-moon.fbx":"d30d1c1da7","/models/moon/moon_2k.jpg":"9a6edcb0c9","/models/moon/moon_4k.jpg":"f943c5c47d","/models/moon/moon_optimized.glb":"957c0ecc7b","/models/sun/UnstableStar.fbx":"06b5bc0ba2","/models/sun/suncyl1.jpg":"fa38157908"}};

const B = self.__BUILD__;
const SHELL = `ct-shell-${B.version}`;   // replaced as a whole on every deploy
const RUNTIME = 'ct-runtime';            // models, images, audio: kept across deploys, pruned by hash
const DATA = 'ct-data';                  // JSON data: newest from the network, saved copy when offline
const OFFLINE_HTML = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Galaxy Odyssey</title><body style="margin:0;display:grid;place-items:center;min-height:100vh;background:#01020a;color:#eaf6ff;font:16px system-ui,sans-serif;text-align:center">
<div><div style="font-size:48px">🪐</div><p>You're offline, and Galaxy Odyssey isn't saved on this device yet.<br>Connect to the internet and try again.</p></div>`;

self.addEventListener('install', (e) => e.waitUntil(Promise.all([
  caches.open(SHELL).then((c) => c.addAll(B.shell.map((u) => new Request(u, { cache: 'reload' })))),
  caches.open(DATA).then((c) => Promise.all(B.data.map((u) => fetch(new Request(u, { cache: 'reload' })).then((r) => r.ok && c.put(u, r)).catch(() => {})))),
]).then(() => self.skipWaiting())));   // a new deploy takes over straight away (no stuck old version)

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const keys = await caches.keys();
  // old app shells, and the narration-only cache from before the PWA
  await Promise.all(keys.filter((k) => (k.startsWith('ct-shell-') && k !== SHELL) || k.startsWith('cosmic-tales-narration-')).map((k) => caches.delete(k)));
  // drop saved files that changed (or were removed) in this deploy; unchanged ones stay
  const rt = await caches.open(RUNTIME);
  for (const req of await rt.keys()) {
    const u = new URL(req.url);
    if (B.files[u.pathname] !== u.searchParams.get('v')) await rt.delete(req);
  }
  await self.clients.claim();
})()));

/** Tell open pages that something could not be shown because we are offline and it isn't saved. */
let lastNotice = 0;
async function offlineMiss(path) {
  if (Date.now() - lastNotice < 4000) return;
  lastNotice = Date.now();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ type: 'offline-miss', path });
}
const fail = (path) => { offlineMiss(path); return Response.error(); };

/** Answer a Range request (audio seeking) from a full saved response. */
async function ranged(req, full) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m || full.status !== 200) return full;
  const buf = await full.arrayBuffer(), size = buf.byteLength;
  let start = m[1] === '' ? Math.max(0, size - Number(m[2])) : Number(m[1]);
  let end = m[1] !== '' && m[2] !== '' ? Number(m[2]) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  end = Math.min(end, size - 1);
  const h = new Headers(full.headers);
  h.set('Content-Range', `bytes ${start}-${end}/${size}`); h.set('Content-Length', String(end - start + 1)); h.set('Accept-Ranges', 'bytes');
  return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: h });
}
const headOnly = (res) => new Response(null, { status: res.status, statusText: res.statusText, headers: res.headers });

/** Models, images, audio, decoders: saved copy first; otherwise download the whole file once and save it. */
async function runtimeFile(req, path) {
  const key = `${path}?v=${B.files[path]}`;
  const cache = await caches.open(RUNTIME);
  let res = await cache.match(key);
  if (!res) {
    try { res = await fetch(new Request(path, { credentials: 'same-origin' })); }   // whole file, even for a Range request
    catch { return fail(path); }
    if (res.status === 200) await cache.put(key, res.clone());
    else return res;
  }
  if (req.method === 'HEAD') return headOnly(res);
  return req.headers.has('range') ? ranged(req, res) : res;
}

/** Pages: always the newest from the network; the saved app shell only when offline. */
async function savedPage() {
  const res = await caches.match('/', { cacheName: SHELL });
  if (!res) return null;
  // a host may have answered "/" through a redirect; pages can't be served from a redirected response
  return res.redirected ? new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers }) : res;
}
async function page(req) {
  try {
    const res = await fetch(req);
    if (res.ok || res.type === 'opaqueredirect') return res;
    return (await savedPage()) || res;
  } catch {
    return (await savedPage()) || new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

/** Everything else on this site (JSON data, manifest...): newest from the network, saved copy offline. */
async function networkFirst(req, path) {
  const cache = await caches.open(DATA);
  try {
    const res = await fetch(req);
    if (res.status === 200 && req.method === 'GET') await cache.put(path, res.clone());
    return res;
  } catch {
    const saved = (await caches.match(path, { cacheName: SHELL })) || (await cache.match(path));
    if (saved) return req.method === 'HEAD' ? headOnly(saved) : saved;
    return fail(path);
  }
}

// The page lists files it loaded before this worker was in charge; save the ones we keep.
self.addEventListener('message', (e) => {
  if (e.data?.type !== 'save-used') return;
  e.waitUntil((async () => {
    const cache = await caches.open(RUNTIME);
    for (const u of e.data.urls || []) {
      const path = new URL(u).pathname, v = B.files[path];
      if (!v || await cache.match(`${path}?v=${v}`)) continue;
      try { const res = await fetch(path); if (res.status === 200) await cache.put(`${path}?v=${v}`, res); } catch {}
    }
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (url.origin !== self.location.origin || (req.method !== 'GET' && req.method !== 'HEAD')) return;
  const path = url.pathname;
  // Running on the Vite dev server (it serves /@vite/ and /src/): step aside for good.
  if (path.startsWith('/@vite/') || path.startsWith('/src/') || path.startsWith('/node_modules/')) { self.registration.unregister(); return; }
  if (req.mode === 'navigate') return e.respondWith(page(req));
  if (B.files[path]) return e.respondWith(runtimeFile(req, path));
  if (path.startsWith('/assets/')) {   // built JS/CSS: names change whenever their content does
    return e.respondWith(caches.match(path, { cacheName: SHELL }).then((hit) => hit || fetch(req).catch(() => fail(path))));
  }
  e.respondWith(networkFirst(req, path));
});

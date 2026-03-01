export interface Flashcard {
    id: number;
    english: string;
    japanese: string;
    explanation: string;
}

export const flashcards: Flashcard[] = [
    {
        "id": 1,
        "english": "A sense of humour can be a real bastard.",
        "japanese": "ユーモアのセンスってやつは、時として本当に厄介な代物だな。",
        "explanation": "「bastard」は人に対して「ろくでなし」と使うだけでなく、物事に対して「厄介なもの、腹立たしいもの」という意味でもよく使われます。"
    },
    {
        "id": 2,
        "english": "‘That wasn’t too clever.’ Thank you for that, River thought. Thanks for pointing that out.",
        "japanese": "「あれはあまり賢いやり方じゃなかったな」とラムは言った。（そりゃどうも）とリヴァーは心の中で毒づいた。（ご指摘感謝するよ）",
        "explanation": "「not too clever」は「バカなことをした」というイギリス流の控えめな（アンダーステートメント）表現です。"
    },
    {
        "id": 3,
        "english": "‘Nice Marigolds,’ Lamb replied.",
        "japanese": "「素敵なマリーゴールド（ゴム手袋）だな」とラムは答えた。",
        "explanation": "「Marigold」はイギリスで有名なゴム手袋のブランド。掃除をさせられている部下への皮肉です。"
    },
    {
        "id": 4,
        "english": "‘Define interesting.’ ‘Let’s pretend for the moment I’m your boss.’",
        "japanese": "「『面白い』の定義を教えてくれ」「とりあえず、俺がお前のボスだという体（てい）で話を進めようか」",
        "explanation": "生意気な部下を「俺は上司だぞ」という遠回しな言い方で制圧する、イギリス的な嫌味です。"
    },
    {
        "id": 5,
        "english": "‘Run like hell,’ his father had said simply. Words to live by.",
        "japanese": "「死に物狂いで走れ」と父親はシンプルに言った。人生の教訓だ。",
        "explanation": "「like hell」は「猛烈に」。「Words to live by」は「座右の銘、人生の指針」を指す非常によく使われるフレーズです。"
    },
    {
        "id": 6,
        "english": "Target, River reminded himself. Not boy. Target.",
        "japanese": "「ターゲットだ」とリヴァーは自分に言い聞かせた。「少年じゃない。ターゲットだ」。",
        "explanation": "情を捨てて任務を遂行しようとするスパイの心理描写です。感情的な「boy」を事務的な「target」に置き換えています。"
    },
    {
        "id": 7,
        "english": "‘Will somebody turn that bloody thing off?’",
        "japanese": "「誰かあの忌々しい音を止めてくれないか？」",
        "explanation": "「bloody」はイギリス英語で非常に多用される強調語（不快感や苛立ちを表す）です。"
    },
    {
        "id": 8,
        "english": "River again shook the rucksack like a rat, then let it drop.",
        "japanese": "リヴァーは再びリュックサックをネズミでも仕留めるかのように激しく振り、そして床に落とした。",
        "explanation": "「shake like a rat」は、テリアがネズミを仕留めるときに首を激しく振る様子から。苛立ちや荒っぽさを表現します。"
    },
    {
        "id": 9,
        "english": "‘You idiot, you called the wrong colours!’",
        "japanese": "「このマヌケめ、色の指示を間違えたな！」",
        "explanation": "色のコード（秘匿名称）を間違えて指示したことへの激しい叱責です。スパイ活動の緊迫感が伝わります。"
    },
    {
        "id": 10,
        "english": "‘Fuck you, Spider.’ River yanked his earpiece out.",
        "japanese": "「くたばれ、スパイダー」。リヴァーはイヤホンを引き抜いた。",
        "explanation": "「Spider」は同僚の愛称。「yank out」はぐいっと力強く引き抜く様子を表します。"
    },
    {
        "id": 11,
        "english": "Irritation was its main emotion, but it carried other whispers: fear, suppressed panic.",
        "japanese": "主だった感情は苛立ちだったが、その裏には別の囁きがあった。恐怖、そして抑え込まれたパニックだ。",
        "explanation": "「whispers」を比喩的に使い、人混みの中に潜む微かな、しかし確実な感情の動きを表現しています。"
    },
    {
        "id": 12,
        "english": "Most of us hold that some things only happen to other people. Many of us hold that one such thing is death.",
        "japanese": "我々の多くは、不運は他人の身にのみ起こると信じている。その一つが「死」であると信じている者も多い。",
        "explanation": "「hold that...」は「〜という確信・持論を持っている」という格調高い表現です。"
    },
    {
        "id": 13,
        "english": "‘Can’t you hear the bloody tannoy?’",
        "japanese": "「あの忌々しいアナウンスが聞こえないのか？」",
        "explanation": "「tannoy」はイギリスで使われる「構内放送（PAシステム）」の一般的な呼び名です。"
    },
    {
        "id": 14,
        "english": "‘I’m with intelligence. Are the platforms clear?’",
        "japanese": "「治安当局（情報機関）のものだ。ホームには誰もいないか？」",
        "explanation": "「intelligence」は「情報機関（スパイ）」を指します。自分の身元を名乗るときの定番フレーズです。"
    },
    {
        "id": 15,
        "english": "The surrounding noises grew rounder; echoes of departing travellers swam across the ceilings.",
        "japanese": "周囲の物音は丸みを帯び、去りゆく旅人たちの残響が天井を泳いでいった。",
        "explanation": "音が反響してぼやけていく様子を「rounder」や「swam」という詩的な表現で描写しています。"
    },
    {
        "id": 16,
        "english": "The Dogs. River had little time to put this right. ‘Now.’",
        "japanese": "「ザ・ドッグズ（追跡班）」だ。事態を収拾する時間はほとんど残されていない。「今すぐだ」。",
        "explanation": "「The Dogs」は本作のスパイ用語で、MI5の内部保安・追跡部隊を指します。「put this right」は「立て直す」の意。"
    },
    {
        "id": 17,
        "english": "Way overhead a helicopter buzzes, reporting on roadworks for a radio station.",
        "japanese": "遥か上空ではヘリコプターが唸りを上げ、ラジオ局のために道路工事の状況を報告していた。",
        "explanation": "「buzz」はヘリの騒音を表現。都会の日常風景とスパイ活動の対比を描いています。"
    },
    {
        "id": 18,
        "english": "Lamb’s been banished. Where’ve they sent him? Somewhere awful? Bad as it gets.",
        "japanese": "ラムが追放された。どこに送られたんだ？ひどい場所か？最悪の場所だよ。",
        "explanation": "「banish（追放する）」。「Bad as it gets」は「考えうる中で最悪」という意味の慣用句です。"
    },
    {
        "id": 19,
        "english": "A place of yellows and greys, where once all was black and white.",
        "japanese": "かつては全てが白黒はっきりしていたが、今は黄ばんで灰色に濁った場所だ。",
        "explanation": "輝かしいスパイの世界から、落ちこぼれたちの吹き溜まり（スラウ・ハウス）へと落ちた変化を色で表現。"
    },
    {
        "id": 20,
        "english": "River, trying to hide the fact that his heart had just punched him in the ribs...",
        "japanese": "リヴァーは、心臓の鼓動が肋骨を突き破らんばかりに高鳴っているのを悟られまいとした……。",
        "explanation": "「heart punched him in the ribs」は、極度の緊張や驚きで心臓が激しく動く様子を表す比喩です。"
    },
    {
        "id": 21,
        "english": "‘Don’t get caught,’ Lamb had said. Of course I won't get bloody caught, he’d thought.",
        "japanese": "「捕まるなよ」とラムは言った。（当たり前だ、捕まってたまるか）と彼は思った。",
        "explanation": "「Don't get caught」はスパイへの最もシンプルで重要な命令。「bloody」で自信満々の反発を表現。"
    },
    {
        "id": 22,
        "english": "Residents’ parking. So what?",
        "japanese": "「住民専用駐車場。だから何だ？」",
        "explanation": "「So what?（だからどうした？）」は相手の言葉を鼻で笑うような、挑戦的なニュアンスを含むフレーズです。"
    },
    {
        "id": 23,
        "english": "Watching the jigsaw reassemble itself.",
        "japanese": "バラバラだったジグソーパズルの断片が、再び組み合わさっていくのを。 ",
        "explanation": "「reassemble」は再編、再構築。事態の真相が徐々に見えてくる様子をパズルに例えています。"
    },
    {
        "id": 24,
        "english": "‘I’ll leave you to clear that, right?’",
        "japanese": "「じゃ、後片付けは任せたぞ、いいな？」",
        "explanation": "「leave something to someone」で「〜に任せる」。「clear (up)」は散らかしたものの片付けを指します。"
    },
    {
        "id": 25,
        "english": "What am I looking for precisely?",
        "japanese": "正確には、何を探せばいいんです？",
        "explanation": "「precisely」は「正確に、きっかり」。漠然とした命令に対して詳細を問いただす表現。"
    },
    {
        "id": 26,
        "english": "Weighed down by the faint but unmistakable sensation of being Jackson Lamb’s punchbag.",
        "japanese": "ジャクソン・ラムの「サンドバック」にされているという、微かだが紛れもない感覚に打ちのめされていた。",
        "explanation": "「punchbag」は文字通りサンドバック。いつも八つ当たりの対象にされている不遇を嘆いています。"
    },
    {
        "id": 27,
        "english": "Ho really didn’t like River Cartwright.",
        "japanese": "ホーは本当にリヴァー・カートライトのことが嫌いだった。",
        "explanation": "シンプルな「didn't like」に「really」をつけることで、職場での根深い嫌悪感を表現。"
    },
    {
        "id": 28,
        "english": "Though the cola cans and pizza boxes surrounding his desk suggested he was building a fort.",
        "japanese": "デスクの周りのコーラの缶やピザの箱が、まるで砦を築いているかのようだったが。",
        "explanation": "「build a fort（砦を作る）」。私物で周囲を囲んで自分の世界に閉じこもるオタク気質の描写です。"
    },
    {
        "id": 29,
        "english": "Pretty young redheads didn’t speak to him.",
        "japanese": "若くて美人の赤毛の女性が、彼に話しかけてくることなどなかった。",
        "explanation": "自分の境遇（モテないこと）を自虐的に、かつ客観的に叙述するフレーズです。"
    },
    {
        "id": 30,
        "english": "Her ring finger was bare. He continued to notice such details long after they’d ceased to have relevance.",
        "japanese": "薬指には指輪がなかった。彼は、そんな細部がもはや自分には無関係になった後も、つい観察してしまうのだった。",
        "explanation": "「cease to have relevance」は「関連性を失う、無意味になる」。スパイとしての観察癖の哀愁を表現。"
    },
    {
        "id": 31,
        "english": "‘Be my guest.’",
        "japanese": "「どうぞ、ご自由に（お好きなように）。」",
        "explanation": "相手に対して何かを許可する際の決まり文句。ここでは新聞をどうぞ、という意味ですが、皮肉を込めることもあります。"
    },
    {
        "id": 32,
        "english": "Her language had become unladylike.",
        "japanese": "彼女の言葉遣いは、淑女らしからぬものになった。",
        "explanation": "「unladylike」は女性の不謹慎な言動（ここでは悪態）を指す、少し古風な皮肉を含んだ言葉です。"
    },
    {
        "id": 33,
        "english": "Giving the impression that she was fading to monochrome.",
        "japanese": "彼女自身が、まるで白黒映画のように色を失いつつあるかのような印象を与えていた。",
        "explanation": "華やかさを失い、目立たず静かに暮らす女性の姿を「fading to monochrome」と表現しています。"
    },
    {
        "id": 34,
        "english": "‘You thumped?’",
        "japanese": "「呼びましたか？（音を立てて呼び出しましたか？）」",
        "explanation": "「thump」は重いもので叩く音。上司がドンドンと床を叩いて部下を呼ぶことに対する、軽い嫌味を込めた返答。"
    },
    {
        "id": 35,
        "english": "‘Thought there might be a veiled criticism in there.’",
        "japanese": "「今の言葉には、含みのある批判（嫌味）が込められていると思ったんだがな。」",
        "explanation": "「veiled criticism」は「ベールに包まれた＝遠回しな批判」。直接言わない嫌味を指します。"
    },
    {
        "id": 36,
        "english": "Experts call it garbage-creep.",
        "japanese": "専門家はこれを「ゴミの侵食」と呼んでいます。",
        "explanation": "「creep（忍び寄る、徐々に広がる）」。「feature creep（機能の肥大化）」などのパロディ的な表現。"
    },
    {
        "id": 37,
        "english": "‘Elaborate, why don’t you?’",
        "japanese": "「もっと詳しく説明したらどうだ？」",
        "explanation": "「elaborate」は詳しく述べる。「why don't you?」は「〜したらどうか」と促すと同時に、少し挑発的な響きを持ちます。"
    },
    {
        "id": 38,
        "english": "‘When the dust settles.’",
        "japanese": "「事態が収束（落ち着いたら）したらな。」",
        "explanation": "「dust settles」は騒動の後の埃が静まる様子から、混乱が収まることを意味する定番イディオムです。"
    },
    {
        "id": 39,
        "english": "The downside is, it’s not one you’re going to enjoy. Now or ever.",
        "japanese": "欠点は、その仕事が到底楽しめるものではないということだ。今も、これからもずっと。",
        "explanation": "「downside」は欠点や不利な面。「Now or ever」で強い強調を行います。"
    },
    {
        "id": 40,
        "english": "‘Congratufuckinglations.’",
        "japanese": "「おめでとう（クソったれ）！」",
        "explanation": "「congratulations」の途中に強調語を挿入した、最大限の皮肉を表す表現。"
    },
    {
        "id": 41,
        "english": "‘That’s bullshit.’",
        "japanese": "「そんなのデタラメだ。」",
        "explanation": "「bullshit」は嘘やデタラメ。真っ向から否定する際に使われます。"
    },
    {
        "id": 42,
        "english": "‘You turned your upgrade assessment into a circus.’",
        "japanese": "「お前は昇進試験を見世物小屋（茶番）に変えたんだ。」",
        "explanation": "「circus」は混乱した状況や滑稽な騒動を指します。"
    },
    {
        "id": 43,
        "english": "‘Sorry I missed that. Is it available on DVD?’",
        "japanese": "「そいつは見逃しましたね。DVDで発売されたりしてますか？」",
        "explanation": "昔の話を聞かされた際の、相手を小馬鹿にする強烈な皮肉です。"
    },
    {
        "id": 44,
        "english": "The Cold War had its upside, you know.",
        "japanese": "冷戦にも、いい面はあったんだぞ。",
        "explanation": "「upside」は良い面。かつての時代を懐かしむようなニュアンスです。"
    },
    {
        "id": 45,
        "english": "‘I’m supposed to give it to him myself.’",
        "japanese": "「これは彼本人に直接手渡すことになっているんです。」",
        "explanation": "「supposed to...」で義務や予定を表現します。"
    },
    {
        "id": 46,
        "english": "‘Someone threw up on your tie.’",
        "japanese": "「誰かが君のネクタイに吐いたみたいだぞ（それくらい酷い柄だな）。」",
        "explanation": "ネクタイのデザインをこき下ろす、意地の悪い冗談です。"
    },
    {
        "id": 47,
        "english": "‘It’s above your pay grade, River.’",
        "japanese": "「それは君の関与できるレベル（権限外）の話だ、リヴァー。」",
        "explanation": "「above one's pay grade」は、自分の地位を超えた高度な機密であることを指します。"
    },
    {
        "id": 48,
        "english": "‘Run like hell.’ Words to live by.",
        "japanese": "「とにかく逃げろ」。人生の教訓だ。",
        "explanation": "危機における究極の指針。「like hell」は「全力で」という意味です。"
    },
    {
        "id": 49,
        "english": "‘No fuckin chance of that anyway.’",
        "japanese": "「どうせ、そんな見込み（チャンス）はねえよ。」",
        "explanation": "絶望的な状況や強い否定を表す口語的な表現です。"
    },
    {
        "id": 50,
        "english": "‘Stupid things often do (feel funny).’",
        "japanese": "「バカなことっていうのは、往々にして（その時は）面白く感じるものなのよ。」",
        "explanation": "後悔するような愚かな行為の誘惑を認める、自嘲的なセリフです。"
    },
    /* --- 51-100 items added below --- */
    {
        "id": 51,
        "english": "Would Inspector Samms please report to the operations room.",
        "japanese": "サムズ警部、作戦室に報告願います。",
        "explanation": "「report to」は「〜に出頭する、報告する」。公式な呼び出しの定番フレーズです。"
    },
    {
        "id": 52,
        "english": "‘Search him.’ ‘Don’t hurt me!’",
        "japanese": "「ボディーチェックしろ」「乱暴はやめて！」",
        "explanation": "緊迫した現場での短い命令と叫び声。現場の生々しさを伝えます。"
    },
    {
        "id": 53,
        "english": "He had a faceful of floor, and guns pointing at his head.",
        "japanese": "彼は床に顔を押し付けられ、頭には銃口が向けられていた。",
        "explanation": "「a faceful of...」で「〜だらけ、〜が顔いっぱいに」という、少し乱暴なニュアンスの表現。"
    },
    {
        "id": 54,
        "english": "‘Will somebody turn that bloody thing off?’",
        "japanese": "「誰かあの忌々しい音を止めてくれないか？」",
        "explanation": "「bloody」は不快なものに対する強調。公共の場での苛立ちを表現しています。"
    },
    {
        "id": 55,
        "english": "‘Spider? You idiot, you called the wrong colours!’",
        "japanese": "「スパイダー？この間抜け、違うコード（色）を呼んだな！」",
        "explanation": "無線指示の致命的なミスに対する叱責。"
    },
    {
        "id": 56,
        "english": "‘White tee under a blue shirt. That’s what you said.’",
        "japanese": "「青いシャツの下に白いTシャツ。お前はそう言ったんだ。」",
        "explanation": "人物特定の証言の確認。スパイの仕事における「詳細」の重要性を強調。"
    },
    {
        "id": 57,
        "english": "Irrigation was its main emotion, but it carried other whispers: fear, suppressed panic.",
        "japanese": "苛立ちが先行していたが、その陰には別の囁きがあった。恐怖、そして抑えられたパニックだ。",
        "explanation": "集団の中に潜む目に見えない感情の動きを「whispers」と表現。"
    },
    {
        "id": 58,
        "english": "The tannoy’s words chipped away at this belief.",
        "japanese": "場内アナウンスの言葉が、その信念を少しずつ削り取っていった。",
        "explanation": "「chip away at...」は「〜を徐々に壊す、削る」。安全神話が崩れる様子です。"
    },
    {
        "id": 59,
        "english": "‘Are the platforms clear?’ ‘They’re being evacuated.’",
        "japanese": "「ホームには誰もいないか？」「避難させている最中だ」。",
        "explanation": "「clear」は安全かどうかの確認、「evacuate」は避難。"
    },
    {
        "id": 60,
        "english": "Echoes of departing travellers swam across the ceilings.",
        "japanese": "立ち去る旅人たちの残響が、天井を泳ぐように響いていた。",
        "explanation": "「swam across」とすることで、空間に広がる音の様子を情緒的に描写。"
    },
    {
        "id": 61,
        "english": "River had little time to put this right. ‘Now.’",
        "japanese": "リヴァーには、事態を立て直す時間はほとんどなかった。「今すぐだ」。",
        "explanation": "「put this right」は「（間違いを）直す、立て直す」。"
    },
    {
        "id": 62,
        "english": "A distant rumble. ‘What’s that?’",
        "japanese": "遠くで地響きがした。「今の音は何だ？」",
        "explanation": "「rumble」は地鳴りや不穏な轟音を指します。"
    },
    {
        "id": 63,
        "english": "‘Station’s closed,’ the cop said, as if to an idiot.",
        "japanese": "「駅は閉鎖したんだ」警官は、まるでバカに語りかけるような口調で言った。",
        "explanation": "「as if to an idiot」で相手を軽蔑している様子を表現。"
    },
    {
        "id": 64,
        "english": "‘Next train, damn it. Which platform?’",
        "japanese": "「次の電車だ、ちくしょう。どのホームだ？」",
        "explanation": "「damn it」は苛立ちの強調。一分一秒を争う緊迫感。"
    },
    {
        "id": 65,
        "english": "A kerbside sweeper trundles past, its revolving brushes shuffling cigarette ends...",
        "japanese": "路肩の清掃車が重々しく通り過ぎ、回転ブラシが吸い殻をかき集めていた……。",
        "explanation": "「trundle」は重いものが音を立ててゆっくり動く様子。"
    },
    {
        "id": 66,
        "english": "Two men perform that little avoidance dance, each one’s manoeuvre mirrored by the other’s.",
        "japanese": "二人の男が、お互いに避けようとして同じ方向に動いてしまう、あの小さな「お見合い」を演じていた。",
        "explanation": "日常の些細な光景を「avoidance dance」と皮肉っぽく表現。"
    },
    {
        "id": 67,
        "english": "Failures of some larger service are consigned as punishment.",
        "japanese": "より大きな組織の落伍者たちが、罰として送り込まれる場所だ。",
        "explanation": "「consign」は「（不快な場所に）送る、委ねる」というニュアンス。"
    },
    {
        "id": 68,
        "english": "Misfits can be stored and left to gather dust.",
        "japanese": "社会に馴染めない者たちは、そこに保管され、埃を被るままに放置される。",
        "explanation": "「misfits」は不適合者。「gather dust」は「使われずに放置される」。"
    },
    {
        "id": 69,
        "english": "God, not Slough? Might as well be.",
        "japanese": "「嘘だろ、スラウか？」「（あそこなら）そう思われても仕方ない」。",
        "explanation": "「Might as well be」は「〜も同然だ、そういうことにしてもいい」。絶望的な妥協。"
    },
    {
        "id": 70,
        "english": "Climbing stairs counted, though he’d not made a squeak on them.",
        "japanese": "階段を上るのも運動のうちだが、彼は一段上るのも音一つ立てなかった。",
        "explanation": "「not make a squeak」で、物音を一切立てないステルス能力を強調。"
    },
    {
        "id": 71,
        "english": "Most of it gathered round his middle, like a pregnancy.",
        "japanese": "その体重のほとんどは、まるで妊娠しているかのように腹の周りに集まっていた。",
        "explanation": "肥満体型のキャラクターを皮肉たっぷりに描写。"
    },
    {
        "id": 72,
        "english": "A shabby grey raincoat shrouded it now.",
        "japanese": "薄汚れた灰色のレインコートが、今やそれを覆い隠していた。",
        "explanation": "「shabby」は使い古されて小汚い様子。「shroud」は「覆い隠す」。"
    },
    {
        "id": 73,
        "english": "‘Don’t get caught.’ ‘I’ll try not to.’",
        "japanese": "「捕まるなよ」「努力してみます」。",
        "explanation": "「try not to」は「そうならないように努める」という、少し自信のなさそうな返答。"
    },
    {
        "id": 74,
        "english": "As if sharing some arcane password. Residents’ parking.",
        "japanese": "まるで、何か難解な合言葉でも共有するかのように。「住民専用駐車場だ」。",
        "explanation": "「arcane」は「難解な、一部の者にしかわからない秘密の」。"
    },
    {
        "id": 75,
        "english": "The chances were slim, but not non-existent.",
        "japanese": "可能性は希薄だったが、皆無ではなかった。",
        "explanation": "「slim」は可能性が低い。二重否定で「わずかにある」ことを強調。"
    },
    {
        "id": 76,
        "english": "Audible on the stairs, this time – every creak and complaint echoing.",
        "japanese": "今度は階段での音が聞こえた。きしむ音のひとつひとつが不満げに響いていた。",
        "explanation": "階段のきしむ音を「complaint（不満）」と比喩的に表現。"
    },
    {
        "id": 77,
        "english": "She moved quietly, and dressed like an illustration in a pre-war children’s novel.",
        "japanese": "彼女は静かに動き、戦前の児童文学の挿絵のような格好をしていた。",
        "explanation": "「pre-war」は戦前。少し時代遅れで上品な雰囲気。"
    },
    {
        "id": 78,
        "english": "She could trace damage under the skin; see the lines through which her youth had leaked.",
        "japanese": "彼女は肌の下の衰えを辿ることができた。若さが漏れ出していったその形跡を。",
        "explanation": "加齢を「youth had leaked（若さが漏れ出した）」と表現する文学的な描写。"
    },
    {
        "id": 79,
        "english": "‘It’s no problem, no problem,’ he told her.",
        "japanese": "「大丈夫、何の問題もありませんよ」彼は彼女に言った。",
        "explanation": "場を取り繕うための丁寧な、あるいは少しおせっかいな対応。"
    },
    {
        "id": 80,
        "english": "Hard to imagine him standing up even, or opening a window.",
        "japanese": "彼が立ち上がることさえ、あるいは窓を開けることさえ、想像しがたかった。",
        "explanation": "極度の怠慢さや、動くことを拒む様子を強調。"
    },
    {
        "id": 81,
        "english": "‘Good point,’ he said. ‘Well made.’",
        "japanese": "「いい指摘だ」「よくぞ言った」。",
        "explanation": "「Well made」は相手の意見を正当だと認める時の言い回し。ただし嫌味の場合もある。"
    },
    {
        "id": 82,
        "english": "‘You’re not a big fan of Sid’s, are you?’",
        "japanese": "「お前はシドの熱心なファンじゃない（シドのことが苦手な）んだろう？」",
        "explanation": "「not a big fan」で「あまり好きではない」を婉曲的に表現。"
    },
    {
        "id": 83,
        "english": "Competition for that role’s not fierce.",
        "japanese": "その役割（嫌われ役）を巡る競争は、決して激しいものじゃないさ。",
        "explanation": "「fierce」は激しい。お前を好まない連中は他にもたくさんいる、という皮肉。"
    },
    {
        "id": 84,
        "english": "‘Elaborate, why don’t you?’",
        "japanese": "「なぜ、詳しく説明しようとしないんだ？」",
        "explanation": "「elaborate」は詳細に述べる。説明を拒む相手への促し。"
    },
    {
        "id": 85,
        "english": "‘If I said it was you, how upset would you be?’",
        "japanese": "「もし、それがお前のせいだと言ったら、どれくらい腹を立てるかな？」",
        "explanation": "「upset」は動揺する、怒る。責任転嫁をする際の挑発的な問いかけ。"
    },
    {
        "id": 86,
        "english": "Grieving his role as answerer of stupid questions.",
        "japanese": "くだらない質問に答える役割を担わされた自分の身を嘆いている。",
        "explanation": "「grieve」は深く嘆く。部下への露骨な嫌悪感。"
    },
    {
        "id": 87,
        "english": "‘That blind wasn’t going to offer resistance.’",
        "japanese": "「あのブラインドは、何の抵抗（支え）にもならないだろう」。",
        "explanation": "窓から突き落とした時のシミュレーション。スパイの恐ろしい思考。"
    },
    {
        "id": 88,
        "english": "Orders from above, Cartwright. Sorry, they’re not my rules.",
        "japanese": "「上からの命令だ、カートライト。済まんが、俺の決めたルールじゃない」。",
        "explanation": "「Orders from above」は「上層部からの指令」。責任逃れの決まり文句。"
    },
    {
        "id": 89,
        "english": "‘It’s not including yours,’ Lamb said.",
        "japanese": "「お前の分は含まれてないぞ」とラムは言った。",
        "explanation": "「including」は〜を含めて。他人のパニックを引き合いに出して、部下の失態をなじる。"
    },
    {
        "id": 90,
        "english": "‘Learn some history.’",
        "japanese": "「少しは歴史を学べ」。",
        "explanation": "無知な若者に対する、高圧的で簡潔な命令。"
    },
    {
        "id": 91,
        "english": "‘Marching for causes nobody else would get out of bed for.’",
        "japanese": "「他の誰もがベッドから出ようともしないような大義のために行進していたんだ」。",
        "explanation": "「cause」は大義。「get out of bed for」は「そのためにわざわざ起きるほど情熱を傾ける」。"
    },
    {
        "id": 92,
        "english": "A faint smile hovered on her lips.",
        "japanese": "微かな微笑みが、彼女の唇に浮かんでいた。",
        "explanation": "「hover」は空中に留まる、彷徨う。表情が微かに、かつ確実に見える様子。"
    },
    {
        "id": 93,
        "english": "Resembled a gentlemen’s club.",
        "japanese": "紳士が集う社交クラブのような風情があった。",
        "explanation": "「resemble」は〜に似ている。伝統的で秘密儀礼的な場所の描写。"
    },
    {
        "id": 94,
        "english": "Someone who’d pretend to be a friend for as long as the moment lasted.",
        "japanese": "その瞬間さえ持ちこたえられれば、いい友人のふりをするような男だ。",
        "explanation": "その場限りの友情を装う、信用ならない人物への評価。"
    },
    {
        "id": 95,
        "english": "‘Don’t play games.’",
        "japanese": "「ふざけるな（駆け引きはやめろ）。」",
        "explanation": "「play games」は真面目に向き合わず、不誠実な対応をすることを指します。"
    },
    {
        "id": 96,
        "english": "‘It’s above your pay grade, River.’",
        "japanese": "「それはお前の首にかかっている（責任範囲外の）ことだ、リヴァー」。",
        "explanation": "組織の壁と階級差を冷酷に告げるフレーズ。"
    },
    {
        "id": 97,
        "english": "‘Define interesting.’",
        "japanese": "「何をもって『面白い』と言うのか、定義してくれ」。",
        "explanation": "相手の曖昧な質問に対して、定義（definition）を求めることで優位に立つためのテクニック。"
    },
    {
        "id": 98,
        "english": "Lamb’s life was built up of moments in which he decided who should know what.",
        "japanese": "ラムの人生は、誰が何を知るべきかを自ら判断する、その瞬間の積み重ねでできていた。",
        "explanation": "「should know what」は情報のコントロール。情報の王としてのスパイの生き様。"
    },
    {
        "id": 99,
        "english": "‘If you ever find yourself in trouble … street hassle?’",
        "japanese": "「もし、厄介ごとに巻き込まれたら……街でのトラブルとかか？」",
        "explanation": "「find yourself in trouble」は「気がつくと窮地に陥っている」。"
    },
    {
        "id": 100,
        "english": "‘Run like hell,’ his father had said simply. Words to live by.",
        "japanese": "「死に物狂いで逃げろ」。父親の教えはシンプルだった。人生を支える言葉だ。",
        "explanation": "「Words to live by」。この過酷なスパイの世界を生き抜くための、最後の知恵。"
    }
];

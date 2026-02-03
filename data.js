const characterData = {
    attributes: {
        mental: [
            { id: "intelligence", name: "知性 (Intelligence)", default: 1 },
            { id: "wits", name: "機知 (Wits)", default: 1 },
            { id: "resolve", name: "決意 (Resolve)", default: 1 }
        ],
        physical: [
            { id: "strength", name: "筋力 (Strength)", default: 1 },
            { id: "dexterity", name: "敏捷性 (Dexterity)", default: 1 },
            { id: "stamina", name: "耐久力 (Stamina)", default: 1 }
        ],
        social: [
            { id: "presence", name: "威厳 (Presence)", default: 1 },
            { id: "manipulation", name: "巧緻 (Manipulation)", default: 1 },
            { id: "composure", name: "冷静 (Composure)", default: 1 }
        ]
    },
    skills: {
        mental: [
            { id: "academics", name: "学術 (Academics)", default: 0 },
            { id: "computer", name: "コンピュータ (Computer)", default: 0 },
            { id: "crafts", name: "工作 (Crafts)", default: 0 },
            { id: "investigation", name: "捜査 (Investigation)", default: 0 },
            { id: "medicine", name: "医学 (Medicine)", default: 0 },
            { id: "occult", name: "オカルト (Occult)", default: 0 },
            { id: "politics", name: "政治 (Politics)", default: 0 },
            { id: "science", name: "科学 (Science)", default: 0 }
        ],
        physical: [
            { id: "athletics", name: "運動 (Athletics)", default: 0 },
            { id: "brawl", name: "格闘 (Brawl)", default: 0 },
            { id: "drive", name: "運転 (Drive)", default: 0 },
            { id: "firearms", name: "銃器 (Firearms)", default: 0 },
            { id: "larceny", name: "窃盗 (Larceny)", default: 0 },
            { id: "stealth", name: "隠密 (Stealth)", default: 0 },
            { id: "survival", name: "サバイバル (Survival)", default: 0 },
            { id: "weaponry", name: "武器 (Weaponry)", default: 0 }
        ],
        social: [
            { id: "animal_ken", name: "動物使い (Animal Ken)", default: 0 },
            { id: "empathy", name: "共感 (Empathy)", default: 0 },
            { id: "expression", name: "表現 (Expression)", default: 0 },
            { id: "intimidation", name: "威圧 (Intimidation)", default: 0 },
            { id: "persuasion", name: "説得 (Persuasion)", default: 0 },
            { id: "socialize", name: "社交 (Socialize)", default: 0 },
            { id: "streetwise", name: "街通 (Streetwise)", default: 0 },
            { id: "subterfuge", name: "詐欺 (Subterfuge)", default: 0 }
        ]
    },
    merits: {
        mental: [
            { name: "常識 (Common Sense)", cost: [4], summary: "プレイヤーが愚かな行動をとろうとした時、ストーリーテラーから警告を受けられる。", description: "プレイヤーが常識的に考えて愚かな行動をとろうとした時、ストーリーテラーから警告を受けられる。初心者に推奨される。" },
            { name: "危険感知 (Danger Sense)", cost: [2], summary: "奇襲に対する知覚ロールに+2のボーナスを得る。", description: "奇襲に対する知覚ロールに+2のボーナスを得る。" },
            { name: "直観像記憶 (Eidetic Memory)", cost: [2], summary: "見聞きしたことを完璧に記憶する。記憶ロールにボーナス。", description: "見聞きしたことを完璧に記憶する。記憶に関するロールに+2のボーナス。" },
            { name: "百科事典的知識 (Encyclopedic Knowledge)", cost: [4], summary: "専門外の雑学知識を持っている。【知性】+【機知】で情報を思い出せる。", description: "専門外の雑学知識を持っている。【知性】+【機知】で情報を思い出せる。" },
            { name: "全体的認識 (Holistic Awareness)", cost: [3], summary: "【機知】+【工芸】で治療行為が可能になる。", description: "【機知】+【工芸】で治療行為が可能になる。通常の医学ロールの代わりにこれを使用できる。" },
            { name: "言語 (Language)", cost: [1, 2, 3], summary: "新しい言語を習得する（1:読み書き、2:会話、3:流暢）。", description: "新しい言語を習得する（1ドット:読み書き、2ドット:会話、3ドット:流暢）。" },
            { name: "瞑想の心 (Meditative Mind)", cost: [1], summary: "瞑想タスクにボーナス。環境ペナルティを無視。", description: "瞑想タスクにボーナス。周囲の騒音などの環境ペナルティを無視できる。" },
            { name: "不可視の感覚 (Unseen Sense)", cost: [3], summary: "幽霊や霊の存在を感じ取ることができる。", description: "幽霊や霊の存在を感じ取ることができる。ただし、それらを見ることはできない。" }
        ],
        physical: [
            { name: "両利き (Ambidextrous)", cost: [3], summary: "利き手以外を使用してもペナルティを受けない。", description: "利き手以外を使用してもペナルティを受けない。" },
            { name: "不等の泥仕合 (Brawling Dodge)", cost: [1], summary: "回避の際、防御値値に【格闘】技能（または【筋力】）を足すことができる。", description: "回避の際、防御値値に【格闘】技能（または【筋力】）を足すことができる。" },
            { name: "方向感覚 (Direction Sense)", cost: [1], summary: "方角を常に把握できる。【サバイバル】ロールにボーナス。", description: "方角を常に把握できる。【サバイバル】ロールに+2のボーナス。" },
            { name: "武装解除 (Disarm)", cost: [2], summary: "格闘攻撃で相手の武器を落とさせる技。", description: "格闘攻撃で相手の武器を落とさせる技。" },
            { name: "反射神経 (Fast Reflexes)", cost: [1, 2], summary: "イニシアチブに+1または+2。", description: "イニシアチブにドット数分のボーナスを得る。" },
            { name: "ファイティング・フィネス (Fighting Finesse)", cost: [2], summary: "攻撃判定で【筋力】の代わりに【敏捷性】を使用できる。", description: "攻撃判定で【筋力】の代わりに【敏捷性】を使用できる。" },
            { name: "ファイトスタイル: ボクシング (Fighting Style: Boxing)", cost: [1, 2, 3, 4, 5], summary: "ボクシングの格闘技術。連打やカウンターなど。", description: "ボクシングの格闘技術。連打やカウンターなど。" },
            { name: "ファイトスタイル: カンフー (Fighting Style: Kung Fu)", cost: [1, 2, 3, 4, 5], summary: "中国武術などの体術。", description: "中国武術などの体術。" },
            { name: "ファイトスタイル: 二刀流 (Fighting Style: Two Weapons)", cost: [1, 2, 3, 4, 5], summary: "二つの武器を同時に扱う技術。", description: "二つの武器を同時に扱う技術。" },
            { name: "俊足 (Fleet of Foot)", cost: [1, 2, 3], summary: "行動行動速度 (Speed) に+1〜+3。", description: "行動行動速度 (Speed) にドット数分のボーナスを得る。" },
            { name: "再出発 (Fresh Start)", cost: [1], summary: "人生のやり直し。過去の悪評などをリセットできる。", description: "人生のやり直し。過去の悪評などをリセットできる。" },
            { name: "巨人 (Giant)", cost: [4], summary: "サイズが6になり、ヘルス+1。", description: "サイズが6になり、ヘルス+1。フランケンシュタインに多い。" },
            { name: "ガンスリンガー (Gunslinger)", cost: [3], summary: "一度のアクションで複数の標的を射撃できる（ペナルティあり）。", description: "一度のアクションで複数の標的を射撃できる（ペナルティあり）。" },
            { name: "鉄のスタミナ (Iron Stamina)", cost: [1, 2, 3], summary: "疲労や負傷によるペナルティを無視する。", description: "疲労や負傷によるペナルティを無視する。" },
            { name: "鉄の胃袋 (Iron Stomach)", cost: [2], summary: "腐った食べ物や生肉を食べても病気にならない。【サバイバル】+2。", description: "腐った食べ物や生肉を食べても病気にならない。【サバイバル】ロールに+2のボーナス。" },
            { name: "自然免疫 (Natural Immunity)", cost: [1], summary: "病気や毒に対する【耐久力】ロールに+2。", description: "病気や毒に対する【耐久力】ロールに+2のボーナス。" },
            { name: "クイックドロウ (Quick Draw)", cost: [1], summary: "武器を抜く動作をイニシアチブの一部として行える。", description: "武器を抜く動作をイニシアチブの一部として行える。" },
            { name: "驚異的治癒力 (Quick Healer)", cost: [4], summary: "傷の治癒行動速度が2倍になる。", description: "傷の治癒行動速度が2倍になる。" },
            { name: "強靭な背中 (Strong Back)", cost: [1], summary: "持ち上げられる重量が増加する。", description: "持ち上げられる重量が増加する。" },
            { name: "強靭な肺活量 (Strong Lungs)", cost: [3], summary: "息止め時間が長くなる。", description: "息止め時間が長くなる。" },
            { name: "スタントドライバー (Stunt Driver)", cost: [3], summary: "運転中の判定にボーナス。特殊な運転巧緻が可能。", description: "運転中の判定にボーナス。特殊な運転巧緻が可能。" },
            { name: "毒素耐性 (Toxin Resistance)", cost: [2], summary: "毒や薬物に対する抵抗にボーナス。", description: "毒や薬物に対する抵抗にボーナス。" },
            { name: "ウェポンリー・ドッジ (Weaponry Dodge)", cost: [1], summary: "回避の際、防御値値に【武器】技能を足すことができる。", description: "回避の際、防御値値に【武器】技能を足すことができる。" }
        ],
        social: [
            { name: "同盟 (Allies)", cost: [1, 2, 3, 4, 5], summary: "あなたを助けてくれる組織、グループ、または個人。", description: "あなたを助けてくれる組織、グループ、または個人。" },
            { name: "行きつけの店 (Barfly)", cost: [1], summary: "特定のバーやクラブで歓迎される。噂話を集めやすい。", description: "特定のバーやクラブで歓迎される。噂話を集めやすい。" },
            { name: "コネ (Contacts)", cost: [1, 2, 3, 4, 5], summary: "情報を提供してくれる知人。", description: "情報を提供してくれる知人。" },
            { name: "名声 (Fame)", cost: [1, 2, 3], summary: "不可。プロメシアンは「名声 (Repute)」を使用する。", description: "プロメシアンには購入できない。代わりに「名声 (Repute)」を使用する。", restricted: true },
            { name: "鼓舞 (Inspiring)", cost: [4], summary: "仲間の意志力を回復させる演説を行うことができる。", description: "仲間の意志力を回復させる演説を行うことができる。" },
            { name: "メンター (Mentor)", cost: [1, 2, 3, 4, 5], summary: "助言や指導を与えてくれる師匠。", description: "助言や指導を与えてくれる師匠。通常は別のプロメシアンである。定命の者の場合、不穏 (Disquiet) のリスクがあるため推奨されない。", restricted: 'warning' },
            { name: "財産 (Resources)", cost: [1, 2, 3, 4, 5], summary: "定期的な収入と資産。", description: "定期的な収入と資産。プロメシアンには維持が難しいため、通常は制限される。", restricted: 'warning' },
            { name: "家臣 (Retainer)", cost: [1, 2, 3, 4, 5], summary: "不可。定命の者は不穏に屈するため。", description: "不可。定命の者は不穏に屈しやすいため、家臣を持つことはできない。", restricted: true },
            { name: "地位 (Status)", cost: [1, 2, 3, 4, 5], summary: "特定の組織内での地位。", description: "特定の組織内での地位。不穏のため、定命の社会での地位を維持することは非常に困難であり、通常は許可されない。", restricted: 'warning' },
            { name: "美貌 (Striking Looks)", cost: [2, 4], summary: "外見による社会的ロールにボーナス。", description: "外見による社会的ロールにボーナス。ただし、不穏の影響を受けていない、または初期段階の定命の者にのみ有効。", restricted: 'warning' }
        ],
        promethean: [
            {
                name: "エルピス (Elpis)", cost: [1, 2, 3, 4, 5],
                summary: "「希望」の力。巡礼に関する洞察や、逆境を乗り越えるためのボーナスを得る。",
                description: "プロメシアンは「希望」に頼り、巡礼を乗り切る。ゲームセッションごとに1回、自分の巡礼に関連する質問やトピックに関する超自然的な洞察を得ることができる。【機知＋冷静】で判定し、成功すれば巡礼に役立つ手がかりを得る。"
            },
            {
                name: "隠れ家 (Lair)", cost: [1, 2, 3],
                summary: "プロメシアンの隠れ家。広さ (Size) と セキュリティ (Security) を持つ。",
                description: "隠れ家は、プロメシアンが身を守る場所である。ドットを「広さ」と「セキュリティ」に割り振る。広さは保管スペースを、セキュリティは侵入の難易度を表す。グループで共有することも可能。"
            },
            {
                name: "名声 (Repute)", cost: [1, 2, 3],
                summary: "プロメシアン社会における知名度。他の「被造物」からの反応にボーナス。",
                description: "プロメシアン社会における知名度。他のプロメシアンとの交流において、相手があなたの伝説を知っていれば【社交】ロールにボーナスを得る。多くのプロメシアンは、同胞の偉業話を語り継いでいる。"
            },
            {
                name: "残留記憶 (Residual Memory)", cost: [1, 2, 3, 4, 5],
                summary: "肉体の元の持ち主の記憶や技能の断片にアクセスする。一時的に技能ブーストを得る。",
                description: "肉体の元の持ち主の記憶や技能の断片にアクセスする。各ドットは1つの特定の技能に対応する。セッションごとにドット数の2倍の「記憶ダイス」を持ち、対応する技能ロールに追加できる。"
            },
            {
                name: "不快なオーラ (Unpalatable Aura)", cost: [2],
                summary: "パンドランにとってあなたの味を不快なものにし、捕食対象になりにくくする。",
                description: "パンドランにとってあなたの味を不快なものにする。彼らはあなたを避けて、他のプロメシアンを狙うようになる。"
            }
        ]
    }
};

const transmutationsData = [
    // Alchemicus (Mercurius)
    {
        name: "匠の道具を鍛える (Forging the Master's Tools)", id: "alc_forging", category: "alchemicus", affinity: "mercurius", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "物体の道具ボーナスを+1する。",
        description: "道具として使用できる物体に触れることで、1シーンの間、その物体の道具ボーナスを+1する。"
    },
    {
        name: "鑑定 (Identification)", id: "alc_identification", category: "alchemicus", affinity: "mercurius", cost: 1, activation: "なし",
        pool: "知性 + 工芸", action: "延長 (1-5成功)", prerequisite: null,
        summary: "物体の構成物質を特定する。",
        description: "物体の構成物質を特定する。成功数に応じて詳細な情報が得られる。"
    },
    {
        name: "劣化 (Degradation)", id: "alc_degradation", category: "alchemicus", affinity: "mercurius", cost: 2, activation: "1-3パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "物体の耐久力を下げる。",
        description: "生き物ではない物体に触れて、その耐久力 (Durability) を下げる。消費したパイロス1点につき耐久力を1下げる（最低0まで）。"
    },
    {
        name: "強化 (Fortification)", id: "alc_fortification", category: "alchemicus", affinity: "mercurius", cost: 2, activation: "1-3パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "物体の耐久力を上げる。",
        description: "生き物ではない物体に触れて、その耐久力を上げる。消費したパイロス1点につき耐久力を1上げる（最大6まで）。"
    },
    {
        name: "溶解 (Dissolve)", id: "alc_dissolve", category: "alchemicus", affinity: "mercurius", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "接触によりダメージを与える溶解剤を滲み出させる。",
        description: "全身の毛穴から溶解剤を滲み出させる。1シーンの間、触れたもの（または触れてきたもの）に毎ターン1点の致死ダメージを与える。物体の場合、累積ダメージが耐久力を超えるとダメージを受ける。"
    },
    {
        name: "変成 (Transformation)", id: "alc_transformation", category: "alchemicus", affinity: "mercurius", cost: 3, activation: "サイズ1につき1パイロス",
        pool: "アゾット + 科学", action: "即時", prerequisite: null,
        summary: "単純な物質を別の単純な物質に変える。",
        description: "比較的単純な物質でできた物体を、別の比較的単純な物質に変える（例：ゴムのタイヤをガラスに、真鍮の錠前を金に）。リソース価値がプロメシアンのアゾットより高い物質には変えられない。持続時間は1シーン。"
    },
    {
        name: "改変 (Alteration)", id: "alc_alteration", category: "alchemicus", affinity: "mercurius", cost: 4, activation: "サイズ1につき1パイロス",
        pool: "アゾット + 工芸", action: "延長 (1-15成功)", prerequisite: null,
        summary: "物体を粘土のように変形させる。",
        description: "パイロスを注入して物体を柔らかい粘土のように変形させる。「変成」トランスミューテーションを持っていれば、1パイロス追加することで物質を変えながら形を変えることもできる。持続時間は1シーン。"
    },
    {
        name: "永続する変化 (Persistent Change)", id: "alc_persistent", category: "alchemicus", affinity: "mercurius", cost: 4, activation: "1パイロス or 1アゾット",
        pool: null, action: "反射的", prerequisite: null,
        summary: "アルケミクスの効果を延長または恒久化する。",
        description: "自分のアルケミクス・トランスミューテーションの効果を24時間に延長する（1パイロス）。あるいは、1アゾットのドットを消費して恒久的なものにする。"
    },
    {
        name: "肉を石へ (Flesh to Stone)", id: "alc_flesh_stone", category: "alchemicus", affinity: "mercurius", cost: 5, activation: "1パイロス",
        pool: "知性 + 工芸 - 耐久力", action: "即時", prerequisite: null,
        summary: "触れた相手を物質に変え、動けなくする。",
        description: "触れた相手の肉体を鉛や石などの物質に変え、動けなくする。成功数1につき1ターン、完全に動けなくなる。ダメージは与えないが、その間対象は自身の「耐久力」または3（高い方）に等しい耐久力を得る。"
    },
    {
        name: "生命の火花 (Spark of Life)", id: "alc_spark", category: "alchemicus", affinity: "mercurius", cost: 5, activation: "1パイロス",
        pool: "アゾット + オカルト", action: "即時", prerequisite: null,
        summary: "死体を一時的にアニメートする。",
        description: "死後24時間以内の死体に触れて一時的にアニメートし、疑似プロメシアンを作る。それは命令に従うが知性はなく、プロメシアンと同じ身体能力値とスキルを持つ。持続時間は1シーン。"
    },

    // Corporeum (Ferrum)
    {
        name: "自律神経制御 (Autonomic Control)", id: "cor_autonomic", category: "corporeum", affinity: "ferrum", cost: 1, activation: "なし",
        pool: null, action: "反射的", prerequisite: null,
        summary: "自分の自律神経系を制御する。",
        description: "自分の自律神経系を制御する。呼吸停止（死んだふり）、痛覚遮断、極端な温度への耐性、不眠不休の活動などが可能になる。"
    },
    {
        name: "快足 (Swift Feet)", id: "cor_swift", category: "corporeum", affinity: "ferrum", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "移動行動速度を倍増させる。",
        description: "そのターンの間、即時アクションを行いながら、自分の行動速度の2倍まで移動できる。"
    },
    {
        name: "再生 (Regeneration)", id: "cor_regeneration", category: "corporeum", affinity: "ferrum", cost: 2, activation: "1-2パイロス",
        pool: null, action: "反射的", prerequisite: null,
        summary: "ダメージを回復する。",
        description: "ターンに1回、1パイロスでバッシング2点か致死1点を回復、または2パイロスでアグラベイテッド1点を回復する。"
    },
    {
        name: "驚異的な敏捷性 (Uncanny Dexterity)", id: "cor_dexterity", category: "corporeum", affinity: "ferrum", cost: 2, activation: "なし",
        pool: null, action: "反射的", prerequisite: null,
        summary: "敏捷性ロールで9アゲインを得る。",
        description: "「敏捷性」ロールで「9アゲイン」を得る。失敗時は1パイロスでリロール可能。経験点で「敏捷性」を5ドット以上に上げられる。"
    },
    {
        name: "アスリートの優雅さ (Athletic Grace)", id: "cor_grace", category: "corporeum", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "「敏捷性」を一時的に上昇させる。",
        description: "1シーンの間、「敏捷性」に+1ドット。他のコルポレウム効果とは累積しない。"
    },
    {
        name: "活力回復 (Rejuvenation)", id: "cor_rejuvenation", category: "corporeum", affinity: "ferrum", cost: 4, activation: "1-2パイロス",
        pool: null, action: "即時", prerequisite: "再生(●●), パイロスの共有(Vulcanus ●●)",
        summary: "他者を治癒する。",
        description: "触れた他のクリーチャーを治癒する。「再生」と同じレート（1パイロスで2B/1L、2パイロスで1A）。プロメシアン以外に使用すると対象は不穏を受ける。"
    },
    {
        name: "蛇の一撃 (Serpent Strike)", id: "cor_serpent", category: "corporeum", affinity: "ferrum", cost: 4, activation: "なし",
        pool: null, action: "反射的", prerequisite: null,
        summary: "イニシアチブ・ロールを有利にする。",
        description: "イニシアチブ・ロールを即座にリロールし、高い方を採用できる。また、同値の場合は自動的に勝利する。"
    },
    {
        name: "硬化ボディ (Hard Body)", id: "cor_hardbody", category: "corporeum", affinity: "ferrum", cost: 5, activation: "1パイロス",
        pool: "アゾット + 医学", action: "即時", prerequisite: null,
        summary: "皮膚を硬化させアーマーを得る。",
        description: "1シーンの間、皮膚を硬化させる。成功数1につき1点のアーマーを得る（最大で「耐久力」の値まで）。"
    },
    {
        name: "希有なる優雅さ (Rarefied Grace)", id: "cor_rare_grace", category: "corporeum", affinity: "ferrum", cost: 5, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: "アスリートの優雅さ(●●●)",
        summary: "「敏捷性」を大幅に上昇させる。",
        description: "1シーンの間、「敏捷性」に+2ドット。他と累積しない。"
    },

    // Deception (Aurum)
    {
        name: "カメレオンの皮膚 (Chameleon Skin)", id: "dec_chameleon", category: "deception", affinity: "aurum", cost: 1, activation: "なし",
        pool: "冷静 + 隠密", action: "即時", prerequisite: null,
        summary: "背景に溶け込む。",
        description: "シーンの間、背景に溶け込む。ほぼ全裸なら視覚的な隠密ロールに+3ダイス。"
    },
    {
        name: "人の色 (Color of Man)", id: "dec_color", category: "deception", affinity: "aurum", cost: 1, activation: "なし",
        pool: "巧緻 + 詐欺", action: "即時", prerequisite: null,
        summary: "色彩を人間に偽装する。",
        description: "肌、髪、目の色を人間としてあり得る任意の色に変える。容姿の特徴自体は変わらない。"
    },
    {
        name: "インコグニート (Incognito)", id: "dec_incognito", category: "deception", affinity: "aurum", cost: 2, activation: "なし",
        pool: null, action: "即時", prerequisite: null,
        summary: "人混みに溶け込み、目立たなくなる。",
        description: "人混みに溶け込む。シーンの間、群衆からプロメシアンを見つける試みに-2のペナルティ。不穏は発生するが、人々はそれを彼と結びつけない。"
    },
    {
        name: "痕跡消去 (Leave No Trace)", id: "dec_trace", category: "deception", affinity: "aurum", cost: 2, activation: "1パイロス",
        pool: "アゾット + 隠密", action: "即時", prerequisite: null,
        summary: "物理的証拠を残さない。",
        description: "1シーンの間、物理的証拠（足跡、指紋、DNA）を残さない。物理的な追跡は自動失敗する。"
    },
    {
        name: "替え玉 (Body Double)", id: "dec_double", category: "deception", affinity: "aurum", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "体型や体格を変える。",
        description: "体型を変える。サイズを±1するか、物理能力値を1つ増減させるような体格の変化（例：筋肉質にして筋力を見かけ上増やすなど）を行う。持続は1シーン。"
    },
    {
        name: "仮面 (Mask)", id: "dec_mask", category: "deception", affinity: "aurum", cost: 4, activation: "1パイロス",
        pool: "機知 + 詐欺", action: "即時", prerequisite: null,
        summary: "顔の構造を変えて変装する。",
        description: "顔の構造、肌の質感、髪の長さを変えて変装する。「人の色」を持っていれば色も、「替え玉」を持っていれば体格も同時に変えられる。"
    },
    {
        name: "ディープ・カバー (Deep Cover)", id: "dec_deep", category: "deception", affinity: "aurum", cost: 5, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: null,
        summary: "変装の効果を延長する。",
        description: "他のディセプション・トランスミューテーション（人の色、替え玉、痕跡消去、仮面）が終了しようとするとき、1パイロス支払うことで効果を24時間延長できる。"
    },
    {
        name: "硝子体液 (Vitreous Humour)", id: "dec_vitreous", category: "deception", affinity: "aurum", cost: 5, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "身体を透明にする。",
        description: "全裸になる必要がある。1シーンの間、身体を透明にする。完全な不可視ではないが、隠れる場所がないところでも「隠密」アクションが可能になる。"
    },

    // Disquietism (Stannum)
    {
        name: "スケープゴート (Scapegoat)", id: "dis_scapegoat", category: "disquietism", affinity: "stannum", cost: 1, activation: "なし",
        pool: "巧緻 + 決意 + 詐欺 vs 冷静 + アゾット", action: null, prerequisite: "アレンビック(1)",
        summary: "自分の不穏の発生源を他者に転嫁する。",
        description: "自分の不穏の発生源を近くの他者に転嫁する。成功すると、周囲の人々はそのターゲットから不穏が発せられていると感じる。"
    },
    {
        name: "不穏の鎮静 (Soothe Disquiet)", id: "dis_soothe", category: "disquietism", affinity: "stannum", cost: 1, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: null,
        summary: "不穏の効果を一時的に和らげる。",
        description: "シーンの間、不穏に対抗する定命の者の「決意 + 冷静」ロールにボーナスを与える。また、既に不穏を受けている者の段階進行を止める。"
    },
    {
        name: "狂犬の怒り (Rabid Rage)", id: "dis_rage", category: "disquietism", affinity: "stannum", cost: 2, activation: "なし",
        pool: "巧緻 + 冷静 + 動物使い vs 動物の決意", action: null, prerequisite: "アレンビック(2)",
        summary: "動物を激怒させ、攻撃させる。",
        description: "動物を激怒させ、特定のターゲットを攻撃させる。"
    },
    {
        name: "張り詰めた空気 (Tension in the Air)", id: "dis_tension", category: "disquietism", affinity: "stannum", cost: 2, activation: "なし",
        pool: "威厳 + 説得 vs ターゲットの冷静", action: null, prerequisite: null,
        summary: "周囲の人間を不安にし、パラノイアにさせる。",
        description: "周囲の人間を不安にし、パラノイアにさせる。成功数が「冷静」を上回った相手に対し、威圧や不安を利用する社会的ロールにボーナスを得る。"
    },
    {
        name: "イアーゴーの囁き (Iago’s Whisper)", id: "dis_iago", category: "disquietism", affinity: "stannum", cost: 3, activation: "1パイロス",
        pool: "巧緻 + 決意 + 威圧 vs 決意 + アゾット", action: null, prerequisite: "アレンビック(3)",
        summary: "殺意を植え付ける。",
        description: "ターゲットに特定の個人への激しい殺意を植え付ける。ターゲットは1時間以内に到達できる相手を殺そうとする。"
    },
    {
        name: "プロジェニターの呪い (Progenitor’s Curse)", id: "dis_progenitor", category: "disquietism", affinity: "stannum", cost: 3, activation: "1パイロス以上",
        pool: "威厳 + 機知 + オカルト - ターゲットの冷静", action: null, prerequisite: null,
        summary: "他のプロメシアンの不穏を悪化させる。",
        description: "他のプロメシアンのアゾットを刺激し、不穏を撒き散らしやすくする。"
    },
    {
        name: "名状しがたき恐怖 (Nameless Dread)", id: "dis_dread", category: "disquietism", affinity: "stannum", cost: 4, activation: "1パイロス",
        pool: "巧緻 + 威圧 - 冷静", action: null, prerequisite: "アレンビック(4)",
        summary: "ターゲットに圧倒的な恐怖を与える。",
        description: "ターゲットに圧倒的な恐怖を与え、その場に釘付けにするかパニックにさせる。成功数分だけ全ロールにペナルティ。"
    },
    {
        name: "安全な滞在 (Safe Sojourn)", id: "dis_sojourn", category: "disquietism", affinity: "stannum", cost: 4, activation: "1パイロス",
        pool: null, action: null, prerequisite: "不穏の鎮静(●)",
        summary: "荒野化の進行を遅らせる。",
        description: "荒野（ウェイストランド）化の進行を遅らせる。24時間の猶予を得る。"
    },
    {
        name: "不穏の形成 (Shape Disquiet)", id: "dis_shape", category: "disquietism", affinity: "stannum", cost: 5, activation: "2パイロス",
        pool: "威厳 + 冷静 + オカルト vs 冷静 + アゾット", action: null, prerequisite: "アレンビック(5)",
        summary: "不穏の種類を別のリネージのものに変える。",
        description: "他のプロメシアンの「リネージ」を一時的に変更したかのように、不穏の効果やディスフィギュアメントを別のリネージのものに変える。対象は即座に苦悩（トーメント）ロールを行わなければならない。"
    },
    {
        name: "不穏の抑制 (Quell Disquiet)", id: "dis_quell", category: "disquietism", affinity: "stannum", cost: 5, activation: "1または2パイロス",
        pool: "アゾット + 社交", action: null, prerequisite: "不穏の鎮静(●)",
        summary: "自分の不穏を完全に抑制する。",
        description: "シーンの間、自分の不穏を完全に抑制する。ただし、少人数の定命の者の前でしか機能しない（「威厳」か「巧緻」の人数まで。2パイロスで倍）。"
    },

    // Electrification (Stannum)
    {
        name: "火花の感知 (Feel the Spark)", id: "ele_spark", category: "electrification", affinity: "stannum", cost: 1, activation: "なし",
        pool: "機知 + 科学", action: null, prerequisite: null,
        summary: "電気源を感知する。",
        description: "200ヤード以内の電気源（感電する強さ）を感知する。または特定の物体に電気が通っているか調べる。"
    },
    {
        name: "通電 (Jolt)", id: "ele_jolt", category: "electrification", affinity: "stannum", cost: 1, activation: "なし/1-2パイロス",
        pool: null, action: null, prerequisite: null,
        summary: "触れた電気機器を動かす。",
        description: "触れた電気機器を自分のエネルギーで動かす。"
    },
    {
        name: "絶縁 (Insulator)", id: "ele_insulator", category: "electrification", affinity: "stannum", cost: 2, activation: "なし",
        pool: "アゾット + 耐久力 (抵抗は決意)", action: "反射的", prerequisite: null,
        summary: "電気に対するアーマーを得る。",
        description: "触れた対象を電気から保護する。成功数1につき1点の電気に対するアーマーを得る。"
    },
    {
        name: "電撃 (Shock)", id: "ele_shock", category: "electrification", affinity: "stannum", cost: 2, activation: "1パイロス",
        pool: "アゾット + 耐久力", action: "反射的", prerequisite: null,
        summary: "触れている相手に電気ショックを与える。",
        description: "触れている相手に電気ショックを与える（バッシングダメージ）。成功数=ダメージ。"
    },
    {
        name: "放電 (Arc)", id: "ele_arc", category: "electrification", affinity: "stannum", cost: 3, activation: "1パイロス",
        pool: null, action: null, prerequisite: "電撃(●●)",
        summary: "遠距離へ電撃を放つ。",
        description: "遠距離（敏捷性 x 20ヤード）へ電撃を放つ。ほとんどのアーマーを無視する。"
    },
    {
        name: "発電 (Generator)", id: "ele_generator", category: "electrification", affinity: "stannum", cost: 3, activation: "1または2パイロス",
        pool: null, action: null, prerequisite: "通電(●)",
        summary: "触れずに機器を動かす。",
        description: "「通電」と同じだが、触れずに視界内（200ヤード以内）の機器を動かせる。"
    },
    {
        name: "ブラックアウト (Blackout)", id: "ele_blackout", category: "electrification", affinity: "stannum", cost: 4, activation: "1パイロス",
        pool: null, action: null, prerequisite: null,
        summary: "周囲の電子機器を破壊する。",
        description: "半径1ヤード（アゾットのドットが増えるごとに倍）以内の電子機器をEMPで破壊する。"
    },
    {
        name: "制御 (Regulator)", id: "ele_regulator", category: "electrification", affinity: "stannum", cost: 4, activation: "1パイロス",
        pool: null, action: null, prerequisite: "発電(●●●)",
        summary: "遠距離の電子機器を制御する。",
        description: "遠距離の電子機器のON/OFFや動作を制御する。"
    },
    {
        name: "神聖なる雷 (Divine Lightning)", id: "ele_divine", category: "electrification", affinity: "stannum", cost: 5, activation: "1パイロス",
        pool: "アゾット + 耐久力", action: null, prerequisite: "放電(●●●)",
        summary: "強力な電撃攻撃。",
        description: "「電撃」や「放電」の強化版。Arc版は成功数が致死ダメージになる。Shock版は範囲攻撃（半径1ヤード〜）。追加パイロスでダメージ種別を格上げ可能。"
    },
    {
        name: "雷撃療法 (Lightning Therapy)", id: "ele_therapy", category: "electrification", affinity: "stannum", cost: 5, activation: "1+パイロス",
        pool: null, action: null, prerequisite: null,
        summary: "電気を使って他のプロメシアンを回復させる。",
        description: "他のプロメシアンに触れて回復させる。1パイロスにつき、1A/1Lまたは2Bを回復。"
    },

    // Mesmerism (Aurum)
    {
        name: "凝視 (Fixed Stare)", id: "mes_stare", category: "mesmerism", affinity: "aurum", cost: 1, activation: "1パイロス",
        pool: "威厳 + 威圧 + アゾット - 決意", action: "即時", prerequisite: null,
        summary: "視線を合わせている間、相手を麻痺させる。",
        description: "視線を合わせている間、相手を麻痺させる。相手は動くことも話すこともできないが、感覚は働く。"
    },
    {
        name: "逃走本能 (Flight Instinct)", id: "mes_flight", category: "mesmerism", affinity: "aurum", cost: 1, activation: "1パイロス",
        pool: "威厳 + 動物使い + アゾット - 決意", action: "即時", prerequisite: null,
        summary: "動物に恐怖を植え付け、逃げ出させる。",
        description: "動物に恐怖を植え付け、逃げ出させる。"
    },
    {
        name: "火を運ぶ者 (Firebringer)", id: "mes_firebringer", category: "mesmerism", affinity: "aurum", cost: 2, activation: "1パイロス",
        pool: "威厳 + 説得 + アゾット - 決意", action: "即時", prerequisite: null,
        summary: "周囲の人々に畏敬の念を抱かせる。",
        description: "周囲の人々に畏敬の念を抱かせる。相手は魅了されたかのようになり、好意的に振る舞う。"
    },
    {
        name: "暗示 (Suggestion)", id: "mes_suggestion", category: "mesmerism", affinity: "aurum", cost: 2, activation: "1パイロス",
        pool: "威厳 + 説得 + アゾット - 決意", action: "即時", prerequisite: null,
        summary: "命令を下し、強制的に実行させる。",
        description: "命令を下し、強制的に実行させる。命令は端的でなければならない。"
    },
    {
        name: "先祖返りの本能 (Atavistic Instincts)", id: "mes_atavistic", category: "mesmerism", affinity: "aurum", cost: 3, activation: "1パイロス",
        pool: "巧緻 + 威圧 + アゾット - 冷静", action: "即時", prerequisite: "逃走本能(●)",
        summary: "「逃走」か「激怒」の本能的反応を引き起こす。",
        description: "人間や超自然的存在に「逃走」か「激怒（攻撃）」の本能的反応を引き起こす。相手は理性的な思考ができなくなる。"
    },
    {
        name: "酒中真あり (In Vino Veritas)", id: "mes_vino", category: "mesmerism", affinity: "aurum", cost: 3, activation: "1パイロス",
        pool: "巧緻 + 知性 + 詐欺 vs 冷静 + アゾット", action: "即時", prerequisite: null,
        summary: "相手を泥酔状態にし、質問に答えさせる。",
        description: "相手を泥酔状態のような被暗示状態にし、質問に正直に答えさせる。"
    },
    {
        name: "ロゴス (Logos)", id: "mes_logos", category: "mesmerism", affinity: "aurum", cost: 4, activation: "なし",
        pool: "知性 + 学問 + アゾット", action: "シーン", prerequisite: null,
        summary: "あらゆる言語を理解し話すことができる。",
        description: "シーンの間、あらゆる言語を理解し、話すことができる（万国共通語の理解）。暗号解読にも使える。"
    },
    {
        name: "レテの水 (Waters of Lethe)", id: "mes_lethe", category: "mesmerism", affinity: "aurum", cost: 4, activation: "1パイロス",
        pool: "機知 + 詐欺 + アゾット - 決意", action: "即時", prerequisite: "凝視(●)",
        summary: "記憶を消去または改変する。",
        description: "特定の人、場所、物、出来事に関する記憶を消去または改変する。成功数に応じて、どれくらい前の記憶までさかのぼれるかが決まる。"
    },
    {
        name: "空想の友人 (Imaginal Friend)", id: "mes_imaginal", category: "mesmerism", affinity: "aurum", cost: 5, activation: "1パイロス",
        pool: "機知 + 共感 + アゾット", action: "即時", prerequisite: null,
        summary: "物体に疑似生命と人格を与える。",
        description: "物体に自分の一部の意識を投影し、一時的な疑似生命（人格）を与える。スパイや話し相手になる。"
    },
    {
        name: "ピグマリオンの愛撫 (Pygmalion’s Caress)", id: "mes_pygmalion", category: "mesmerism", affinity: "aurum", cost: 5, activation: "2パイロス",
        pool: "巧緻 + 説得 + アゾット - 決意", action: "延長", prerequisite: "レテの水(●●●●)",
        summary: "偽の人格と記憶を植え付ける。",
        description: "ターゲットに偽の人格と記憶を植え付け、別人のように信じ込ませる。永続的な洗脳。"
    },

    // Metamorphosis (Cuprum)
    {
        name: "メデューサの仮面 (Mask of Medusa)", id: "met_medusa", category: "metamorphosis", affinity: "cuprum", cost: 1, activation: "なし",
        pool: "耐久力 + 威圧", action: "即時", prerequisite: null,
        summary: "恐ろしい形相に変化する。",
        description: "恐ろしい形相に変化する。目撃者は恐怖判定を行う。威圧や恐怖を与えるロールにボーナス。"
    },
    {
        name: "天性の武器 (Natural Weaponry)", id: "met_weapon", category: "metamorphosis", affinity: "cuprum", cost: 1, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: null,
        summary: "爪や牙を生やす。",
        description: "爪や牙を生やす。これらは致死ダメージ（L）を与える武器として扱われる（ダメージ修正+1）。"
    },
    {
        name: "テテュスの祝福 (Blessing of Tethys)", id: "met_tethys", category: "metamorphosis", affinity: "cuprum", cost: 2, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "水中呼吸を可能にする。",
        description: "肺を変化させ、水中呼吸を可能にする。水圧の影響を受けず、水中での行動ペナルティも無視する。"
    },
    {
        name: "予備臓器 (Redundant Organ)", id: "met_organ", category: "metamorphosis", affinity: "cuprum", cost: 2, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "予備の臓器や部位を作る。",
        description: "予備の臓器や部位を作る。特定部位ねらいの攻撃に対する防御値や、臓器損傷によるペナルティを無効化できる。"
    },
    {
        name: "プロクルステスの肉体 (Procrustean Shape)", id: "met_procrustean", category: "metamorphosis", affinity: "cuprum", cost: 3, activation: "なし",
        pool: "決意 + 医学", action: "即時", prerequisite: null,
        summary: "手足を伸ばしたり、身体を変形させる。",
        description: "手足を伸ばしたり（長い腕、長い脚）、身体を柔らかくして隙間を抜けたり（軟体）、衝撃を吸収（ゴムの体）したりする。"
    },
    {
        name: "バーゲストの変身 (Shape of the Barghest)", id: "met_barghest", category: "metamorphosis", affinity: "cuprum", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: "天性の武器(●)",
        summary: "巨大な犬のような姿に変身する。",
        description: "巨大な犬のような姿（バーゲスト）に変身する。防御値は失われるが、身体能力が向上する。"
    },
    {
        name: "プロテウスの装い (Guise of Proteus)", id: "met_proteus", category: "metamorphosis", affinity: "cuprum", cost: 4, activation: "1パイロス",
        pool: "アゾット + 機知", action: "即時", prerequisite: "プロクルステスの肉体(●●●)",
        summary: "無生物に変身する。",
        description: "自分のサイズ±2以内の無生物（単純な構造のもの）に変身する。質量は変わらない。"
    },
    {
        name: "ホムンクルス (Homunculus)", id: "met_homunculus", category: "metamorphosis", affinity: "cuprum", cost: 4, activation: "1パイロス + サイズ分",
        pool: "知性 + 医学 (またはオカルト)", action: "儀式", prerequisite: null,
        summary: "自分の一部を分離させ、ホムンクルスを作る。",
        description: "腹部から自分の一部を分離させ、ホムンクルスを作る。ホムンクルスは独立して行動し、術者と感覚を共有する。"
    },
    {
        name: "キマイラ (Chimera)", id: "met_chimera", category: "metamorphosis", affinity: "cuprum", cost: 5, activation: "1パイロス",
        pool: "知性 + 耐久力", action: "即時", prerequisite: "プロクルステスの肉体(●●●)",
        summary: "他の生物の姿をコピーする。",
        description: "触れたことのある動物や生物の「完全なコピー」に変身する。その生物の特徴的な能力（飛行、毒など）も模倣できる。"
    },
    {
        name: "難攻不落の要塞 (Unassailable Fortress)", id: "met_fortress", category: "metamorphosis", affinity: "cuprum", cost: 5, activation: "1パイロス",
        pool: "アゾット + 耐久力", action: "反射的", prerequisite: null,
        summary: "皮膚を極度に硬化させる。",
        description: "1シーンの間、皮膚を極度に硬化させる。成功数1につき1アーマーを得る。外見は明らかに変化する。"
    },

    // Sensorium (Cuprum)
    {
        name: "猟犬の鼻 (Bloodhound’s Nose)", id: "sen_nose", category: "sensorium", affinity: "cuprum", cost: 1, activation: "なし",
        pool: "機知 + サバイバル", action: "即時", prerequisite: null,
        summary: "嗅覚による追跡が可能になる。",
        description: "嗅覚による追跡（延長アクション）が可能になる。不意打ちに対する反応ロールに+2ダイス。"
    },
    {
        name: "利き酒 (Discriminating Tongue)", id: "sen_tongue", category: "sensorium", affinity: "cuprum", cost: 1, activation: "なし",
        pool: "機知 + サバイバル", action: "反射的", prerequisite: null,
        summary: "舐めた物質の成分を特定する。",
        description: "舐めた物質の成分を特定する。毒物や薬物の検知に役立つ。"
    },
    {
        name: "鋭敏な耳 (Sensitive Ears)", id: "sen_ears", category: "sensorium", affinity: "cuprum", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "超音波や低周波を聞き取る。",
        description: "超音波や低周波を聞き取る。聴覚判定+2ダイス。"
    },
    {
        name: "翻訳家の目 (Translator’s Eye)", id: "sen_eye", category: "sensorium", affinity: "cuprum", cost: 1, activation: "なし",
        pool: "知性 + 学術", action: "延長 (1-15成功)", prerequisite: null,
        summary: "書かれたシンボルの意味を理解する。",
        description: "書かれたシンボルの意味を理解する。言語そのものではなく「意味」を解読する。"
    },
    {
        name: "オーラ視 (Aura Sight)", id: "sen_aura", category: "sensorium", affinity: "cuprum", cost: 2, activation: "なし",
        pool: "知性 + 冷静 + 共感", action: "即時", prerequisite: null,
        summary: "感情や超自然的状態を色として見る。",
        description: "対象の感情や超自然的状態を色として見る。嘘を見抜いたり、超自然的な存在を識別したりできる。"
    },
    {
        name: "暗視 (Nightsight)", id: "sen_night", category: "sensorium", affinity: "cuprum", cost: 2, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "完全な暗闇でも見える。",
        description: "完全な暗闇でも白黒で見える。強い光には弱くなる。"
    },
    {
        name: "霊視 (Ephemeral Gaze)", id: "sen_gaze", category: "sensorium", affinity: "cuprum", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: "オーラ視(●●)",
        summary: "霊的な存在や物体を見る。",
        description: "「黄昏 (Twilight)」にある霊的な存在や物体を見る。"
    },
    {
        name: "熱感知 (Firesight)", id: "sen_fire", category: "sensorium", affinity: "cuprum", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: "暗視(●●)",
        summary: "熱源を見る。",
        description: "赤外線視覚。熱源を見る。暗闇でも熱があるものは見える。"
    },
    {
        name: "全方位視界 (Circle of Eyes)", id: "sen_circle", category: "sensorium", affinity: "cuprum", cost: 4, activation: "なし",
        pool: "機知 + アゾット", action: "即時", prerequisite: null,
        summary: "360度の視界を得る。",
        description: "360度の視界を得る。背後からの攻撃にも防御値適用可。防御値+1。"
    },
    {
        name: "感覚鋭敏化 (Rarefied Senses)", id: "sen_rare", category: "sensorium", affinity: "cuprum", cost: 4, activation: "なし",
        pool: null, action: "即時", prerequisite: null,
        summary: "全知覚ロールの失敗をリロールできる。",
        description: "全知覚ロールが「常套手段 (Rote Action)」となり、失敗ダイスをリロールできる。"
    },
    {
        name: "透視 (Clairvoyant Senses)", id: "sen_clairvoyant", category: "sensorium", affinity: "cuprum", cost: 5, activation: "1パイロス",
        pool: "アゾット + 捜査", action: "即時", prerequisite: "全方位視界(●●●●)",
        summary: "遠距離から対象の感覚を共有する。",
        description: "対象の一部（髪、爪など）を持っていれば、遠距離から対象の感覚を共有できる。"
    },
    {
        name: "透過視 (Piercing Sight)", id: "sen_piercing", category: "sensorium", affinity: "cuprum", cost: 5, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "物体を透かして見る。",
        description: "20ヤード以内の物体を透かして見る（X線視覚）。鉛以外なら中身や壁の裏を見ることができる。"
    },

    // Vitality (Ferrum)
    {
        name: "タロスの拳 (Fist of Talos)", id: "vit_talos", category: "vitality", affinity: "ferrum", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "物体への攻撃力を高める。",
        description: "次のターン、物体への攻撃で「耐久力」分の耐久力を無視する。"
    },
    {
        name: "怪力 (Might)", id: "vit_might", category: "vitality", affinity: "ferrum", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "筋力を一時的に強化する。",
        description: "シーンの間、「筋力」にレベル分のボーナスを得る（最大+5）。"
    },
    {
        name: "アトラスの肩 (Shoulders of Atlas)", id: "vit_atlas", category: "vitality", affinity: "ferrum", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "持ち上げる力を倍増させる。",
        description: "「持ち上げる」際の筋力を2倍として扱う。"
    },
    {
        name: "破城槌 (Battering Ram)", id: "vit_battering", category: "vitality", affinity: "ferrum", cost: 2, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: "タロスの拳(●)",
        summary: "体当たり攻撃を行う。",
        description: "全身で体当たりする。「タロスの拳」と同様だが、防御値ペナルティなしで即座に攻撃可。"
    },
    {
        name: "殴打 (Bludgeon)", id: "vit_bludgeon", category: "vitality", affinity: "ferrum", cost: 2, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: null,
        summary: "相手をスタンさせる。",
        description: "生きている相手への攻撃時、ダメージを与えれば相手をスタンさせる。"
    },
    {
        name: "跳躍 (Vault)", id: "vit_vault", category: "vitality", affinity: "ferrum", cost: 2, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: null,
        summary: "跳躍力を強化する。",
        description: "助走付きジャンプの際、筋力を2倍、飛距離を3倍にする。"
    },
    {
        name: "タイタンの投擲 (Titan’s Throw)", id: "vit_titan_throw", category: "vitality", affinity: "ferrum", cost: 3, activation: "なし",
        pool: "筋力 + 運動", action: "即時", prerequisite: "アトラスの肩(●)",
        summary: "重い物体を投擲する。",
        description: "「アトラスの肩」で持ち上げた重い物体を投擲可能にする。"
    },
    {
        name: "轟音の拍手 (Thunderclap Blow)", id: "vit_thunder", category: "vitality", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: "アゾット + 筋力", action: "即時", prerequisite: "殴打(●●)",
        summary: "衝撃波を生み出す。",
        description: "手を打ち鳴らし衝撃波を生む。ガラスを割る、聴覚を奪う、転倒させる。"
    },
    {
        name: "ヒュペリオンの飛翔 (Hyperion’s Flight)", id: "vit_hyperion", category: "vitality", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: "跳躍(●●)",
        summary: "跳躍距離を大幅に伸ばす。",
        description: "垂直跳び・立ち幅跳びの距離単位をフィートからヤードにする（3倍）。"
    },
    {
        name: "暴れ牛 (Rampage)", id: "vit_rampage", category: "vitality", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: "破城槌(●●)",
        summary: "物体への突進攻撃。",
        description: "物体への攻撃時、「耐久力 x 2」の耐久力を無視する。"
    },
    {
        name: "タルタロスの門を叩く (Striking the Gates of Tartarus)", id: "vit_tartarus", category: "vitality", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: "筋力 + 運動", action: "即時", prerequisite: null,
        summary: "地震を起こし、転倒させる。",
        description: "地面を叩いて局所的な地震を起こす。アゾット・ヤード内の全員に転倒判定を行わせる。"
    },
    {
        name: "窓外投擲 (Defenestrating Blow)", id: "vit_defenestrating", category: "vitality", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: "筋力 + 喧嘩", action: "反射的 (防御値放棄)", prerequisite: "怪力(●●)",
        summary: "攻撃で相手を吹き飛ばす。",
        description: "攻撃命中時、相手にノックダウン判定を行わせる。失敗するとダメージ1点につき1ヤード吹き飛ばす。"
    },
    {
        name: "タイタンの活力 (Titanic Vigor)", id: "vit_titanic_vigor", category: "vitality", affinity: "ferrum", cost: 3, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: "アトラスの肩(●)",
        summary: "持ち上げる力を3倍にする。",
        description: "「持ち上げる」際の筋力を3倍にする。"
    },
    {
        name: "サイクロプスの怒り (Cyclopean Rage)", id: "vit_cyclops", category: "vitality", affinity: "ferrum", cost: 4, activation: "2パイロス",
        pool: "筋力 + 喧嘩", action: "即時", prerequisite: "タルタロスの門を叩く(●●●)",
        summary: "広範囲の地震を起こす。",
        description: "「タルタロスの門」の強化版。範囲が「アゾット x 20」ヤード。"
    },
    {
        name: "麻痺の一撃 (Stupefying Blow)", id: "vit_stupefying", category: "vitality", affinity: "ferrum", cost: 4, activation: "1パイロス",
        pool: "筋力 + 喧嘩", action: "反射的", prerequisite: "窓外投擲(●●●)",
        summary: "相手を気絶させる。",
        description: "素手攻撃でダメージを与えると、相手に気絶判定（「耐久力+運動」）を行わせる。成功しても1ターンスタン。"
    },
    {
        name: "粉砕撃 (Pulverizing Blow)", id: "vit_pulverizing", category: "vitality", affinity: "ferrum", cost: 5, activation: "なし",
        pool: "筋力 + 喧嘩", action: "即時", prerequisite: "怪力(●●●), 麻痺の一撃(●●●●)",
        summary: "素手攻撃で致死ダメージを与える。",
        description: "「怪力」使用中の素手攻撃で、任意で致死ダメージを与えられるようになる。"
    },
    {
        name: "神々の武器 (Weapon of the Gods)", id: "vit_gods", category: "vitality", affinity: "ferrum", cost: 5, activation: "1パイロス",
        pool: null, action: "反射的", prerequisite: "タイタンの活力(●●●)",
        summary: "巨大な物体を投擲武器として使う。",
        description: "「タイタンの活力」で持ち上げた物体を投擲可能にする。"
    },
    {
        name: "ヘカトンケイルの激怒 (The Wrath of the Hecatonchire)", id: "vit_hecatonchire", category: "vitality", affinity: "ferrum", cost: 5, activation: "3パイロス",
        pool: "筋力 + 喧嘩", action: "即時", prerequisite: "サイクロプスの怒り(●●●●)",
        summary: "超広範囲の地震を起こす。",
        description: "「サイクロプスの怒り」のさらに強化版。範囲「アゾット x 100」ヤード。転倒判定に-3ペナルティ。"
    },

    // Vulcanus (Mercurius)
    {
        name: "焼印 (Firebrand)", id: "vul_firebrand", category: "vulcanus", affinity: "mercurius", cost: 1, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "対象に印を刻み、遠隔作用可能にする。",
        description: "指先で物体や生物に触れ、印を刻む。印をつけた対象は特定のトランスミューテーションの遠隔対象にできる。"
    },
    {
        name: "フラックス感知 (Sense Flux)", id: "vul_flux", category: "vulcanus", affinity: "mercurius", cost: 1, activation: "なし",
        pool: "機知 + オカルト", action: "即時", prerequisite: null,
        summary: "フラックスやパンドランを感知する。",
        description: "フラックス（歪み）の存在や、パンドラン、フラックスの使用を感知する。"
    },
    {
        name: "パイロス感知 (Sense Pyros)", id: "vul_pyros", category: "vulcanus", affinity: "mercurius", cost: 1, activation: "なし",
        pool: "機知 + オカルト", action: "即時", prerequisite: null,
        summary: "パイロスやアゾットを感知する。",
        description: "パイロスやアゾットの源、使用を感知する。他のプロメシアンを見つけるのにも使える。"
    },
    {
        name: "電気ショック充填 (Electroshock Recharge)", id: "vul_electro", category: "vulcanus", affinity: "mercurius", cost: 2, activation: "なし",
        pool: null, action: "反射的", prerequisite: null,
        summary: "感電でパイロスを回復する。",
        description: "感電することでダメージを回復する（代わりにパイロスを回復）。"
    },
    {
        name: "パイロスの共有 (Share Pyros)", id: "vul_share", category: "vulcanus", affinity: "mercurius", cost: 2, activation: "1パイロス/点",
        pool: null, action: "即時", prerequisite: null,
        summary: "他のプロメシアンにパイロスを与える。",
        description: "触れた他のプロメシアンに自分のパイロスを与える。"
    },
    {
        name: "火に触れたものの巧緻 (Animate Firetouched)", id: "vul_animate", category: "vulcanus", affinity: "mercurius", cost: 3, activation: "1パイロス",
        pool: "アゾット + 科学", action: "即時", prerequisite: "焼印(●)",
        summary: "焼印をつけた物体を巧緻する。",
        description: "「焼印」をつけた物体（サイズはアゾット以下）をテレキネシスで巧緻する。"
    },
    {
        name: "炎の掌握 (Fire Grasp)", id: "vul_grasp", category: "vulcanus", affinity: "mercurius", cost: 3, activation: "1パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "手を炎で包み、触れた相手を焼く。",
        description: "手を炎で包む。触れると2点の致死ダメージ（プロメシアンにはアグラベイテッド）を与える。"
    },
    {
        name: "意志の坩堝 (Crucible of the Will)", id: "vul_crucible", category: "vulcanus", affinity: "mercurius", cost: 4, activation: "2パイロス",
        pool: null, action: "即時", prerequisite: null,
        summary: "パイロスを意志力に変換する。",
        description: "2パイロスを1意志力ポイントに変換する。"
    },
    {
        name: "パイロス奪取 (Steal Pyros)", id: "vul_steal", category: "vulcanus", affinity: "mercurius", cost: 4, activation: "1パイロス",
        pool: "筋力 + 威厳 + 格闘 vs 決意 + アゾット", action: "対抗（反射的）", prerequisite: null,
        summary: "触れたプロメシアンからパイロスを奪う。",
        description: "触れたプロメシアンから、成功数分のパイロスを奪う。"
    },
    {
        name: "パイロス吸引 (Drain Pyros)", id: "vul_drain", category: "vulcanus", affinity: "mercurius", cost: 5, activation: "1パイロス",
        pool: "敏捷性 + 威厳 + 格闘 vs 決意 + アゾット", action: "即時", prerequisite: "パイロス奪取(●●●●)",
        summary: "遠距離からパイロスを奪う。",
        description: "「パイロス奪取」と同じだが、20ヤードの距離から実行可能。"
    },
    {
        name: "フロギストン昇華 (Sublimate Phlogiston)", id: "vul_sublimate", category: "vulcanus", affinity: "mercurius", cost: 5, activation: "なし",
        pool: "アゾット + 耐久力", action: "即時", prerequisite: null,
        summary: "火炎ダメージを吸収し、パイロスに変える。",
        description: "火によるダメージを受けた際、成功数分の火炎ダメージを無効化し、その分をパイロスとして吸収する。"
    }
];

const lineangesData = [
    {
        name: "フランケンシュタイン (Frankenstein)",
        element: "火 (Pyros)",
        humour: "胆汁 (Choleric)",
        bestowment: "不浄なる怪力 (Unholy Strength)",
        bestowment_effect: "【筋力】ロールに9アゲインを適用。1パイロス消費で【筋力】ロールを作り直せる。",
        disquiet: "猜疑心、嫉妬、派閥争い。コミュニティが互いに足を引っ張り合う。",
        wasteland: "終わらない嵐、静電気、電子機器の故障、EMP。",
        summary: "最も古き血統。彼らは死体のパッチワークであり、雷と火によって命を吹き込まれる。その創造は暴力と苦痛に満ちており、彼らはしばしば強力な力と、制御しがたい怒りを内に秘めている。"
    },
    {
        name: "ガラテア (Galatea)",
        element: "空気 (Air)",
        humour: "多血 (Sanguine)",
        bestowment: "美しき魅力 (Mesmerizing Appearance)",
        bestowment_effect: "【威厳】および【巧緻】ロールに9アゲインを適用。1パイロス消費で社会的ロールを作り直せる。",
        disquiet: "劣等感、性的恥辱、自己嫌悪。欲望を抑圧し、それをプロメシアンのせいにする。",
        wasteland: "風が止む、異臭、距離感や形状の歪み、気圧異常。",
        summary: "美しき死体から作られる、あるいは美しい石像に命を吹き込まれるようにして生まれる。彼らは一見すると完璧で、魅力的だが、その美しさはどこか不気味で、人工的だ。"
    },
    {
        name: "オシリス (Osiris)",
        element: "水 (Water)",
        humour: "粘液 (Phlegmatic)",
        bestowment: "蘇生 (Revivification)",
        bestowment_effect: "死亡した人間を蘇生させる儀式を行える（コスト大）。自身の治癒ロールに9アゲイン。",
        disquiet: "極端な感情的二極化。狂信的な愛好から盲目的な憎悪へ。",
        wasteland: "水が油っぽくなる、干ばつ、腐敗臭、水源の汚染。",
        summary: "水に浸され、冷たく、感情を抑圧した王族のような威厳を持つプロメシアン。彼らは死後の世界、冥界に近い存在であり、しばしば死体や霊について深い理解を持つ。"
    },
    {
        name: "タムズ (Tammuz)",
        element: "土 (Earth)",
        humour: "憂鬱 (Melancholic)",
        bestowment: "不屈の活力 (Inexhaustible Vitality)",
        bestowment_effect: "【耐久力】ロールに9アゲイン。1パイロス消費で傷によるペナルティを無視。",
        disquiet: "執着と研究。プロメシアンを捕獲し、実験対象として管理しようとする。",
        wasteland: "建造物の劣化、地盤沈下、陥没穴、砂礫化。",
        summary: "泥と土、そして死体を埋葬することで作られる労働者たち。彼らは頑強で、疲れを知らず、ただ命令に従うために作られたかのように見える。"
    },
    {
        name: "ウルガン (Ulgan)",
        element: "霊 (Spirit)",
        humour: "外部 (Ectoplasm)",
        bestowment: "霊的知覚 (Ephemeral Sight)",
        bestowment_effect: "いつでも霊を見ることができる。1パイロス消費で霊に触れ、攻撃することができる。",
        disquiet: "解離と狂気。霊的現象への過敏化、あるいは現実感の喪失。",
        wasteland: "幻聴、霊界との境界の希薄化、精霊の侵入、神隠し。",
        summary: "シャーマニズムの儀式によって、悪霊によって引き裂かれた肉体を繋ぎ合わせることで生まれる。彼らは物質界と霊界の狭間に存在し、常に霊たちの囁き声に悩まされている。"
    }
];

const refinementsData = [
    { name: "アウルム (Aurum)", role: "ミミック", affinities: ["ディセプション", "メスメリズム"], id: "aurum", summary: "人間社会に溶け込み、人間を模倣することで人間性を学ぶ道。彼らは社会の中で働き、友人を作り、できる限り人間として振る舞おうとする。" },
    { name: "クプルム (Cuprum)", role: "パリア", affinities: ["メタモルフォシス", "センソリウム"], id: "cuprum", summary: "孤独と隠遁の道。彼らは人間から距離を置き、自然の中や荒野で自己の内面を見つめることで不穏をコントロールしようとする。" },
    { name: "フェルム (Ferrum)", role: "タイタン", affinities: ["コルポレウム", "ヴァイタリティ"], id: "ferrum", summary: "肉体の鍛錬と闘争の道。彼らは自己の肉体を武器として磨き上げ、戦いの中で自己の限界を知ることで成長する。" },
    { name: "メルクリウス (Mercurius)", role: "オフィディアン", affinities: ["アルケミクス", "ウルカヌス"], id: "mercurius", summary: "内なる火、パイロスの研究に没頭する道。彼らはマッドサイエンティストやオカルティストのように、プロメシアンの生理機能や超自然的な力の秘密を探求する。" },
    { name: "スタヌム (Stannum)", role: "フューリー", affinities: ["ディスクワイエティズム", "エレクトリフィケーション"], id: "stannum", summary: "怒りと復讐の道。彼らは不穏と拒絶に対する怒りを原動力とし、それを敵に向けることでコントロールしようとする。" }
];

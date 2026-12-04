/**
 * 中文课程内容层：教大家学中文的系列教程。
 *
 * 与 guides.ts 一样是写死的静态内容——教程要的是准确、可照抄的例句，
 * 不是从词库随机生成。词条、拼音、例句属于「学习内容」，按 en.ts 的约定
 * 不进语言包；只有界面文案走 i18n 的 course 命名空间。
 *
 * 讲解类字段用 Localized（en / zh），页面按当前界面语言选，其它语言回退英文。
 * 每个词配 3 个常用例句。
 */

export interface Localized {
  en: string
  zh: string
}

export interface CourseQuote {
  /** 引用原文，照抄不改 */
  text: string
  author: string
  url: string
  context: Localized
}

export interface CourseSentence {
  text: string
  pinyin: string
  meaning: Localized
}

export interface CourseWord {
  word: string
  pinyin: string
  meaning: Localized
  /** 3 个常用例句，由浅入深 / 不同语境 */
  sentences: CourseSentence[]
  /** 用法/语域提示：口语、正式场合能不能用、文化背景 */
  note: Localized
  quote?: CourseQuote
}

export interface Course {
  slug: string
  /** 发布日（ISO），用于「今日课程」展示 */
  date: string
  /** 场景主题（内容层字段，按约定不进语言包） */
  theme: Localized
  level: 'beginner' | 'intermediate' | 'advanced'
  title: Localized
  description: Localized
  goal: Localized
  words: CourseWord[]
}

export const COURSES: Course[] = [
  {
    slug: '10-everyday-chinese-words',
    date: '2026-11-10',
    theme: { en: 'Attitude & feelings', zh: '态度与情绪' },
    level: 'beginner',
    title: {
      en: '10 Everyday Chinese Words (With Real Sentences)',
      zh: '10 个常用中文词（附真实例句）',
    },
    description: {
      en: 'Ten high-frequency spoken Chinese words, each with pinyin, three sentences people actually say, and the context you need to use it without sounding odd.',
      zh: '十个高频中文口语词，每个都配拼音、三句真正会用到的例句，以及避免用错场景的语域说明。',
    },
    goal: {
      en: "Today's goal: learn 10 everyday words, each with three sentences you can use right away.",
      zh: '今日目标：学会 10 个常用词，每个都配三句能直接拿去用的句子。',
    },
    words: [
      {
        word: '牛逼',
        pinyin: 'niú bī',
        meaning: { en: 'awesome, badass, insanely good', zh: '太强了、厉害（口语）' },
        sentences: [
          {
            text: '这也太牛逼了！',
            pinyin: 'Zhè yě tài niú bī le!',
            meaning: { en: "That's insanely impressive!", zh: '夸人或事物特别厉害，语气很兴奋。' },
          },
          {
            text: '他一个人把项目做完了，太牛逼了。',
            pinyin: 'Tā yí ge rén bǎ xiàngmù zuò wán le, tài niú bī le.',
            meaning: { en: 'He finished the whole project by himself — legendary.', zh: '夸别人独自做成了一件难事。' },
          },
          {
            text: '这操作，牛逼啊！',
            pinyin: 'Zhè cāozuò, niú bī a!',
            meaning: { en: 'That move was insane!', zh: '网络、游戏里夸操作，句尾「啊」很常见。' },
          },
        ],
        note: {
          en: 'Slang, mildly vulgar in its literal wording, but used purely as high praise. Perfect with friends, never in formal writing, with elders, at school or at work. The safe alternative is 厉害.',
          zh: '网络和口语俚语，字面较粗，实际只表示「太强了」。朋友之间随便用；正式场合、对长辈、职场、书面语都别用。想安全一点就说「厉害」。',
        },
        quote: {
          text: 'Chinese 𝕏 is 牛逼',
          author: '@elonmusk',
          url: 'https://x.com/elonmusk/status/2119629310969467053?a=ELXxT5FR5GdIrYB6UCo&s=20',
          context: {
            en: 'Elon Musk posted this on X on 9 Nov 2026 — a fresh, real example of the word being used as pure praise.',
            zh: '马斯克 2026 年 11 月 9 日在 X 上发了这句——一个非常新鲜的真实用例，正是「夸得很用力」的用法。',
          },
        },
      },
      {
        word: '厉害',
        pinyin: 'lì hai',
        meaning: { en: 'impressive, highly skilled', zh: '厉害、有本事' },
        sentences: [
          {
            text: '你中文说得真厉害！',
            pinyin: 'Nǐ Zhōngwén shuō de zhēn lìhai!',
            meaning: { en: 'Your Chinese is really impressive!', zh: '夸别人能力强，最常用、最安全的一句。' },
          },
          {
            text: '这道菜做得太厉害了。',
            pinyin: 'Zhè dào cài zuò de tài lìhai le.',
            meaning: { en: 'This dish is incredibly well made.', zh: '也能夸东西做得好，不只夸人。' },
          },
          {
            text: '厉害了，这么快就学会了！',
            pinyin: 'Lìhai le, zhème kuài jiù xuéhuì le!',
            meaning: { en: 'Wow, you picked that up so fast!', zh: '「厉害了」是网络上常见的感叹开头。' },
          },
        ],
        note: {
          en: 'Neutral register: safe with anyone, in speech or writing. Use it instead of 牛逼 when the setting is not casual.',
          zh: '中性词，对谁都能说，书面口语都行。场合不够随便时，用它替代「牛逼」。',
        },
      },
      {
        word: '加油',
        pinyin: 'jiā yóu',
        meaning: { en: 'keep going, you got this (literally "add oil")', zh: '加油、打气' },
        sentences: [
          {
            text: '明天考试，加油！',
            pinyin: 'Míngtiān kǎoshì, jiāyóu!',
            meaning: { en: 'You have an exam tomorrow — go for it!', zh: '考试、比赛、朋友低谷时都能用来鼓励。' },
          },
          {
            text: '别放弃，加油！',
            pinyin: 'Bié fàngqì, jiāyóu!',
            meaning: { en: "Don't give up, keep going!", zh: '对方想放弃时打气。' },
          },
          {
            text: '大家加油，快到终点了！',
            pinyin: 'Dàjiā jiāyóu, kuài dào zhōngdiǎn le!',
            meaning: { en: 'Come on everyone, the finish line is close!', zh: '对一群人喊，比赛、团建时常用。' },
          },
        ],
        note: {
          en: 'Literally "add fuel". The calque "add oil" was added to the Oxford English Dictionary in 2018, so you may have seen it before.',
          zh: '字面是「加满油」。英文直译 add oil 在 2018 年被牛津词典收录，你可能已经见过。',
        },
      },
      {
        word: '随便',
        pinyin: 'suí biàn',
        meaning: { en: 'whatever, up to you, no preference', zh: '随便、都行' },
        sentences: [
          {
            text: '吃什么？随便，你定。',
            pinyin: 'Chī shénme? Suíbiàn, nǐ dìng.',
            meaning: { en: 'What shall we eat? Anything, you decide.', zh: '表示不挑、把决定权交给对方。' },
          },
          {
            text: '随便坐，别客气。',
            pinyin: 'Suíbiàn zuò, bié kèqi.',
            meaning: { en: 'Sit wherever you like, make yourself at home.', zh: '招待客人时表示别拘束。' },
          },
          {
            text: '别随便点链接。',
            pinyin: 'Bié suíbiàn diǎn liànjiē.',
            meaning: { en: "Don't click links carelessly.", zh: '「随便」+ 动词＝随意、不经考虑，带提醒语气。' },
          },
        ],
        note: {
          en: 'Casual and friendly among peers. To an elder, a client or your boss it can sound dismissive — say 您决定 ("you decide") instead.',
          zh: '同辈之间很自然；对长辈、客户、上级说可能显得敷衍，换成「您决定」更礼貌。',
        },
      },
      {
        word: '没关系',
        pinyin: 'méi guān xi',
        meaning: { en: "no problem, it's fine, don't worry", zh: '没关系、没事' },
        sentences: [
          {
            text: '对不起，我来晚了。——没关系。',
            pinyin: 'Duìbùqǐ, wǒ lái wǎn le. — Méi guānxi.',
            meaning: { en: "Sorry I'm late. — No worries.", zh: '回应道歉最常用的一句。' },
          },
          {
            text: '迟到了也没关系。',
            pinyin: 'Chídào le yě méi guānxi.',
            meaning: { en: "It's fine if you're late.", zh: '表示某件事不要紧。' },
          },
          {
            text: '没带钱？没关系，我请。',
            pinyin: 'Méi dài qián? Méi guānxi, wǒ qǐng.',
            meaning: { en: "No money? No worries, it's on me.", zh: '先安慰，再给出解决办法。' },
          },
        ],
        note: {
          en: 'The standard response to an apology. 没事儿 means the same thing and sounds even more casual.',
          zh: '回应道歉的标准说法。「没事儿」意思一样，更随意。',
        },
      },
      {
        word: '不好意思',
        pinyin: 'bù hǎo yì si',
        meaning: { en: 'excuse me, sorry, a bit embarrassed', zh: '不好意思、抱歉' },
        sentences: [
          {
            text: '不好意思，问一下地铁站在哪儿？',
            pinyin: 'Bù hǎoyìsi, wèn yíxià dìtiězhàn zài nǎr?',
            meaning: { en: 'Excuse me, where is the subway station?', zh: '向陌生人搭话时的开场白。' },
          },
          {
            text: '不好意思，我迟到了。',
            pinyin: 'Bù hǎoyìsi, wǒ chídào le.',
            meaning: { en: "Sorry I'm late.", zh: '轻微道歉，比「对不起」随意。' },
          },
          {
            text: '让您久等，真不好意思。',
            pinyin: 'Ràng nín jiǔ děng, zhēn bù hǎoyìsi.',
            meaning: { en: 'Sorry to have kept you waiting.', zh: '加「您」「真」更客气，适合服务场景或长辈。' },
          },
        ],
        note: {
          en: 'Lighter than 对不起. Covers "excuse me", a small apology, and feeling embarrassed. Very high frequency in daily speech.',
          zh: '比「对不起」轻，既能搭话、轻微道歉，也能表示难为情。日常使用频率极高。',
        },
      },
      {
        word: '靠谱',
        pinyin: 'kào pǔ',
        meaning: { en: 'reliable, dependable, solid', zh: '靠谱、可靠' },
        sentences: [
          {
            text: '他很靠谱，交给他吧。',
            pinyin: 'Tā hěn kàopǔ, jiāo gěi tā ba.',
            meaning: { en: "He's dependable — leave it to him.", zh: '形容一个人或一个方案值得信任。' },
          },
          {
            text: '这个方案不太靠谱。',
            pinyin: 'Zhège fāng’àn bú tài kàopǔ.',
            meaning: { en: "This plan doesn't seem very solid.", zh: '否定式常用来委婉质疑。' },
          },
          {
            text: '找个靠谱的修车店。',
            pinyin: 'Zhǎo ge kàopǔ de xiūchē diàn.',
            meaning: { en: 'Find a trustworthy repair shop.', zh: '也能形容店、产品、信息。' },
          },
        ],
        note: {
          en: 'Originally colloquial, now completely mainstream. Its opposite 不靠谱 (unreliable / sketchy) is just as common.',
          zh: '原本偏口语，现在已是通用词。反义「不靠谱」同样高频。',
        },
      },
      {
        word: '忽悠',
        pinyin: 'hū you',
        meaning: { en: 'to bluff, to pull someone’s leg, to talk someone into something', zh: '忽悠、糊弄' },
        sentences: [
          {
            text: '别忽悠我，真的假的？',
            pinyin: 'Bié hūyou wǒ, zhēn de jiǎ de?',
            meaning: { en: "Don't pull my leg — is that for real?", zh: '觉得对方在夸大、随口一说时，带调侃地反问。' },
          },
          {
            text: '他就被销售忽悠了。',
            pinyin: 'Tā jiù bèi xiāoshòu hūyou le.',
            meaning: { en: 'He got talked into it by the salesperson.', zh: '「被…忽悠了」＝被说动、被套路。' },
          },
          {
            text: '你这数据别是忽悠人的吧？',
            pinyin: 'Nǐ zhè shùjù bié shì hūyou rén de ba?',
            meaning: { en: 'Are these numbers for real, or are you bluffing?', zh: '带怀疑、调侃的反问。' },
          },
        ],
        note: {
          en: 'A northeastern dialect word that went national. Playful, not a formal accusation of fraud — for that you would use 骗.',
          zh: '从东北方言进入普通话，语气带调侃，不是正式指控。真要说「诈骗」得用「骗」。',
        },
      },
      {
        word: '折腾',
        pinyin: 'zhē teng',
        meaning: { en: 'to fuss over, to go through a lot of trouble', zh: '折腾、反复弄' },
        sentences: [
          {
            text: '折腾了一晚上才弄好。',
            pinyin: 'Zhēteng le yì wǎnshang cái nòng hǎo.',
            meaning: { en: 'I fussed with it all night before finally getting it done.', zh: '形容费了很大劲、绕了弯路才做成。' },
          },
          {
            text: '别折腾了，明天再说吧。',
            pinyin: 'Bié zhēteng le, míngtiān zài shuō ba.',
            meaning: { en: 'Stop fussing with it, leave it till tomorrow.', zh: '劝人别再费劲。' },
          },
          {
            text: '搬了三次家，真折腾。',
            pinyin: 'Bān le sān cì jiā, zhēn zhēteng.',
            meaning: { en: 'Moving three times was such a hassle.', zh: '形容过程反复、累人。' },
          },
        ],
        note: {
          en: 'Implies effort that was partly wasted. 别折腾了 means "stop bothering / give it a rest".',
          zh: '暗含「费了冤枉劲」。「别折腾了」＝别再费劲了。',
        },
      },
      {
        word: '淡定',
        pinyin: 'dàn dìng',
        meaning: { en: 'calm, unfazed, chill', zh: '淡定、别慌' },
        sentences: [
          {
            text: '别急，淡定一点。',
            pinyin: 'Bié jí, dàndìng yìdiǎn.',
            meaning: { en: "Don't panic, stay calm.", zh: '劝人冷静、别激动。' },
          },
          {
            text: '他都迟到半小时了还这么淡定。',
            pinyin: 'Tā dōu chídào bàn xiǎoshí le hái zhème dàndìng.',
            meaning: { en: "He's half an hour late and still totally chill.", zh: '常带一点调侃意味。' },
          },
          {
            text: '淡定，问题不大。',
            pinyin: 'Dàndìng, wèntí bú dà.',
            meaning: { en: "Relax, it's no big deal.", zh: '安抚别人的短句。' },
          },
        ],
        note: {
          en: 'An internet-era favourite with a light, slightly teasing tone. 冷静 is the neutral, formal equivalent.',
          zh: '网络时代的高频词，常带轻松调侃。正式中性的说法是「冷静」。',
        },
      },
    ],
  },
  {
    slug: '10-most-common-chinese-words',
    date: '2026-11-11',
    theme: { en: 'Greetings & replies', zh: '问候与应答' },
    level: 'beginner',
    title: {
      en: '10 Most Common Chinese Words in Daily Conversation',
      zh: '日常对话里最高频的 10 个中文词',
    },
    description: {
      en: 'Ten expressions native speakers use dozens of times a day: greetings, thanks, apologies, replies and question openers. Each with pinyin, three real sentences, and the register notes textbooks skip. No overlap with Lesson 1.',
      zh: '母语者每天要说几十遍的十个表达：打招呼、道谢、道歉、应答、开口提问。每个都配拼音、三句真实例句，以及教材很少讲的语域区别。与第 1 课不重复。',
    },
    goal: {
      en: "Today's goal: master 10 high-frequency everyday words, with three sentences each you can use right away.",
      zh: '今日目标：掌握 10 个日常最高频的词，每个配三句能直接拿去用的句子。',
    },
    words: [
      {
        word: '你好',
        pinyin: 'nǐ hǎo',
        meaning: { en: 'hello, hi', zh: '你好、打招呼' },
        sentences: [
          {
            text: '你好，我是小李。',
            pinyin: 'Nǐ hǎo, wǒ shì Xiǎo Lǐ.',
            meaning: { en: "Hi, I'm Xiao Li.", zh: '见面自我介绍，最标准的开场。' },
          },
          {
            text: '你好，请问地铁站在哪儿？',
            pinyin: 'Nǐ hǎo, qǐngwèn dìtiězhàn zài nǎr?',
            meaning: { en: "Hello, where's the subway station?", zh: '向陌生人问路，先打招呼再提问更礼貌。' },
          },
          {
            text: '老师，您好！',
            pinyin: 'Lǎoshī, nín hǎo!',
            meaning: { en: 'Hello, teacher!', zh: '「您」是「你」的敬称，对长辈、老师、客户用。' },
          },
        ],
        note: {
          en: 'Literally "you good". Slightly formal: best for first meetings, strangers and shop staff. With friends, people prefer 嗨, 早啊 or just calling your name — saying 你好 to a close friend sounds oddly distant.',
          zh: '字面是「你 + 好」。偏正式，适合第一次见面、陌生人和店员；朋友之间更常说「嗨」「早啊」或直接叫名字，对很熟的人说「你好」反而显得见外。',
        },
      },
      {
        word: '谢谢',
        pinyin: 'xiè xie',
        meaning: { en: 'thank you, thanks', zh: '谢谢、感谢' },
        sentences: [
          {
            text: '谢谢你！',
            pinyin: 'Xièxie nǐ!',
            meaning: { en: 'Thank you!', zh: '最通用的道谢，加「你」点明对象。' },
          },
          {
            text: '太谢谢了，帮大忙了。',
            pinyin: 'Tài xièxie le, bāng dà máng le.',
            meaning: { en: 'Thanks so much, that was a huge help.', zh: '加「太…了」加强语气，对方帮了大忙时说。' },
          },
          {
            text: '谢谢，不用了。',
            pinyin: 'Xièxie, búyòng le.',
            meaning: { en: 'Thanks, but no thanks.', zh: '婉拒时先说谢谢，语气不生硬。' },
          },
        ],
        note: {
          en: "The second 谢 is neutral tone. More formal: 非常感谢. Casual: 谢啦. Unlike English, Chinese doesn't thank people for every small routine favour — over-thanking close friends can make you sound like a stranger.",
          zh: '第二个「谢」读轻声。更正式说「非常感谢」，随口道谢说「谢啦」。中文不像英文那样每件事都道谢，对很熟的人频繁说反而显得生分。',
        },
      },
      {
        word: '不客气',
        pinyin: 'bú kè qi',
        meaning: { en: "you're welcome, no problem", zh: '不客气、别客气' },
        sentences: [
          {
            text: '谢谢！——不客气。',
            pinyin: 'Xièxie! — Bú kèqi.',
            meaning: { en: "Thanks! — You're welcome.", zh: '回应感谢最常用的一句。' },
          },
          {
            text: '不客气，举手之劳。',
            pinyin: 'Bú kèqi, jǔ shǒu zhī láo.',
            meaning: { en: 'No problem, it was nothing.', zh: '「举手之劳」＝小事一桩，很地道的客气话。' },
          },
          {
            text: '不客气，有事再找我。',
            pinyin: 'Bú kèqi, yǒu shì zài zhǎo wǒ.',
            meaning: { en: 'Anytime, just come to me if you need anything.', zh: '帮完忙留个口子，显得热心。' },
          },
        ],
        note: {
          en: 'Literally "don\'t be polite". Safe with anyone, from a shop assistant to your boss. Casual alternatives: 没事儿, 客气啥. Note the tone change on 不 (bú) before a fourth-tone syllable.',
          zh: '字面是「别客气」，对谁都能用，店员、老板、朋友都合适。更随意说「没事儿」「客气啥」。注意「不」在去声前变调读 bú。',
        },
      },
      {
        word: '对不起',
        pinyin: 'duì bù qǐ',
        meaning: { en: "sorry, I'm sorry", zh: '对不起、道歉' },
        sentences: [
          {
            text: '对不起，我迟到了。',
            pinyin: 'Duìbùqǐ, wǒ chídào le.',
            meaning: { en: "Sorry I'm late.", zh: '正式、明确的道歉。' },
          },
          {
            text: '对不起，能再说一遍吗？',
            pinyin: 'Duìbùqǐ, néng zài shuō yí biàn ma?',
            meaning: { en: 'Sorry, could you say that again?', zh: '打断别人、请对方重复时的开场。' },
          },
          {
            text: '真对不起，把你的杯子打碎了。',
            pinyin: 'Zhēn duìbùqǐ, bǎ nǐ de bēizi dǎ suì le.',
            meaning: { en: "I'm really sorry, I broke your cup.", zh: '加「真」表示郑重，适合造成实际损失时。' },
          },
        ],
        note: {
          en: 'Heavier than 不好意思 from Lesson 1: use it when you actually did something wrong or caused trouble. For small bumps and interruptions, 不好意思 fits better. The standard reply is 没关系 (also Lesson 1).',
          zh: '比第 1 课的「不好意思」重：真做错事、给别人添了麻烦才用；轻微磕碰、打断别人用「不好意思」更合适。回应道歉用「没关系」（也在第 1 课）。',
        },
      },
      {
        word: '好的',
        pinyin: 'hǎo de',
        meaning: { en: 'okay, sure, got it', zh: '好的、收到' },
        sentences: [
          {
            text: '帮我发一下文件。——好的。',
            pinyin: 'Bāng wǒ fā yíxià wénjiàn. — Hǎo de.',
            meaning: { en: 'Send me the file. — Sure.', zh: '工作里最常见的应答，等于「收到」。' },
          },
          {
            text: '好的，我马上到。',
            pinyin: 'Hǎo de, wǒ mǎshàng dào.',
            meaning: { en: "Okay, I'll be right there.", zh: '答应后补一句具体行动，显得靠谱。' },
          },
          {
            text: '好的好的，知道了。',
            pinyin: 'Hǎo de hǎo de, zhīdào le.',
            meaning: { en: 'Okay okay, got it.', zh: '重复表示连声答应，常带安抚语气。' },
          },
        ],
        note: {
          en: '好 plus the softening particle 的 — politer and warmer than a bare 好. Ubiquitous in WeChat and at work. A bare 好 sounds more like a superior acknowledging a subordinate, or two close friends.',
          zh: '「好」加语气词「的」，比单说「好」更客气、更软，微信和职场里几乎天天用。单说「好」更像上级对下级，或是很熟的朋友之间。',
        },
      },
      {
        word: '请问',
        pinyin: 'qǐng wèn',
        meaning: { en: 'excuse me, may I ask', zh: '请问、礼貌提问的开场' },
        sentences: [
          {
            text: '请问，洗手间在哪儿？',
            pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎr?',
            meaning: { en: "Excuse me, where's the restroom?", zh: '问路、问事的标准开场。' },
          },
          {
            text: '请问您贵姓？',
            pinyin: 'Qǐngwèn nín guì xìng?',
            meaning: { en: 'May I ask your name?', zh: '「贵姓」是问姓名的礼貌说法，配「您」更正式。' },
          },
          {
            text: '请问这个多少钱？',
            pinyin: 'Qǐngwèn zhège duōshao qián?',
            meaning: { en: 'Excuse me, how much is this?', zh: '买东西问价，礼貌又自然。' },
          },
        ],
        note: {
          en: 'Literally "please allow me to ask". Only used before a question — it is not a general "excuse me" for squeezing past someone. Often dropped entirely with people you know.',
          zh: '字面是「请允许我问」，只放在提问前；想挤过去让别人让路，不能只说「请问」，要说「借过」「麻烦一下」。熟人之间通常直接问，省略也不失礼。',
        },
      },
      {
        word: '可以',
        pinyin: 'kě yǐ',
        meaning: { en: 'can, may, okay', zh: '可以、能、行' },
        sentences: [
          {
            text: '可以帮我一下吗？',
            pinyin: 'Kěyǐ bāng wǒ yíxià ma?',
            meaning: { en: 'Could you give me a hand?', zh: '「可以…吗」是请人帮忙最礼貌的句式之一。' },
          },
          {
            text: '这儿可以拍照吗？',
            pinyin: 'Zhèr kěyǐ pāizhào ma?',
            meaning: { en: 'Can I take photos here?', zh: '问规则、问允许不允许。' },
          },
          {
            text: '可以，没问题。',
            pinyin: 'Kěyǐ, méi wèntí.',
            meaning: { en: 'Sure, no problem.', zh: '单独回答表示许可，比「行」稍正式。' },
          },
        ],
        note: {
          en: 'Works both as a question (可以…吗) and as the answer (可以). 行 / 成 are more casual; 能 leans toward ability or physical possibility, 可以 toward permission — though in casual speech natives mix them freely.',
          zh: '既能提问（「可以…吗」）也能当回答（「可以」）。「行」「成」更随意；「能」偏能力或客观条件，「可以」偏许可，日常混用大多也没人计较。',
        },
      },
      {
        word: '不知道',
        pinyin: 'bù zhī dào',
        meaning: { en: "I don't know, no idea", zh: '不知道、不清楚' },
        sentences: [
          {
            text: '我不知道。',
            pinyin: 'Wǒ bù zhīdào.',
            meaning: { en: "I don't know.", zh: '最直接的回答。' },
          },
          {
            text: '这个我也不太清楚。',
            pinyin: 'Zhège wǒ yě bú tài qīngchu.',
            meaning: { en: "I'm not too sure about that either.", zh: '想说得委婉，用「不太清楚」代替。' },
          },
          {
            text: '不知道他今天来不来。',
            pinyin: 'Bù zhīdào tā jīntiān lái bu lái.',
            meaning: { en: "I wonder if he's coming today.", zh: '放句首也可表示「不晓得、说不定」，不一定在回答别人。' },
          },
        ],
        note: {
          en: 'Refers to missing information, not to failing to understand — for that, use 听不懂 / 不懂. In fast speech the middle syllable is often swallowed, sounding close to "bù dao".',
          zh: '指「没有这个信息」，不是「没听懂」；没听懂要说「听不懂」「不懂」。口语快读时中间常吞音，听起来像「不道」。',
        },
      },
      {
        word: '真的',
        pinyin: 'zhēn de',
        meaning: { en: 'really, for real', zh: '真的、确实' },
        sentences: [
          {
            text: '真的吗？',
            pinyin: 'Zhēn de ma?',
            meaning: { en: 'Really?', zh: '表示惊讶或求证，超高频的一句。' },
          },
          {
            text: '这家店真的很好吃。',
            pinyin: 'Zhè jiā diàn zhēn de hěn hǎochī.',
            meaning: { en: 'This place is really good.', zh: '放在形容词前加强语气。' },
          },
          {
            text: '我真的是第一次来。',
            pinyin: 'Wǒ zhēn de shì dì-yī cì lái.',
            meaning: { en: "It's honestly my first time here.", zh: '强调真实性，替自己解释时常用。' },
          },
        ],
        note: {
          en: 'Both a question on its own (真的吗？) and an adverb before a verb or adjective (真的很好). For playful disbelief, 真的假的？ is very common (you saw it in Lesson 1). More written equivalents: 确实, 的确.',
          zh: '既能单独成问句（「真的吗？」），也能作副词（「真的很好」）。带点调侃地表示怀疑说「真的假的？」（第 1 课出现过）。书面一点的对应词是「确实」「的确」。',
        },
      },
      {
        word: '怎么样',
        pinyin: 'zěn me yàng',
        meaning: { en: 'how is it, how about', zh: '怎么样、如何' },
        sentences: [
          {
            text: '最近怎么样？',
            pinyin: 'Zuìjìn zěnmeyàng?',
            meaning: { en: 'How have you been lately?', zh: '见面寒暄，等于「最近好吗」。' },
          },
          {
            text: '这家店怎么样？',
            pinyin: 'Zhè jiā diàn zěnmeyàng?',
            meaning: { en: "How's this place?", zh: '问对方的评价。' },
          },
          {
            text: '周末去看电影怎么样？',
            pinyin: 'Zhōumò qù kàn diànyǐng zěnmeyàng?',
            meaning: { en: 'How about a movie this weekend?', zh: '放句尾表示提建议，「…怎么样？」' },
          },
        ],
        note: {
          en: 'One phrase, three jobs: asking how someone is, asking for an opinion, and making a suggestion. In northern China you will also hear the colloquial 咋样. Unlike 好不好, it asks for an open opinion rather than a yes/no.',
          zh: '一个词三种用途：问近况、问评价、提建议。北方口语也说「咋样」。与「好不好」不同，它要的是开放评价，不是点头或摇头。',
        },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-daily-life',
    date: '2026-11-13',
    theme: { en: 'Time & daily states', zh: '时间与日常状态' },
    level: 'beginner',
    title: {
      en: '10 Chinese Words for Daily Life',
      zh: '日常生活的 10 个中文词',
    },
    description: {
      en: 'Ten words that carry you through an ordinary day: telling time, making plans, inviting someone to eat, saying how you feel, and letting a small thing go. Pinyin, three real sentences each, and the cultural notes textbooks leave out.',
      zh: '撑起一整天的十个词：说时间、约人、邀饭、讲状态、放小事一马。每个都配拼音、三句真实例句，以及教材很少讲的文化用法。',
    },
    goal: {
      en: "Today's goal: learn 10 everyday life words, with three sentences each you can use the moment you need them.",
      zh: '今日目标：学会 10 个日常生活用词，每个配三句当场就能用的句子。',
    },
    words: [
      {
        word: '现在',
        pinyin: 'xiàn zài',
        meaning: { en: 'now, right now, these days', zh: '现在、如今' },
        sentences: [
          {
            text: '现在几点？',
            pinyin: 'Xiànzài jǐ diǎn?',
            meaning: { en: 'What time is it now?', zh: '问时间最常用的一句。' },
          },
          {
            text: '我现在有点忙，晚点回你。',
            pinyin: 'Wǒ xiànzài yǒudiǎn máng, wǎn diǎn huí nǐ.',
            meaning: { en: "I'm a bit busy right now, I'll get back to you later.", zh: '微信里拖一拖回复时的常用说法。' },
          },
          {
            text: '现在开始吧。',
            pinyin: 'Xiànzài kāishǐ ba.',
            meaning: { en: "Let's start now.", zh: '提议立刻行动，句尾「吧」让语气更商量。' },
          },
        ],
        note: {
          en: 'Literally "present + at". Besides "this moment" it also means "these days / as of now" — 现在住北京 means "I live in Beijing now", not "at this second". If you really mean immediately, add 马上.',
          zh: '除了「此刻」，还能表示「如今／这段时间」——「现在住北京」是「目前住在北京」，不是「这一秒」。真要强调立刻，得说「马上」。',
        },
      },
      {
        word: '马上',
        pinyin: 'mǎ shàng',
        meaning: { en: 'right away, in a sec', zh: '马上、立刻' },
        sentences: [
          {
            text: '我马上到。',
            pinyin: 'Wǒ mǎshàng dào.',
            meaning: { en: "I'll be there in a sec.", zh: '回消息、赴约时最常用的一句。' },
          },
          {
            text: '马上就好，等一下。',
            pinyin: 'Mǎshàng jiù hǎo, děng yíxià.',
            meaning: { en: "Almost done, one sec.", zh: '「马上就好」是固定搭配，等于「快好了」。' },
          },
          {
            text: '他马上就回来了。',
            pinyin: 'Tā mǎshàng jiù huílai le.',
            meaning: { en: "He'll be back any minute.", zh: '加「就」强调很快。' },
          },
        ],
        note: {
          en: "Literally 'on horseback' — once the fastest way to get somewhere. In practice 马上 means 'very soon' rather than 'instantly'; natives even joke that 马上 can take a while. For real urgency use 立刻.",
          zh: '字面是「马背上」，古代最快的交通方式。实际指「很快」，不一定一秒就到，中国人自己也会调侃「马上」可能要等一会儿。真着急用「立刻」。',
        },
      },
      {
        word: '一会儿',
        pinyin: 'yí huìr',
        meaning: { en: 'in a little while, a moment', zh: '一会儿、片刻' },
        sentences: [
          {
            text: '一会儿见！',
            pinyin: 'Yíhuìr jiàn!',
            meaning: { en: 'See you in a bit!', zh: '短时间分别时的道别。' },
          },
          {
            text: '等一会儿，我马上好。',
            pinyin: 'Děng yíhuìr, wǒ mǎshàng hǎo.',
            meaning: { en: 'Give me a moment, I am almost done.', zh: '「等一会儿」＝稍等，比「等一下」稍长一点。' },
          },
          {
            text: '我一会儿再给你打电话。',
            pinyin: 'Wǒ yíhuìr zài gěi nǐ dǎ diànhuà.',
            meaning: { en: "I'll call you again in a little while.", zh: '也能指稍后的将来，不只是在「等待」。' },
          },
        ],
        note: {
          en: "A deliberately vague short stretch — anywhere from two minutes to half an hour. The -r is 儿化 (erhua): northern speakers say yíhuìr, many southern speakers just say yíhuì. For something even shorter, use 一下.",
          zh: '一段故意模糊的短时间，几分钟到半小时都可能。带儿化音：北方说 yíhuìr，南方常直接说 yíhuì。更短一点用「一下」。',
        },
      },
      {
        word: '一起',
        pinyin: 'yì qǐ',
        meaning: { en: 'together, in the same place', zh: '一起、一块儿' },
        sentences: [
          {
            text: '一起吃饭吧。',
            pinyin: 'Yìqǐ chīfàn ba.',
            meaning: { en: "Let's grab a meal together.", zh: '邀约最自然的句式。' },
          },
          {
            text: '我们一起去，好不好？',
            pinyin: 'Wǒmen yìqǐ qù, hǎo bu hǎo?',
            meaning: { en: "Let's go together, okay?", zh: '句尾「好不好」带商量语气。' },
          },
          {
            text: '这两个不要放在一起。',
            pinyin: 'Zhè liǎng ge búyào fàng zài yìqǐ.',
            meaning: { en: "Don't put these two together.", zh: '也能表示「放在同一个地方」，不只用于人。' },
          },
        ],
        note: {
          en: "Not only 'with someone' — 放在一起 means putting objects in the same place. For people, 一块儿 is a more casual, northern-flavoured alternative. Note 一起 goes before the verb, unlike English 'together with'.",
          zh: '不只是「和人一起」，「放在一起」指把东西搁一处。说人时口语也说「一块儿」，更随意、偏北方。注意它放在动词前：「一起去」，不是「去一起」。',
        },
      },
      {
        word: '有没有',
        pinyin: 'yǒu méi yǒu',
        meaning: { en: 'is there / do you have', zh: '有没有、是否存在' },
        sentences: [
          {
            text: '你有没有时间？',
            pinyin: 'Nǐ yǒu méiyǒu shíjiān?',
            meaning: { en: 'Do you have time?', zh: '正反疑问句，比「有时间吗」更口语。' },
          },
          {
            text: '这儿有没有 WiFi？',
            pinyin: 'Zhèr yǒu méiyǒu WiFi?',
            meaning: { en: 'Is there WiFi here?', zh: '问某处有没有某样东西。' },
          },
          {
            text: '有没有便宜一点的？',
            pinyin: 'Yǒu méiyǒu piányi yìdiǎn de?',
            meaning: { en: 'Do you have a cheaper one?', zh: '买东西比价、挑选项时常用。' },
          },
        ],
        note: {
          en: "The 有-没-有 pattern is the standard yes/no question for possession or existence. In fast speech it slurs toward 'yǒuméi'. You can also ask with 吗 instead: 你有时间吗？ — slightly more neutral.",
          zh: '「有没有」是问「是否有」的标准正反疑问形式，快读常连成「有没」。也可以换成「…吗」：「你有时间吗？」语气稍中性一点。',
        },
      },
      {
        word: '觉得',
        pinyin: 'jué de',
        meaning: { en: 'to think, to feel', zh: '觉得、认为、感觉' },
        sentences: [
          {
            text: '我觉得挺好吃的。',
            pinyin: 'Wǒ juéde tǐng hǎochī de.',
            meaning: { en: 'I think it is pretty good.', zh: '表达看法最常用，比「认为」随意得多。' },
          },
          {
            text: '你觉得怎么样？',
            pinyin: 'Nǐ juéde zěnmeyàng?',
            meaning: { en: 'What do you think?', zh: '和第 2 课的「怎么样」搭在一起用。' },
          },
          {
            text: '今天觉得有点累。',
            pinyin: 'Jīntiān juéde yǒudiǎn lèi.',
            meaning: { en: 'I am feeling a bit tired today.', zh: '也能引出身体或心理上的感受。' },
          },
        ],
        note: {
          en: "Covers both 'I think' (opinion) and 'I feel' (physical or emotional). Formal writing uses 认为. It takes a whole clause, not a bare noun: say 我觉得这个好, not 我觉得这个. The 得 is neutral tone.",
          zh: '既能表示「我认为」，也能表示「我感觉」；正式书面用「认为」。后面一般接完整判断（「我觉得这个好」），不直接光接一个名词。「得」读轻声。',
        },
      },
      {
        word: '忙',
        pinyin: 'máng',
        meaning: { en: 'busy', zh: '忙、没空' },
        sentences: [
          {
            text: '最近忙吗？',
            pinyin: 'Zuìjìn máng ma?',
            meaning: { en: 'Been busy lately?', zh: '寒暄高频句，和第 2 课「最近怎么样？」是近亲。' },
          },
          {
            text: '我这周有点忙。',
            pinyin: 'Wǒ zhè zhōu yǒudiǎn máng.',
            meaning: { en: 'I am a bit busy this week.', zh: '「有点忙」是委婉说法，也常用来婉拒。' },
          },
          {
            text: '忙什么呢？',
            pinyin: 'Máng shénme ne?',
            meaning: { en: 'What are you busy with?', zh: '熟人之间随意打招呼，不必认真回答。' },
          },
        ],
        note: {
          en: "A classic small-talk opener and a polite way to decline an invitation. 忙死了 / 忙不过来 are everyday exaggerations. It is a stative verb — no 是: 我很忙, never 我是忙.",
          zh: '既是寒暄，也是委婉拒绝的理由。「忙死了」「忙不过来」都是日常夸张说法。它是状态动词，不加「是」：说「我很忙」，不说「我是忙」。',
        },
      },
      {
        word: '累',
        pinyin: 'lèi',
        meaning: { en: 'tired, worn out', zh: '累、疲倦' },
        sentences: [
          {
            text: '今天太累了。',
            pinyin: 'Jīntiān tài lèi le.',
            meaning: { en: 'I am so tired today.', zh: '下班回家最常说的一句。' },
          },
          {
            text: '累不累？休息一下吧。',
            pinyin: 'Lèi bu lèi? Xiūxi yíxià ba.',
            meaning: { en: 'Tired? Take a break.', zh: '正反疑问 + 建议，很自然的关心方式。' },
          },
          {
            text: '跑了两公里就累了。',
            pinyin: 'Pǎo le liǎng gōnglǐ jiù lèi le.',
            meaning: { en: 'I got tired after just two kilometres.', zh: '指身体上的疲劳，「就」强调来得快。' },
          },
        ],
        note: {
          en: 'Covers both physical and mental exhaustion — 心累 ("emotionally drained") is an internet-era favourite. Do not confuse it with 困, which means sleepy: 我困了 is "I want to sleep", not "I am tired".',
          zh: '身体累、心累都算，「心累」是网络时代的高频说法。别和「困」搞混：「我困了」是想睡觉，不是「累」。',
        },
      },
      {
        word: '吃饭',
        pinyin: 'chī fàn',
        meaning: { en: 'to eat, to have a meal', zh: '吃饭、用餐' },
        sentences: [
          {
            text: '吃饭了吗？',
            pinyin: 'Chīfàn le ma?',
            meaning: { en: 'Have you eaten?', zh: '中国人式的寒暄，很多时候并不真在问饭。' },
          },
          {
            text: '一起吃饭吧。',
            pinyin: 'Yìqǐ chīfàn ba.',
            meaning: { en: "Let's grab a meal together.", zh: '最万能的邀约句，同事、朋友都能用。' },
          },
          {
            text: '我还没吃饭呢。',
            pinyin: 'Wǒ hái méi chīfàn ne.',
            meaning: { en: "I haven't eaten yet.", zh: '「还没…呢」表示到现在还没做。' },
          },
        ],
        note: {
          en: 'Literally "eat + meal"; 饭 means a cooked meal in general, not just rice. 吃饭了吗？ functions like "how are you doing" — a simple 吃了 or 还没呢 is a perfectly complete answer, no menu report needed.',
          zh: '「饭」泛指一餐，不只是米饭。「吃饭了吗？」功能上接近「最近好吗」，回一句「吃了」或「还没呢」就够了，不用汇报吃了什么。',
        },
      },
      {
        word: '算了',
        pinyin: 'suàn le',
        meaning: { en: 'forget it, never mind, let it go', zh: '算了、作罢' },
        sentences: [
          {
            text: '算了，不买了。',
            pinyin: 'Suàn le, bù mǎi le.',
            meaning: { en: 'Never mind, I will not buy it.', zh: '临时改主意、放弃一个打算。' },
          },
          {
            text: '算了，别提了。',
            pinyin: 'Suàn le, bié tí le.',
            meaning: { en: 'Forget it, let us not talk about it.', zh: '不想继续某个话题时的收尾。' },
          },
          {
            text: '太麻烦了，算了算了。',
            pinyin: 'Tài máfan le, suàn le suàn le.',
            meaning: { en: 'Too much hassle, forget it.', zh: '重复一次表示干脆放弃，常带点无奈。' },
          },
        ],
        note: {
          en: 'Literally "let it be settled". Drops a plan, closes a topic, or waives a small annoyance. Tone does the work: said lightly it means "no big deal"; said sharply it can sound dismissive — avoid it while apologising to someone.',
          zh: '字面是「就此作罢」。放弃计划、结束话题、不计较小事都能用。全靠语气：轻轻说是「没事儿」，硬邦邦说会显得敷衍；正在跟人道歉时别用。',
        },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-ordering-food',
    date: '2026-12-04',
    theme: { en: 'At the restaurant', zh: '点餐与吃饭' },
    level: 'beginner',
    title: {
      en: "Ordering Food: 20 Chinese Words You'll Actually Use",
      zh: '点餐与吃饭：20 个真用得上的中文词',
    },
    description: {
      en: 'A full meal in Chinese: calling the server, ordering, asking about spice and sweetness, checking portions, sharing, wrapping up leftovers and paying. Twenty of the most common restaurant words with three real sentences each, plus the table manners and ordering habits textbooks skip.',
      zh: '用中文走完一顿饭：叫服务员、点菜、问辣不辣、说甜度、够不够、尝一口、打包、结账。20 个最常用的餐厅用词、每词三句真实例句，加上教材很少讲的点餐习惯和餐桌用语。',
    },
    goal: {
      en: "Today's goal: order a meal, ask about the food and pay the bill using 20 everyday restaurant words.",
      zh: '今日目标：用 20 个餐厅高频词完成点餐、问口味和结账。',
    },
    words: [
      {
        word: '点',
        pinyin: 'diǎn',
        meaning: { en: 'to order (food), to pick', zh: '点（菜）、选' },
        sentences: [
          {
            text: '我要点菜。',
            pinyin: 'Wǒ yào diǎn cài.',
            meaning: { en: "I'd like to order.", zh: '坐下后招呼服务员的第一句。' },
          },
          {
            text: '你点什么？',
            pinyin: 'Nǐ diǎn shénme?',
            meaning: { en: 'What are you ordering?', zh: '问同伴吃什么，最自然的问法。' },
          },
          {
            text: '我点这个。',
            pinyin: 'Wǒ diǎn zhège.',
            meaning: { en: "I'll have this one.", zh: '指着菜单说，最简单直接。' },
          },
        ],
        note: {
          en: '点 literally means "to pick / dot" — 点菜 is to choose dishes. Do not say 订菜 (that means reserving a meal). A more native way to order a specific dish is 来一份… ("I will have one portion of...").',
          zh: '「点」本义是「点选」，「点菜」就是选菜。别说「订菜」（那是预订）。要点某道菜，更地道的说法是「来一份…」。',
        },
      },
      {
        word: '菜单',
        pinyin: 'cài dān',
        meaning: { en: 'menu', zh: '菜单' },
        sentences: [
          {
            text: '请给我菜单。',
            pinyin: 'Qǐng gěi wǒ càidān.',
            meaning: { en: 'Menu, please.', zh: '对服务员说，最清楚直接。' },
          },
          {
            text: '能看一下菜单吗？',
            pinyin: 'Néng kàn yíxià càidān ma?',
            meaning: { en: 'Can I see the menu?', zh: '加「能…吗」更礼貌。' },
          },
          {
            text: '这道菜不在菜单上。',
            pinyin: 'Zhè dào cài bú zài càidān shàng.',
            meaning: { en: "This dish isn't on the menu.", zh: '可能是时令菜或隐藏菜。' },
          },
        ],
        note: {
          en: 'Many small restaurants have no paper menu — dishes are posted on the wall or ordered by scanning a QR code. 扫码点单 ("scan to order") is now the default in most Chinese cities.',
          zh: '很多小店没有纸质菜单，菜名贴在墙上或扫二维码点单。在国内大多数城市，「扫码点单」已经是默认操作。',
        },
      },
      {
        word: '辣',
        pinyin: 'là',
        meaning: { en: 'spicy, hot', zh: '辣' },
        sentences: [
          {
            text: '不要太辣。',
            pinyin: 'Bú yào tài là.',
            meaning: { en: 'Not too spicy, please.', zh: '不能吃辣时的保命句。' },
          },
          {
            text: '这个辣不辣？',
            pinyin: 'Zhège là bu là?',
            meaning: { en: 'Is this spicy?', zh: '正反疑问，点菜前先问一句。' },
          },
          {
            text: '我能吃辣。',
            pinyin: 'Wǒ néng chī là.',
            meaning: { en: 'I can handle spicy food.', zh: '表示自己吃得了辣。' },
          },
        ],
        note: {
          en: 'Sichuan restaurants usually offer 微辣 / 中辣 / 特辣 (mild / medium / extra hot). If you cannot take heat, say 我不太能吃辣 — native speakers rarely just say 不辣. 辣 also describes stinging eyes or a harsh comment.',
          zh: '川菜馆常给「微辣／中辣／特辣」三档。不能吃辣建议说「我不太能吃辣」，比干巴巴一句「不辣」自然得多。「辣」也能形容眼睛刺痛或说话厉害。',
        },
      },
      {
        word: '甜',
        pinyin: 'tián',
        meaning: { en: 'sweet', zh: '甜' },
        sentences: [
          {
            text: '这个有点甜。',
            pinyin: 'Zhège yǒudiǎn tián.',
            meaning: { en: 'This is a bit sweet.', zh: '形容味道，「有点」缓和语气。' },
          },
          {
            text: '要少糖，不要太甜。',
            pinyin: 'Yào shǎo táng, bú yào tài tián.',
            meaning: { en: 'Less sugar, not too sweet.', zh: '点饮料、甜品时常用。' },
          },
          {
            text: '你尝尝，很甜的。',
            pinyin: 'Nǐ chángchang, hěn tián de.',
            meaning: { en: 'Try it, it is really sweet.', zh: '递东西给朋友时推荐一句。' },
          },
        ],
        note: {
          en: 'For drinks, sugar levels are 全糖 / 半糖 / 少糖 / 无糖, often paired with ice levels like 少冰. 甜 is not only about sugar: 甜美 describes a voice or a smile, and 甜头 means a "sweet deal".',
          zh: '点饮料常有「全糖／半糖／少糖／无糖」，还会配「少冰」「去冰」一起说。「甜」也不只讲糖：「声音甜」「笑得甜」，「甜头」则指好处。',
        },
      },
      {
        word: '够',
        pinyin: 'gòu',
        meaning: { en: 'enough, sufficient', zh: '够、足够了' },
        sentences: [
          {
            text: '够了够了，别再点了。',
            pinyin: 'Gòu le gòu le, bié zài diǎn le.',
            meaning: { en: "That's enough, don't order more.", zh: '劝同伴别点太多，重复一次更自然。' },
          },
          {
            text: '两个人吃够吗？',
            pinyin: 'Liǎng ge rén chī gòu ma?',
            meaning: { en: 'Is that enough for two people?', zh: '问分量，点菜前很实用。' },
          },
          {
            text: '不够再加。',
            pinyin: 'Bú gòu zài jiā.',
            meaning: { en: "If it's not enough, we'll order more.", zh: '「加」＝追加，点餐高频动词。' },
          },
        ],
        note: {
          en: '够 also means "to measure up": 够辣 (spicy enough), 够味 (flavourful enough). Its negative 不够 can mean "not enough" or "not good enough" — 不够好 means "not good enough".',
          zh: '「够」也表示「达到标准」：够辣、够味。否定「不够」既能说分量不足，也能说水平不行——「不够好」就是「还不够好」。',
        },
      },
      {
        word: '尝',
        pinyin: 'cháng',
        meaning: { en: 'to taste, to try', zh: '尝、尝一尝' },
        sentences: [
          {
            text: '你尝尝这个。',
            pinyin: 'Nǐ chángchang zhège.',
            meaning: { en: 'Try this.', zh: '让别人尝一口，重叠形式更自然。' },
          },
          {
            text: '我没尝过这个。',
            pinyin: 'Wǒ méi chángguo zhège.',
            meaning: { en: "I've never tried this before.", zh: '「没…过」表示从没做过。' },
          },
          {
            text: '尝一口，不好吃就算了。',
            pinyin: 'Cháng yìkǒu, bù hǎochī jiù suàn le.',
            meaning: { en: 'Take a bite; if it is bad, forget it.', zh: '「算了」见第 3 课，「一口」是一小口。' },
          },
        ],
        note: {
          en: 'Reduplication 尝尝 sounds warmer than a plain 尝 — the same pattern as 试试 / 看看. In formal writing use 品尝 ("to savour"). 尝一口 is a fixed collocation for "have a bite".',
          zh: '重叠说「尝尝」比单说「尝」更亲切，和「试试」「看看」同理。正式书面用「品尝」。「尝一口」是固定搭配。',
        },
      },
      {
        word: '打包',
        pinyin: 'dǎ bāo',
        meaning: { en: 'to wrap up leftovers, to go', zh: '打包、带走' },
        sentences: [
          {
            text: '这些能打包吗？',
            pinyin: 'Zhèxiē néng dǎbāo ma?',
            meaning: { en: 'Can I get these to go?', zh: '吃不完时最常用的一句。' },
          },
          {
            text: '帮我打包。',
            pinyin: 'Bāng wǒ dǎbāo.',
            meaning: { en: 'Could you wrap this up for me?', zh: '简单直接地请求。' },
          },
          {
            text: '我们打包带走吧。',
            pinyin: 'Wǒmen dǎbāo dàizǒu ba.',
            meaning: { en: "Let's get it to go.", zh: '「打包带走」是完整说法。' },
          },
        ],
        note: {
          en: 'Literally "to wrap a package". Mainland Chinese says 打包 for takeaway; Taiwan says 外带. Some restaurants charge a small fee for the takeaway box (打包盒). The same word also means packing a suitcase.',
          zh: '字面是「打成包」。大陆说「打包」，台湾说「外带」。有些店收「打包盒」费用。同一个词也用于收拾行李：「打包行李」。',
        },
      },
      {
        word: '结账',
        pinyin: 'jié zhàng',
        meaning: { en: 'to pay the bill, to settle up', zh: '结账、买单' },
        sentences: [
          {
            text: '服务员，结账！',
            pinyin: 'Fúwùyuán, jiézhàng!',
            meaning: { en: 'Server, the bill please!', zh: '说完记得举手示意。' },
          },
          {
            text: '我们分开结账。',
            pinyin: 'Wǒmen fēnkāi jiézhàng.',
            meaning: { en: "We'd like to split the bill.", zh: 'AA 制，也可以直接说「AA」。' },
          },
          {
            text: '能扫码结账吗？',
            pinyin: 'Néng sǎomá jiézhàng ma?',
            meaning: { en: 'Can I pay by scanning the QR code?', zh: '国内餐厅最常见的付款方式。' },
          },
        ],
        note: {
          en: '结账 is the neutral, nationwide term. 买单 is more casual (especially in the south); 埋单 is Cantonese-influenced. If you are treating everyone, say 我请客 — literally "I am treating".',
          zh: '「结账」最通用；「买单」更口语（南方尤其常见）；「埋单」来自粤语。想请客就说「我请客」，比「我付钱」自然。',
        },
      },
      {
        word: '好吃',
        pinyin: 'hǎo chī',
        meaning: { en: 'delicious, tasty', zh: '好吃、味道好' },
        sentences: [
          {
            text: '真好吃！',
            pinyin: 'Zhēn hǎochī!',
            meaning: { en: 'So good!', zh: '最直接的夸奖，吃一口就能说。' },
          },
          {
            text: '这家店的面很好吃。',
            pinyin: 'Zhè jiā diàn de miàn hěn hǎochī.',
            meaning: { en: 'The noodles at this place are great.', zh: '向朋友推荐餐厅。' },
          },
          {
            text: '不好吃，下次不来了。',
            pinyin: 'Bù hǎochī, xiàcì bù lái le.',
            meaning: { en: 'It is not good, I will not come back.', zh: '负面评价，语气直白。' },
          },
        ],
        note: {
          en: '好吃 is only for food — drinks take 好喝. The opposite is 难吃. Saying 你做的真好吃 is a standard compliment to whoever cooked. Contrast with 吃饭了吗 from Lesson 3: that is a greeting, not a question about the food.',
          zh: '「好吃」只用于食物，饮料要说「好喝」；反义是「难吃」。夸人厨艺说「你做的真好吃」。别和第 3 课的「吃饭了吗」搞混——那是寒暄，不是问味道。',
        },
      },
      {
        word: '饿',
        pinyin: 'è',
        meaning: { en: 'hungry', zh: '饿' },
        sentences: [
          {
            text: '我饿了，先吃吧。',
            pinyin: 'Wǒ è le, xiān chī ba.',
            meaning: { en: "I am hungry, let's eat first.", zh: '最直接的开饭理由。' },
          },
          {
            text: '饿不饿？要不要先吃点东西？',
            pinyin: 'È bu è? Yào bu yào xiān chī diǎn dōngxi?',
            meaning: { en: 'Hungry? Want something to eat first?', zh: '关心同伴，正反疑问 + 建议。' },
          },
          {
            text: '饿死了，有什么吃的吗？',
            pinyin: 'È sǐ le, yǒu shénme chī de ma?',
            meaning: { en: "I am starving, is there anything to eat?", zh: '「饿死了」是夸张，不是真饿到晕。' },
          },
        ],
        note: {
          en: '饿 is hunger; 渴 is thirst — mixing them up is a classic beginner mistake. 饿死了 ("starving") is everyday exaggeration, like 忙死了 from Lesson 3. Saying 我好饿 before ordering is completely natural.',
          zh: '「饿」是肚子饿，「渴」是口渴，这是初学者最经典的混淆。「饿死了」是日常夸张，和第 3 课的「忙死了」一样。点菜前说一句「我好饿」很自然。',
        },
      },
      {
        word: '来',
        pinyin: 'lái',
        meaning: { en: 'to have, to get (when ordering)', zh: '来（一份）、要' },
        sentences: [
          {
            text: '来一份炒饭。',
            pinyin: 'Lái yí fèn chǎofàn.',
            meaning: { en: 'One fried rice, please.', zh: '点餐最自然的句式，比「我要」更地道。' },
          },
          {
            text: '来杯水，谢谢。',
            pinyin: 'Lái bēi shuǐ, xièxie.',
            meaning: { en: 'A glass of water, thanks.', zh: '简短点饮料，省略「一」也说。' },
          },
          {
            text: '都来一点吧。',
            pinyin: 'Dōu lái yìdiǎn ba.',
            meaning: { en: "Let's get a bit of each.", zh: '每样点一些，聚餐时常说。' },
          },
        ],
        note: {
          en: 'Literally "to come". In a restaurant 来 means "I will have…" and sounds more native than 我要. Fixed patterns: 来一份 / 来杯 / 来点. It also works when offering to pay: 我来吧 ("I will get it").',
          zh: '字面是「来」，在餐厅里等于「我要…」，比「我要」更自然。固定搭配：来一份／来杯／来点。抢着付钱时也说「我来吧」。',
        },
      },
      {
        word: '要',
        pinyin: 'yào',
        meaning: { en: 'to want, to have', zh: '要、想要' },
        sentences: [
          {
            text: '我要这个。',
            pinyin: 'Wǒ yào zhège.',
            meaning: { en: 'I want this one.', zh: '指着菜单说，简单直接。' },
          },
          {
            text: '要不要加辣？',
            pinyin: 'Yào bu yào jiā là?',
            meaning: { en: 'Would you like extra spice?', zh: '「要不要…？」是标准的询问句式。' },
          },
          {
            text: '要一杯茶。',
            pinyin: 'Yào yì bēi chá.',
            meaning: { en: 'A cup of tea, please.', zh: '点饮品时常用。' },
          },
        ],
        note: {
          en: '要 is the neutral "want"; 来 is softer and more natural when ordering. 要不要…？ is the standard way to offer something — you will hear it from servers all the time. In other contexts 要 can also mean "need" or "about to".',
          zh: '「要」是中性的「想要」，点餐时「来」更柔和地道。「要不要…？」是标准提议句式，服务员天天说。在别的语境里「要」还能表示「需要」或「将要」。',
        },
      },
      {
        word: '服务员',
        pinyin: 'fú wù yuán',
        meaning: { en: 'waiter, waitress, server', zh: '服务员' },
        sentences: [
          {
            text: '服务员，菜单！',
            pinyin: 'Fúwùyuán, càidān!',
            meaning: { en: 'Server, menu please!', zh: '叫人时配合举手示意。' },
          },
          {
            text: '服务员，能快点吗？',
            pinyin: 'Fúwùyuán, néng kuài diǎn ma?',
            meaning: { en: 'Could you hurry a bit?', zh: '催菜的礼貌说法。' },
          },
          {
            text: '叫服务员过来。',
            pinyin: 'Jiào fúwùyuán guòlai.',
            meaning: { en: 'Call the server over.', zh: '让同伴去叫人。' },
          },
        ],
        note: {
          en: '服务员 is the safe, neutral address everywhere in mainland China. Casual speakers say 小哥 / 小妹, but 服务员 always works. Raising your hand is the normal way to get attention — snapping fingers is considered rude.',
          zh: '在大陆叫「服务员」最稳妥，对谁都能用。熟络一点会说「小哥」「小妹」，但「服务员」永远不出错。叫人举手就行，打响指是很没礼貌的。',
        },
      },
      {
        word: '推荐',
        pinyin: 'tuī jiàn',
        meaning: { en: 'to recommend, recommendation', zh: '推荐' },
        sentences: [
          {
            text: '有什么推荐的吗？',
            pinyin: 'Yǒu shénme tuījiàn de ma?',
            meaning: { en: 'Anything you recommend?', zh: '不知道点什么时的救命句。' },
          },
          {
            text: '你推荐哪个？',
            pinyin: 'Nǐ tuījiàn nǎge?',
            meaning: { en: 'Which one do you recommend?', zh: '问服务员或同伴。' },
          },
          {
            text: '我推荐这道菜。',
            pinyin: 'Wǒ tuījiàn zhè dào cài.',
            meaning: { en: 'I recommend this dish.', zh: '向别人安利一道菜。' },
          },
        ],
        note: {
          en: '推荐 covers dishes, restaurants, films, anything. Asking 有什么推荐的吗？ is the fastest way to let a local order for you. The restaurant equivalent of a signature dish is 招牌菜.',
          zh: '「推荐」可以用于菜、餐厅、电影，什么都能推。不知道点啥时问一句「有什么推荐的吗？」，最快把点菜权交给本地人。餐厅的招牌菜叫「招牌菜」。',
        },
      },
      {
        word: '一份',
        pinyin: 'yí fèn',
        meaning: { en: 'one portion (ordering unit)', zh: '一份' },
        sentences: [
          {
            text: '来一份饺子。',
            pinyin: 'Lái yí fèn jiǎozi.',
            meaning: { en: 'One portion of dumplings, please.', zh: '点主食、点菜的默认量词。' },
          },
          {
            text: '两份够吗？',
            pinyin: 'Liǎng fèn gòu ma?',
            meaning: { en: 'Are two portions enough?', zh: '「够」见本课前面。' },
          },
          {
            text: '这份太大了。',
            pinyin: 'Zhè fèn tài dà le.',
            meaning: { en: 'This portion is too big.', zh: '评价分量，也可以说「太大份」。' },
          },
        ],
        note: {
          en: '份 is the default unit when ordering dishes — 来一份… works for almost everything. Drinks use 杯 (glass/cup), soup and noodles use 碗 (bowl), and dishes on a plate can use 盘. Getting the classifier right makes you sound surprisingly native.',
          zh: '「份」是点菜的默认单位，「来一份…」几乎万能。饮料用「杯」，汤和面用「碗」，装在盘子里的菜也能用「盘」。量词说对了，中文立刻地道很多。',
        },
      },
      {
        word: '饭',
        pinyin: 'fàn',
        meaning: { en: 'cooked rice, meal', zh: '米饭、饭' },
        sentences: [
          {
            text: '要两碗饭。',
            pinyin: 'Yào liǎng wǎn fàn.',
            meaning: { en: 'Two bowls of rice, please.', zh: '加主食时最常用。' },
          },
          {
            text: '这儿的饭很好吃。',
            pinyin: 'Zhèr de fàn hěn hǎochī.',
            meaning: { en: 'The rice here is good.', zh: '夸一家店的主食。' },
          },
          {
            text: '先吃饭吧。',
            pinyin: 'Xiān chīfàn ba.',
            meaning: { en: "Let's eat first.", zh: '第 3 课学过「吃饭」，这里单用「饭」。' },
          },
        ],
        note: {
          en: '饭 means either cooked rice or a meal in general — that is why 吃饭 is "to have a meal" while 米饭 specifies rice. Its classifier is 碗 (bowl). In northern China noodles are the staple; in the south, rice.',
          zh: '「饭」既可以指米饭，也可以泛指一餐——所以「吃饭」是「用餐」，要特指米饭就说「米饭」。量词用「碗」。北方以面为主食，南方以米饭为主。',
        },
      },
      {
        word: '面',
        pinyin: 'miàn',
        meaning: { en: 'noodles, flour', zh: '面、面条' },
        sentences: [
          {
            text: '我要一碗牛肉面。',
            pinyin: 'Wǒ yào yì wǎn niúròu miàn.',
            meaning: { en: 'I will have a bowl of beef noodles.', zh: '面馆点单的标准句式。' },
          },
          {
            text: '面有点咸。',
            pinyin: 'Miàn yǒudiǎn xián.',
            meaning: { en: 'The noodles are a bit salty.', zh: '「咸」＝咸味，和「甜」「辣」一类。' },
          },
          {
            text: '你会做面吗？',
            pinyin: 'Nǐ huì zuò miàn ma?',
            meaning: { en: 'Can you make noodles?', zh: '日常闲聊，也展示「会」的用法。' },
          },
        ],
        note: {
          en: '面 is noodles (and flour). Use 一碗面. Common varieties: 牛肉面, 拉面, 炒面, 汤面. As a staple it contrasts with 米饭 — northern China leans noodles, the south leans rice.',
          zh: '「面」是面条（也是面粉），量词用「碗」。常见的有牛肉面、拉面、炒面、汤面。作为主食和「米饭」相对：北方偏爱面，南方偏爱米饭。',
        },
      },
      {
        word: '水',
        pinyin: 'shuǐ',
        meaning: { en: 'water', zh: '水' },
        sentences: [
          {
            text: '来杯水，谢谢。',
            pinyin: 'Lái bēi shuǐ, xièxie.',
            meaning: { en: 'Water, please.', zh: '入座后最常听到的一句。' },
          },
          {
            text: '我要一杯热水。',
            pinyin: 'Wǒ yào yì bēi rè shuǐ.',
            meaning: { en: 'A cup of hot water, please.', zh: '中国餐厅默认提供热水。' },
          },
          {
            text: '水不够了。',
            pinyin: 'Shuǐ bú gòu le.',
            meaning: { en: 'We are out of water.', zh: '示意服务员续水。' },
          },
        ],
        note: {
          en: 'Hot water is the default in Chinese restaurants — servers often ask 喝水还是茶 ("water or tea?"). 冰水 (iced water) exists but is less common than in the West. Classifier: 一杯水.',
          zh: '中国餐厅默认给热水，服务员常问「喝水还是茶」。「冰水」也有，但没欧美普遍。量词是「一杯水」。',
        },
      },
      {
        word: '茶',
        pinyin: 'chá',
        meaning: { en: 'tea', zh: '茶' },
        sentences: [
          {
            text: '喝点茶吧。',
            pinyin: 'Hē diǎn chá ba.',
            meaning: { en: 'Have some tea.', zh: '入座待客时常说。' },
          },
          {
            text: '有什么茶？',
            pinyin: 'Yǒu shénme chá?',
            meaning: { en: 'What teas do you have?', zh: '问茶单，比「有茶吗」自然。' },
          },
          {
            text: '来一壶绿茶。',
            pinyin: 'Lái yì hú lǜchá.',
            meaning: { en: 'A pot of green tea, please.', zh: '茶通常按「壶」点。' },
          },
        ],
        note: {
          en: 'Tea usually arrives as a pot for the whole table — 一壶茶, not one cup each. Common types: 绿茶, 红茶, 乌龙. Beyond drinks, 请人喝茶 can mean a social invitation rather than just tea.',
          zh: '茶通常按「壶」上，一壶全桌喝，不是一人一杯。常见有绿茶、红茶、乌龙。「请人喝茶」还常表示社交邀约，不只是喝茶。',
        },
      },
      {
        word: '渴',
        pinyin: 'kě',
        meaning: { en: 'thirsty', zh: '渴、口渴' },
        sentences: [
          {
            text: '我好渴，先喝水。',
            pinyin: 'Wǒ hǎo kě, xiān hē shuǐ.',
            meaning: { en: 'I am so thirsty, let me drink first.', zh: '和本课的「饿」正好配对。' },
          },
          {
            text: '渴不渴？要点饮料吗？',
            pinyin: 'Kě bu kě? Yào diǎn yǐnliào ma?',
            meaning: { en: 'Thirsty? Want a drink?', zh: '正反疑问 + 提议。' },
          },
          {
            text: '渴死了，来杯冰的。',
            pinyin: 'Kě sǐ le, lái bēi bīng de.',
            meaning: { en: 'I am dying of thirst, an iced one please.', zh: '「冰的」＝冰饮，点单高频省略说法。' },
          },
        ],
        note: {
          en: '渴 is thirsty and 饿 is hungry — the classic beginner mix-up. Both take 死了 as everyday exaggeration (渴死了 / 饿死了). 口渴 means the same as 渴, and 冰的 is a common shorthand for an iced drink.',
          zh: '「渴」是口渴，「饿」是肚子饿——初学者最容易搞混的一对。两者都能加「死了」夸张（渴死了／饿死了）。「口渴」和「渴」同义，「冰的」是点冰饮的高频省略说法。',
        },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-shopping',
    date: '2026-12-04',
    theme: { en: 'Shopping & bargaining', zh: '买东西与砍价' },
    level: 'beginner',
    title: { en: 'Shopping & Bargaining: 20 Chinese Words You\'ll Actually Use', zh: '买东西与砍价：20 个真用得上的中文词' },
    description: { en: 'Buy things in Chinese: asking prices, haggling, paying by QR code, trying things on, returning items and hunting for discounts. Twenty high-frequency words with three real sentences each.', zh: '用中文买东西：问价、砍价、扫码付款、试穿、退换货、找折扣。20 个高频词，每词三句真实例句。' },
    goal: { en: 'Today\'s goal: shop, bargain and pay using 20 everyday words.', zh: '今日目标：用 20 个常用词完成问价、砍价和付款。' },
    words: [
      {
        word: '买',
        pinyin: 'mǎi',
        meaning: { en: 'to buy', zh: '买' },
        sentences: [
          {
            text: '我要买这个。',
            pinyin: 'Wǒ yào mǎi zhège.',
            meaning: { en: 'I want to buy this.', zh: '指着东西说，最常用。' },
          },
          {
            text: '你买什么？',
            pinyin: 'Nǐ mǎi shénme?',
            meaning: { en: 'What are you buying?', zh: '问同伴的计划。' },
          },
          {
            text: '这个在哪儿买？',
            pinyin: 'Zhège zài nǎr mǎi?',
            meaning: { en: 'Where can I buy this?', zh: '问店员或朋友。' },
          },
        ],
        note: { en: '买 is buy, 卖 is sell; 买卖 means business.', zh: '「买」和「卖」相反；「买卖」指生意。' },
      },
      {
        word: '多少钱',
        pinyin: 'duō shao qián',
        meaning: { en: 'how much', zh: '多少钱' },
        sentences: [
          {
            text: '这个多少钱？',
            pinyin: 'Zhège duōshao qián?',
            meaning: { en: 'How much is this?', zh: '问价第一句。' },
          },
          {
            text: '多少钱一斤？',
            pinyin: 'Duōshao qián yì jīn?',
            meaning: { en: 'How much per jin?', zh: '菜市场按斤卖。' },
          },
          {
            text: '一共多少钱？',
            pinyin: 'Yígòng duōshao qián?',
            meaning: { en: 'How much altogether?', zh: '结账前确认。' },
          },
        ],
        note: { en: '一斤 is 500g, the standard unit at wet markets. You can also ask 怎么卖?', zh: '「一斤」是 500 克，菜市场的标准单位。也可以问「怎么卖？」' },
      },
      {
        word: '贵',
        pinyin: 'guì',
        meaning: { en: 'expensive', zh: '贵' },
        sentences: [
          {
            text: '太贵了。',
            pinyin: 'Tài guì le.',
            meaning: { en: 'Too expensive.', zh: '砍价开场白。' },
          },
          {
            text: '有点贵。',
            pinyin: 'Yǒudiǎn guì.',
            meaning: { en: 'A bit pricey.', zh: '委婉一点的说法。' },
          },
          {
            text: '这家不贵。',
            pinyin: 'Zhè jiā bú guì.',
            meaning: { en: 'This place is not expensive.', zh: '评价一家店。' },
          },
        ],
        note: { en: '贵 also means honoured, as in 贵姓 (may I ask your surname?).', zh: '「贵」还有「尊贵」义，如礼貌问姓名的「贵姓」。' },
      },
      {
        word: '便宜',
        pinyin: 'pián yi',
        meaning: { en: 'cheap, inexpensive', zh: '便宜' },
        sentences: [
          {
            text: '便宜一点吧。',
            pinyin: 'Piányi yìdiǎn ba.',
            meaning: { en: 'A bit cheaper?', zh: '砍价万能句。' },
          },
          {
            text: '这个很便宜。',
            pinyin: 'Zhège hěn piányi.',
            meaning: { en: 'This is very cheap.', zh: '评价价格。' },
          },
          {
            text: '便宜没好货。',
            pinyin: 'Piányi méi hǎo huò.',
            meaning: { en: 'Cheap goods are not good.', zh: '常见俗语。' },
          },
        ],
        note: { en: '便宜 means cheap and never means convenient — that is 方便.', zh: '「便宜」是价格低，不是「方便」，别搞混。' },
      },
      {
        word: '砍价',
        pinyin: 'kǎn jià',
        meaning: { en: 'to haggle', zh: '砍价' },
        sentences: [
          {
            text: '能砍价吗？',
            pinyin: 'Néng kǎnjià ma?',
            meaning: { en: 'Can I haggle?', zh: '在集市或小店问。' },
          },
          {
            text: '我会砍价。',
            pinyin: 'Wǒ huì kǎnjià.',
            meaning: { en: 'I know how to haggle.', zh: '带点自豪地说。' },
          },
          {
            text: '砍了十块。',
            pinyin: 'Kǎn le shí kuài.',
            meaning: { en: 'I knocked ten yuan off.', zh: '说砍下来的金额。' },
          },
        ],
        note: { en: 'Haggling works at markets and small shops, never at supermarkets with fixed prices.', zh: '菜市场、小店能砍价，超市明码标价不能砍。' },
      },
      {
        word: '让',
        pinyin: 'ràng',
        meaning: { en: 'to give way, to discount', zh: '让、让价' },
        sentences: [
          {
            text: '能让点吗？',
            pinyin: 'Néng ràng diǎn ma?',
            meaning: { en: 'Can you knock a bit off?', zh: '砍价礼貌说法。' },
          },
          {
            text: '让二十块吧。',
            pinyin: 'Ràng èrshí kuài ba.',
            meaning: { en: 'Take twenty yuan off.', zh: '直接出价。' },
          },
          {
            text: '我不让价。',
            pinyin: 'Wǒ bú ràng jià.',
            meaning: { en: 'I cannot discount.', zh: '卖家拒绝。' },
          },
        ],
        note: { en: '让 is to yield; 让价 is to give a discount. It also means to let someone do something.', zh: '「让」是退让，「让价」就是降价；也可表示「让某人做某事」。' },
      },
      {
        word: '最低',
        pinyin: 'zuì dī',
        meaning: { en: 'lowest', zh: '最低' },
        sentences: [
          {
            text: '最低多少钱？',
            pinyin: 'Zuìdī duōshao qián?',
            meaning: { en: 'What is your lowest price?', zh: '砍价终局句。' },
          },
          {
            text: '最低一百。',
            pinyin: 'Zuìdī yìbǎi.',
            meaning: { en: 'Lowest is one hundred.', zh: '卖家给底线。' },
          },
          {
            text: '这已经是最低价了。',
            pinyin: 'Zhè yǐjīng shì zuìdī jià le.',
            meaning: { en: 'This is already the lowest price.', zh: '卖家常见回应。' },
          },
        ],
        note: { en: '最低 is the superlative of 低 (low); 最少 means least in amount.', zh: '「最低」是「低」的最高级；数量最少用「最少」。' },
      },
      {
        word: '钱',
        pinyin: 'qián',
        meaning: { en: 'money', zh: '钱' },
        sentences: [
          {
            text: '钱不够。',
            pinyin: 'Qián bú gòu.',
            meaning: { en: 'Not enough money.', zh: '发现钱不够时。' },
          },
          {
            text: '我没带现金。',
            pinyin: 'Wǒ méi dài xiànjīn.',
            meaning: { en: 'I did not bring cash.', zh: '移动支付时代常说。' },
          },
          {
            text: '赚钱不容易。',
            pinyin: 'Zhuàn qián bù róngyì.',
            meaning: { en: 'Making money is not easy.', zh: '日常感叹。' },
          },
        ],
        note: { en: '花钱 is spend money, 赚钱 is earn money. Cash is 现金.', zh: '「花钱」是花钱，「赚钱」是挣钱；现金就叫「现金」。' },
      },
      {
        word: '付款',
        pinyin: 'fù kuǎn',
        meaning: { en: 'to pay', zh: '付款' },
        sentences: [
          {
            text: '我付款。',
            pinyin: 'Wǒ fùkuǎn.',
            meaning: { en: 'I will pay.', zh: '表明自己请客。' },
          },
          {
            text: '怎么付款？',
            pinyin: 'Zěnme fùkuǎn?',
            meaning: { en: 'How do I pay?', zh: '问支付方式。' },
          },
          {
            text: '付款成功。',
            pinyin: 'Fùkuǎn chénggōng.',
            meaning: { en: 'Payment successful.', zh: '手机屏幕提示。' },
          },
        ],
        note: { en: '付款 is the neutral word for paying; 结账 / 买单 (Lesson 4) are more casual.', zh: '「付款」是通用的「支付」；「结账」「买单」（第 4 课）更口语。' },
      },
      {
        word: '扫码',
        pinyin: 'sǎo mǎ',
        meaning: { en: 'to scan a QR code', zh: '扫码' },
        sentences: [
          {
            text: '能扫码吗？',
            pinyin: 'Néng sǎomǎ ma?',
            meaning: { en: 'Can I scan?', zh: '问是否支持扫码。' },
          },
          {
            text: '扫这个码。',
            pinyin: 'Sǎo zhège mǎ.',
            meaning: { en: 'Scan this code.', zh: '店员指向二维码。' },
          },
          {
            text: '我扫你还是你扫我？',
            pinyin: 'Wǒ sǎo nǐ háishì nǐ sǎo wǒ?',
            meaning: { en: 'I scan you or you scan me?', zh: '中国人之间的常见玩笑。' },
          },
        ],
        note: { en: '二维码 is QR code; 扫一扫 means scan it. Both 微信 and 支付宝 use QR payments.', zh: '「二维码」就是 QR code，「扫一扫」是扫描。微信和支付宝都靠扫码付款。' },
      },
      {
        word: '刷卡',
        pinyin: 'shuā kǎ',
        meaning: { en: 'to swipe a card', zh: '刷卡' },
        sentences: [
          {
            text: '能刷卡吗？',
            pinyin: 'Néng shuākǎ ma?',
            meaning: { en: 'Can I pay by card?', zh: '小店常问。' },
          },
          {
            text: '我刷信用卡。',
            pinyin: 'Wǒ shuā xìnyòngkǎ.',
            meaning: { en: 'I will use a credit card.', zh: '说明卡种。' },
          },
          {
            text: '这里不能刷卡。',
            pinyin: 'Zhèlǐ bùnéng shuākǎ.',
            meaning: { en: 'No card payment here.', zh: '小摊常见回答。' },
          },
        ],
        note: { en: '刷 originally means to brush; it now covers swiping, tapping and inserting cards.', zh: '「刷」本义是刷子，现在刷卡包括刷卡、插卡和挥卡支付。' },
      },
      {
        word: '找零',
        pinyin: 'zhǎo líng',
        meaning: { en: 'to give change', zh: '找零' },
        sentences: [
          {
            text: '找零。',
            pinyin: 'Zhǎolíng.',
            meaning: { en: 'Change, please.', zh: '付现金后。' },
          },
          {
            text: '不用找了。',
            pinyin: 'Búyòng zhǎo le.',
            meaning: { en: 'Keep the change.', zh: '给小费或直接不要零钱。' },
          },
          {
            text: '我的零钱呢？',
            pinyin: 'Wǒ de língqián ne?',
            meaning: { en: 'Where is my change?', zh: '没收到零钱时。' },
          },
        ],
        note: { en: '找钱 means to give change; 零钱 is the small change itself.', zh: '「找钱」是找零这个动作；「零钱」指零碎的钱。' },
      },
      {
        word: '袋子',
        pinyin: 'dài zi',
        meaning: { en: 'bag', zh: '袋子' },
        sentences: [
          {
            text: '要个袋子。',
            pinyin: 'Yào ge dàizi.',
            meaning: { en: 'A bag, please.', zh: '买完东西时。' },
          },
          {
            text: '袋子多少钱？',
            pinyin: 'Dàizi duōshao qián?',
            meaning: { en: 'How much is the bag?', zh: '有些店收袋费。' },
          },
          {
            text: '我自带袋子。',
            pinyin: 'Wǒ zìdài dàizi.',
            meaning: { en: 'I brought my own bag.', zh: '环保说法。' },
          },
        ],
        note: { en: '塑料袋 is plastic bag. Many shops now charge for bags, so bringing your own is normal.', zh: '「塑料袋」是塑料袋。很多店现在袋子收费，自带袋子很常见。' },
      },
      {
        word: '试',
        pinyin: 'shì',
        meaning: { en: 'to try, to try on', zh: '试' },
        sentences: [
          {
            text: '我能试试吗？',
            pinyin: 'Wǒ néng shìshi ma?',
            meaning: { en: 'Can I try it on?', zh: '试衣间门口常问。' },
          },
          {
            text: '试一下。',
            pinyin: 'Shì yíxià.',
            meaning: { en: 'Give it a try.', zh: '劝人试试。' },
          },
          {
            text: '这个不合身。',
            pinyin: 'Zhège bù héshēn.',
            meaning: { en: 'It does not fit.', zh: '试完的说明。' },
          },
        ],
        note: { en: 'Reduplicated 试试 sounds casual. 试穿 specifically means trying on clothes.', zh: '重叠说「试试」更随意；「试穿」专指试衣服。' },
      },
      {
        word: '穿',
        pinyin: 'chuān',
        meaning: { en: 'to wear', zh: '穿' },
        sentences: [
          {
            text: '我穿这个好看吗？',
            pinyin: 'Wǒ chuān zhège hǎokàn ma?',
            meaning: { en: 'Does this look good on me?', zh: '试衣时问同伴。' },
          },
          {
            text: '穿大一点。',
            pinyin: 'Chuān dà yìdiǎn.',
            meaning: { en: 'Wear a bigger size.', zh: '建议别人换大号。' },
          },
          {
            text: '这件衣服穿大了。',
            pinyin: 'Zhè jiàn yīfu chuān dà le.',
            meaning: { en: 'This shirt is too big.', zh: '试穿后的评价。' },
          },
        ],
        note: { en: '穿 is for clothes and shoes; 戴 is for hats, glasses and jewellery.', zh: '「穿」用于衣服鞋子；帽子、眼镜、首饰用「戴」。' },
      },
      {
        word: '号',
        pinyin: 'hào',
        meaning: { en: 'size, number', zh: '号' },
        sentences: [
          {
            text: '有大一号吗？',
            pinyin: 'Yǒu dà yí hào ma?',
            meaning: { en: 'Do you have a size up?', zh: '买衣服问尺码。' },
          },
          {
            text: '我穿中号。',
            pinyin: 'Wǒ chuān zhōng hào.',
            meaning: { en: 'I wear medium.', zh: '说明自己的尺码。' },
          },
          {
            text: '这个号不合适。',
            pinyin: 'Zhège hào bù héshì.',
            meaning: { en: 'This size does not work.', zh: '试完不要。' },
          },
        ],
        note: { en: '号 is size or number. Chinese clothes often use S/M/L or numbers like 36/38.', zh: '「号」既是号码也是尺码。服装常用 S/M/L 或 36/38 这样的数字。' },
      },
      {
        word: '颜色',
        pinyin: 'yán sè',
        meaning: { en: 'colour', zh: '颜色' },
        sentences: [
          {
            text: '有什么颜色？',
            pinyin: 'Yǒu shénme yánsè?',
            meaning: { en: 'What colours do you have?', zh: '挑东西时问。' },
          },
          {
            text: '我喜欢黑色。',
            pinyin: 'Wǒ xǐhuan hēisè.',
            meaning: { en: 'I like black.', zh: '说明偏好。' },
          },
          {
            text: '有别的颜色吗？',
            pinyin: 'Yǒu bié de yánsè ma?',
            meaning: { en: 'Do you have other colours?', zh: '想换颜色。' },
          },
        ],
        note: { en: 'Basic colours: 红 hóng, 黄 huáng, 蓝 lán, 绿 lǜ, 黑 hēi, 白 bái.', zh: '基本颜色：红、黄、蓝、绿、黑、白。' },
      },
      {
        word: '换',
        pinyin: 'huàn',
        meaning: { en: 'to exchange, to change', zh: '换' },
        sentences: [
          {
            text: '能换一个吗？',
            pinyin: 'Néng huàn yí ge ma?',
            meaning: { en: 'Can I exchange it?', zh: '东西有问题时。' },
          },
          {
            text: '我想换小号。',
            pinyin: 'Wǒ xiǎng huàn xiǎo hào.',
            meaning: { en: 'I want a smaller size.', zh: '尺码不合适。' },
          },
          {
            text: '换货很方便。',
            pinyin: 'Huànhuò hěn fāngbiàn.',
            meaning: { en: 'Exchanges are easy.', zh: '评价商家服务。' },
          },
        ],
        note: { en: '换货 is exchanging goods; 退货 is returning them for a refund.', zh: '「换货」是换一件；「退货」是退掉拿回钱。' },
      },
      {
        word: '退',
        pinyin: 'tuì',
        meaning: { en: 'to return', zh: '退' },
        sentences: [
          {
            text: '能退吗？',
            pinyin: 'Néng tuì ma?',
            meaning: { en: 'Can I return it?', zh: '想退货时。' },
          },
          {
            text: '我要退货。',
            pinyin: 'Wǒ yào tuìhuò.',
            meaning: { en: 'I want a refund.', zh: '明确表达。' },
          },
          {
            text: '七天无理由退货。',
            pinyin: 'Qī tiān wú lǐyóu tuìhuò.',
            meaning: { en: 'Seven-day no-questions returns.', zh: '电商常见标语。' },
          },
        ],
        note: { en: '退款 means refunding money. Online shopping in China usually offers 七天无理由退货.', zh: '「退款」是退钱。国内电商通常有「七天无理由退货」。' },
      },
      {
        word: '打折',
        pinyin: 'dǎ zhé',
        meaning: { en: 'to give a discount', zh: '打折' },
        sentences: [
          {
            text: '打折吗？',
            pinyin: 'Dǎzhé ma?',
            meaning: { en: 'Is there a discount?', zh: '付款前问。' },
          },
          {
            text: '打八折。',
            pinyin: 'Dǎ bā zhé.',
            meaning: { en: 'Twenty percent off.', zh: '八折＝付原价的 80%。' },
          },
          {
            text: '什么时候打折？',
            pinyin: 'Shénme shíhou dǎzhé?',
            meaning: { en: 'When is the sale?', zh: '等促销时问。' },
          },
        ],
        note: { en: '八折 means paying 80% (20% off), 半价 means half price. Big sales cluster around 双十一.', zh: '「八折」是付八成（便宜 20%），「半价」是一半价。大促销集中在双十一。' },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-getting-around',
    date: '2026-12-04',
    theme: { en: 'Getting around', zh: '打车与问路' },
    level: 'beginner',
    title: { en: 'Getting Around: 20 Chinese Words You\'ll Actually Use', zh: '打车与问路：20 个真用得上的中文词' },
    description: { en: 'Take a taxi and ask your way in Chinese: hailing a car, giving directions, reading traffic lights, dealing with jams and paying the fare. Twenty high-frequency words with three real sentences each.', zh: '用中文打车问路：叫车、指方向、看红绿灯、堵车、付车费。20 个高频词，每词三句真实例句。' },
    goal: { en: 'Today\'s goal: hail a ride, give directions and pay the fare using 20 everyday words.', zh: '今日目标：用 20 个常用词完成叫车、指路和付车费。' },
    words: [
      {
        word: '打车',
        pinyin: 'dǎ chē',
        meaning: { en: 'to hail a taxi, to ride-hail', zh: '打车' },
        sentences: [
          {
            text: '我要打车。',
            pinyin: 'Wǒ yào dǎchē.',
            meaning: { en: 'I need a taxi.', zh: '说明要叫车。' },
          },
          {
            text: '这儿能打车吗？',
            pinyin: 'Zhèr néng dǎchē ma?',
            meaning: { en: 'Can I get a taxi here?', zh: '问路边能不能叫到车。' },
          },
          {
            text: '打车多少钱？',
            pinyin: 'Dǎchē duōshao qián?',
            meaning: { en: 'How much is a taxi?', zh: '问大致费用。' },
          },
        ],
        note: { en: '打车 covers both hailing a taxi and using ride-hailing apps like 滴滴.', zh: '「打车」既包括路边拦车，也包括用滴滴这类网约车。' },
      },
      {
        word: '上车',
        pinyin: 'shàng chē',
        meaning: { en: 'to get in the car', zh: '上车' },
        sentences: [
          {
            text: '上车吧。',
            pinyin: 'Shàng chē ba.',
            meaning: { en: 'Get in.', zh: '司机或同伴说。' },
          },
          {
            text: '我在上车。',
            pinyin: 'Wǒ zài shàngchē.',
            meaning: { en: 'I am getting in.', zh: '电话里说明位置。' },
          },
          {
            text: '先上车再说。',
            pinyin: 'Xiān shàngchē zài shuō.',
            meaning: { en: 'Get in first, we will talk later.', zh: '催促时说。' },
          },
        ],
        note: { en: '上车 is get in; 下车 is get out. 车 covers cars, buses and trains.', zh: '「上车」是上车，「下车」是下车；「车」泛指各种车。' },
      },
      {
        word: '下车',
        pinyin: 'xià chē',
        meaning: { en: 'to get out of the car', zh: '下车' },
        sentences: [
          {
            text: '我要下车。',
            pinyin: 'Wǒ yào xiàchē.',
            meaning: { en: 'I want to get out.', zh: '告诉司机。' },
          },
          {
            text: '在前方下车。',
            pinyin: 'Zài qiánfāng xiàchē.',
            meaning: { en: 'Drop me up ahead.', zh: '指定下车点。' },
          },
          {
            text: '下车小心。',
            pinyin: 'Xiàchē xiǎoxīn.',
            meaning: { en: 'Watch your step getting out.', zh: '司机的提醒。' },
          },
        ],
        note: { en: 'You can also say 到了 or 停一下 to tell the driver you have arrived.', zh: '也可以说「到了」或「停一下」告诉司机到了。' },
      },
      {
        word: '师傅',
        pinyin: 'shī fu',
        meaning: { en: 'driver, skilled worker (polite)', zh: '师傅' },
        sentences: [
          {
            text: '师傅，到机场。',
            pinyin: 'Shīfu, dào jīchǎng.',
            meaning: { en: 'Driver, to the airport.', zh: '上车后说目的地。' },
          },
          {
            text: '师傅，绕一下。',
            pinyin: 'Shīfu, rào yíxià.',
            meaning: { en: 'Driver, could you take a detour?', zh: '要求改路线。' },
          },
          {
            text: '谢谢师傅。',
            pinyin: 'Xièxie shīfu.',
            meaning: { en: 'Thanks, driver.', zh: '下车时道谢。' },
          },
        ],
        note: { en: '师傅 is the standard friendly address for taxi drivers and delivery workers; 司机 is the neutral noun.', zh: '叫司机「师傅」最自然亲切；「司机」是中性的名词。' },
      },
      {
        word: '到',
        pinyin: 'dào',
        meaning: { en: 'to arrive, to reach', zh: '到' },
        sentences: [
          {
            text: '到了吗？',
            pinyin: 'Dào le ma?',
            meaning: { en: 'Are we there yet?', zh: '路上常问。' },
          },
          {
            text: '到地铁站。',
            pinyin: 'Dào dìtiězhàn.',
            meaning: { en: 'To the subway station.', zh: '报目的地。' },
          },
          {
            text: '快到了。',
            pinyin: 'Kuài dào le.',
            meaning: { en: 'Almost there.', zh: '司机回应。' },
          },
        ],
        note: { en: '到 means arrive; 到了 = we are here. Pair with 快 for almost.', zh: '「到」是到达；「到了」就是到了；加「快」表示快到了。' },
      },
      {
        word: '左',
        pinyin: 'zuǒ',
        meaning: { en: 'left', zh: '左' },
        sentences: [
          {
            text: '往左拐。',
            pinyin: 'Wǎng zuǒ guǎi.',
            meaning: { en: 'Turn left.', zh: '指路基本句。' },
          },
          {
            text: '左边是银行。',
            pinyin: 'Zuǒbiān shì yínháng.',
            meaning: { en: 'The bank is on the left.', zh: '描述位置。' },
          },
          {
            text: '靠左走。',
            pinyin: 'Kào zuǒ zǒu.',
            meaning: { en: 'Keep to the left.', zh: '走路或开车。' },
          },
        ],
        note: { en: '左 left, 右 right. 往左 means towards the left.', zh: '「左」是左，「右」是右；「往左」是往左方向。' },
      },
      {
        word: '右',
        pinyin: 'yòu',
        meaning: { en: 'right', zh: '右' },
        sentences: [
          {
            text: '往右拐。',
            pinyin: 'Wǎng yòu guǎi.',
            meaning: { en: 'Turn right.', zh: '指路基本句。' },
          },
          {
            text: '右边第二个。',
            pinyin: 'Yòubiān dì-èr ge.',
            meaning: { en: 'The second one on the right.', zh: '找门牌号。' },
          },
          {
            text: '右转后直行。',
            pinyin: 'Yòu zhuǎn hòu zhíxíng.',
            meaning: { en: 'Turn right then go straight.', zh: '完整指路。' },
          },
        ],
        note: { en: '右 is right; 右手 is right hand. 右转 means turn right.', zh: '「右」是右；「右转」是右转。' },
      },
      {
        word: '直走',
        pinyin: 'zhí zǒu',
        meaning: { en: 'to go straight', zh: '直走' },
        sentences: [
          {
            text: '一直直走。',
            pinyin: 'Yìzhí zhí zǒu.',
            meaning: { en: 'Keep going straight.', zh: '最常用指路句。' },
          },
          {
            text: '直走两百米。',
            pinyin: 'Zhí zǒu liǎngbǎi mǐ.',
            meaning: { en: 'Go straight for two hundred metres.', zh: '给出距离。' },
          },
          {
            text: '直走就到了。',
            pinyin: 'Zhí zǒu jiù dào le.',
            meaning: { en: 'Straight ahead and you are there.', zh: '简单指路。' },
          },
        ],
        note: { en: '直走 / 直行 both mean go straight; 一直 emphasizes continuously.', zh: '「直走」「直行」都是直行；「一直」强调一直走。' },
      },
      {
        word: '拐',
        pinyin: 'guǎi',
        meaning: { en: 'to turn', zh: '拐' },
        sentences: [
          {
            text: '前面拐弯。',
            pinyin: 'Qiánmiàn guǎiwān.',
            meaning: { en: 'There is a turn ahead.', zh: '提醒路况。' },
          },
          {
            text: '拐过去就到了。',
            pinyin: 'Guǎi guòqù jiù dào le.',
            meaning: { en: 'Turn the corner and you are there.', zh: '指路。' },
          },
          {
            text: '别拐错了。',
            pinyin: 'Bié guǎi cuò le.',
            meaning: { en: 'Do not turn the wrong way.', zh: '怕走错时。' },
          },
        ],
        note: { en: '拐弯 is to turn a corner; 拐角 is the corner itself.', zh: '「拐弯」是转弯；「拐角」是转角那个地方。' },
      },
      {
        word: '路口',
        pinyin: 'lù kǒu',
        meaning: { en: 'intersection', zh: '路口' },
        sentences: [
          {
            text: '在路口等。',
            pinyin: 'Zài lùkǒu děng.',
            meaning: { en: 'Wait at the intersection.', zh: '约见面地点。' },
          },
          {
            text: '前面路口左转。',
            pinyin: 'Qiánmiàn lùkǒu zuǒ zhuǎn.',
            meaning: { en: 'Turn left at the next intersection.', zh: '指路。' },
          },
          {
            text: '这个路口很堵。',
            pinyin: 'Zhège lùkǒu hěn dǔ.',
            meaning: { en: 'This intersection is jammed.', zh: '吐槽路况。' },
          },
        ],
        note: { en: '路口 is where roads meet; 十字路口 is a crossroads.', zh: '「路口」是路口；「十字路口」是十字交叉路口。' },
      },
      {
        word: '红绿灯',
        pinyin: 'hóng lǜ dēng',
        meaning: { en: 'traffic light', zh: '红绿灯' },
        sentences: [
          {
            text: '等红绿灯。',
            pinyin: 'Děng hónglǜdēng.',
            meaning: { en: 'Wait for the light.', zh: '过马路前。' },
          },
          {
            text: '红绿灯坏了。',
            pinyin: 'Hónglǜdēng huài le.',
            meaning: { en: 'The traffic light is broken.', zh: '解释堵车。' },
          },
          {
            text: '看红绿灯走。',
            pinyin: 'Kàn hónglǜdēng zǒu.',
            meaning: { en: 'Follow the traffic light.', zh: '提醒守规则。' },
          },
        ],
        note: { en: '红 = red, 绿 = green; the full phrase literally means red-green light.', zh: '「红绿灯」字面是红绿灯，中文就这么叫。' },
      },
      {
        word: '堵车',
        pinyin: 'dǔ chē',
        meaning: { en: 'traffic jam', zh: '堵车' },
        sentences: [
          {
            text: '堵车了。',
            pinyin: 'Dǔchē le.',
            meaning: { en: 'We are stuck in traffic.', zh: '路上抱怨。' },
          },
          {
            text: '前面堵车。',
            pinyin: 'Qiánmiàn dǔchē.',
            meaning: { en: 'There is a jam ahead.', zh: '提醒改路线。' },
          },
          {
            text: '堵了半小时。',
            pinyin: 'Dǔ le bàn xiǎoshí.',
            meaning: { en: 'Stuck for half an hour.', zh: '吐槽时间。' },
          },
        ],
        note: { en: '堵 means blocked; 堵车 is a traffic jam. Compare 忙死了 from Lesson 3.', zh: '「堵」是堵住；「堵车」就是塞车。和第 3 课的「忙死了」一样能夸张。' },
      },
      {
        word: '导航',
        pinyin: 'dǎo háng',
        meaning: { en: 'navigation, GPS', zh: '导航' },
        sentences: [
          {
            text: '开导航吧。',
            pinyin: 'Kāi dǎoháng ba.',
            meaning: { en: 'Turn on navigation.', zh: '不认路时。' },
          },
          {
            text: '跟着导航走。',
            pinyin: 'Gēnzhe dǎoháng zǒu.',
            meaning: { en: 'Follow the GPS.', zh: '让司机照着走。' },
          },
          {
            text: '导航说往右。',
            pinyin: 'Dǎoháng shuō wǎng yòu.',
            meaning: { en: 'The GPS says turn right.', zh: '转述导航。' },
          },
        ],
        note: { en: '导航 refers to GPS apps; 高德地图 and 百度地图 are the most common in China.', zh: '「导航」指导航软件；国内常用高德地图和百度地图。' },
      },
      {
        word: '停车',
        pinyin: 'tíng chē',
        meaning: { en: 'to park, to stop the car', zh: '停车' },
        sentences: [
          {
            text: '能停车吗？',
            pinyin: 'Néng tíngchē ma?',
            meaning: { en: 'Can I park here?', zh: '找车位时。' },
          },
          {
            text: '前面停车。',
            pinyin: 'Qiánmiàn tíngchē.',
            meaning: { en: 'Stop up ahead.', zh: '告诉司机。' },
          },
          {
            text: '这里不能停车。',
            pinyin: 'Zhèlǐ bùnéng tíngchē.',
            meaning: { en: 'No parking here.', zh: '看到禁停标志。' },
          },
        ],
        note: { en: '停 is stop; 停车场 is a car park. 停一下 means stop for a moment.', zh: '「停」是停下；「停车场」是停车场；「停一下」是停一会儿。' },
      },
      {
        word: '远',
        pinyin: 'yuǎn',
        meaning: { en: 'far', zh: '远' },
        sentences: [
          {
            text: '远吗？',
            pinyin: 'Yuǎn ma?',
            meaning: { en: 'Is it far?', zh: '问路程。' },
          },
          {
            text: '不太远。',
            pinyin: 'Bú tài yuǎn.',
            meaning: { en: 'Not too far.', zh: '安慰同伴。' },
          },
          {
            text: '离这儿很远。',
            pinyin: 'Lí zhèr hěn yuǎn.',
            meaning: { en: 'It is far from here.', zh: '说明距离。' },
          },
        ],
        note: { en: '远 far, 近 near. 离…很远 means far from a place.', zh: '「远」是远，「近」是近；「离…很远」是离某地很远。' },
      },
      {
        word: '近',
        pinyin: 'jìn',
        meaning: { en: 'near, close', zh: '近' },
        sentences: [
          {
            text: '很近，走走就到。',
            pinyin: 'Hěn jìn, zǒuzou jiù dào.',
            meaning: { en: 'It is close, just a short walk.', zh: '指路。' },
          },
          {
            text: '最近的地铁站在哪儿？',
            pinyin: 'Zuìjìn de dìtiězhàn zài nǎr?',
            meaning: { en: 'Where is the nearest subway station?', zh: '找最近的站。' },
          },
          {
            text: '近一点的好。',
            pinyin: 'Jìn yìdiǎn de hǎo.',
            meaning: { en: 'A closer one is better.', zh: '二选一时。' },
          },
        ],
        note: { en: '近 means near; 最近 means both nearest and recently — context decides.', zh: '「近」是近；「最近」既可以是「最近的距离」，也可以是「最近（ lately）」，看语境。' },
      },
      {
        word: '分钟',
        pinyin: 'fēn zhōng',
        meaning: { en: 'minute', zh: '分钟' },
        sentences: [
          {
            text: '十分钟就到。',
            pinyin: 'Shí fēnzhōng jiù dào.',
            meaning: { en: 'Ten minutes and we are there.', zh: '司机估计时间。' },
          },
          {
            text: '还要几分钟？',
            pinyin: 'Hái yào jǐ fēnzhōng?',
            meaning: { en: 'How many more minutes?', zh: '催问路程。' },
          },
          {
            text: '等五分钟。',
            pinyin: 'Děng wǔ fēnzhōng.',
            meaning: { en: 'Wait five minutes.', zh: '约定等待。' },
          },
        ],
        note: { en: '分钟 is minute; 小时 is hour. 快 / 差 + number + 分钟 tells time.', zh: '「分钟」是分钟，「小时」是小时；说时间常用「快…分」「差…分」。' },
      },
      {
        word: '车费',
        pinyin: 'chē fèi',
        meaning: { en: 'fare', zh: '车费' },
        sentences: [
          {
            text: '车费多少？',
            pinyin: 'Chēfèi duōshao?',
            meaning: { en: 'How much is the fare?', zh: '下车前问。' },
          },
          {
            text: '我付车费。',
            pinyin: 'Wǒ fù chēfèi.',
            meaning: { en: 'I will pay the fare.', zh: '抢着付钱。' },
          },
          {
            text: '车费太贵了。',
            pinyin: 'Chēfèi tài guì le.',
            meaning: { en: 'The fare is too expensive.', zh: '吐槽打车贵。' },
          },
        ],
        note: { en: '费 means fee: 车费 fare, 话费 phone bill, 学费 tuition.', zh: '「费」是费用：车费、话费、学费。' },
      },
      {
        word: '停一下',
        pinyin: 'tíng yíxià',
        meaning: { en: 'stop for a moment', zh: '停一下' },
        sentences: [
          {
            text: '师傅，停一下。',
            pinyin: 'Shīfu, tíng yíxià.',
            meaning: { en: 'Driver, please stop here.', zh: '让司机靠边。' },
          },
          {
            text: '在这儿停一下。',
            pinyin: 'Zài zhèr tíng yíxià.',
            meaning: { en: 'Stop right here.', zh: '指定地点。' },
          },
          {
            text: '先停一下，我去买水。',
            pinyin: 'Xiān tíng yíxià, wǒ qù mǎi shuǐ.',
            meaning: { en: 'Stop for a sec, I will buy water.', zh: '中途暂停。' },
          },
        ],
        note: { en: '一下 makes a request sound brief and polite — the same pattern as 等一下 / 试一下.', zh: '「一下」让请求显得短而客气，和「等一下」「试一下」同理。' },
      },
      {
        word: '送',
        pinyin: 'sòng',
        meaning: { en: 'to deliver, to take someone', zh: '送' },
        sentences: [
          {
            text: '能送到门口吗？',
            pinyin: 'Néng sòng dào ménkǒu ma?',
            meaning: { en: 'Can you drop me at the door?', zh: '请求送到具体位置。' },
          },
          {
            text: '我送你回去。',
            pinyin: 'Wǒ sòng nǐ huíqù.',
            meaning: { en: 'I will take you home.', zh: '朋友之间。' },
          },
          {
            text: '送到机场多少钱？',
            pinyin: 'Sòng dào jīchǎng duōshao qián?',
            meaning: { en: 'How much to the airport?', zh: '问包车价。' },
          },
        ],
        note: { en: '送 is to escort or deliver; 送人 is see someone off, 外卖送餐 is food delivery.', zh: '「送」是送人/送货；「送人」是送人离开，「送餐」是送外卖。' },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-office-work',
    date: '2026-12-04',
    theme: { en: 'Office & work', zh: '办公室与工作' },
    level: 'beginner',
    title: { en: 'At Work: 20 Chinese Words You\'ll Actually Use', zh: '办公室与工作：20 个真用得上的中文词' },
    description: { en: 'The Chinese you actually use at work: starting and finishing the day, meetings, deadlines, files, messages and asking for leave. Twenty high-frequency words with three real sentences each.', zh: '工作中真的会说的中文：上下班、开会、赶截止、发文件、回消息、请假。20 个高频词，每词三句真实例句。' },
    goal: { en: 'Today\'s goal: handle a workday in Chinese using 20 everyday office words.', zh: '今日目标：用 20 个办公室高频词撑起一个工作日。' },
    words: [
      {
        word: '上班',
        pinyin: 'shàng bān',
        meaning: { en: 'to go to work', zh: '上班' },
        sentences: [
          {
            text: '你几点上班？',
            pinyin: 'Nǐ jǐ diǎn shàngbān?',
            meaning: { en: 'What time do you start work?', zh: '问对方作息。' },
          },
          {
            text: '我明天上班。',
            pinyin: 'Wǒ míngtiān shàngbān.',
            meaning: { en: 'I work tomorrow.', zh: '说明安排。' },
          },
          {
            text: '上班路上堵车。',
            pinyin: 'Shàngbān lùshang dǔchē.',
            meaning: { en: 'Stuck in traffic on the way to work.', zh: '通勤吐槽，堵车见第 6 课。' },
          },
        ],
        note: { en: '上班 is go to work; 下班 is finish work. 上班 also means being at work.', zh: '「上班」是去上班，「下班」是下班；「在上班」表示正在工作。' },
      },
      {
        word: '下班',
        pinyin: 'xià bān',
        meaning: { en: 'to finish work', zh: '下班' },
        sentences: [
          {
            text: '你几点下班？',
            pinyin: 'Nǐ jǐ diǎn xiàbān?',
            meaning: { en: 'When do you finish work?', zh: '约人吃饭前问。' },
          },
          {
            text: '我六点下班。',
            pinyin: 'Wǒ liù diǎn xiàbān.',
            meaning: { en: 'I finish at six.', zh: '说明时间。' },
          },
          {
            text: '下班一起吃饭吧。',
            pinyin: 'Xiàbān yìqǐ chīfàn ba.',
            meaning: { en: 'Let us eat after work.', zh: '同事间邀约。' },
          },
        ],
        note: { en: '下班 means leaving work; 下班了 can simply mean the workday is over.', zh: '「下班」是下班；「下班了」也可以只是说下班了。' },
      },
      {
        word: '开会',
        pinyin: 'kāi huì',
        meaning: { en: 'to hold a meeting', zh: '开会' },
        sentences: [
          {
            text: '十点开会。',
            pinyin: 'Shí diǎn kāihuì.',
            meaning: { en: 'Meeting at ten.', zh: '日程通知。' },
          },
          {
            text: '会开完了。',
            pinyin: 'Huì kāiwán le.',
            meaning: { en: 'The meeting is over.', zh: '开完会说明。' },
          },
          {
            text: '今天开了三个会。',
            pinyin: 'Jīntiān kāi le sān ge huì.',
            meaning: { en: 'Three meetings today.', zh: '吐槽会多。' },
          },
        ],
        note: { en: 'A meeting is 会议 or just 会; 开会 is the verb. 开完会 means after the meeting.', zh: '「会议」是会议名词，「开会」是动词；「开完会」是开完会之后。' },
      },
      {
        word: '加班',
        pinyin: 'jiā bān',
        meaning: { en: 'to work overtime', zh: '加班' },
        sentences: [
          {
            text: '今天要加班。',
            pinyin: 'Jīntiān yào jiābān.',
            meaning: { en: 'Overtime today.', zh: '通知家人。' },
          },
          {
            text: '加班到十点。',
            pinyin: 'Jiābān dào shí diǎn.',
            meaning: { en: 'Overtime until ten.', zh: '说明时长。' },
          },
          {
            text: '加班费有吗？',
            pinyin: 'Jiābānfèi yǒu ma?',
            meaning: { en: 'Is there overtime pay?', zh: '关心报酬。' },
          },
        ],
        note: { en: '加 means add; 加班 is added work hours. 加班费 is overtime pay.', zh: '「加」是增加；「加班」是加时间；「加班费」是加班工资。' },
      },
      {
        word: '工作',
        pinyin: 'gōng zuò',
        meaning: { en: 'work, job', zh: '工作' },
        sentences: [
          {
            text: '你的工作是什么？',
            pinyin: 'Nǐ de gōngzuò shì shénme?',
            meaning: { en: 'What is your job?', zh: '初次见面问。' },
          },
          {
            text: '我在找新工作。',
            pinyin: 'Wǒ zài zhǎo xīn gōngzuò.',
            meaning: { en: 'I am looking for a new job.', zh: '说明近况。' },
          },
          {
            text: '工作很忙。',
            pinyin: 'Gōngzuò hěn máng.',
            meaning: { en: 'Work is busy.', zh: '忙见第 3 课。' },
          },
        ],
        note: { en: '工作 is both the job and the activity. 找工作 means job hunting.', zh: '「工作」既是工作这件事也是职位；「找工作」是找工作。' },
      },
      {
        word: '项目',
        pinyin: 'xiàng mù',
        meaning: { en: 'project', zh: '项目' },
        sentences: [
          {
            text: '这个项目很急。',
            pinyin: 'Zhège xiàngmù hěn jí.',
            meaning: { en: 'This project is urgent.', zh: '说明优先级。' },
          },
          {
            text: '项目下周开始。',
            pinyin: 'Xiàngmù xià zhōu kāishǐ.',
            meaning: { en: 'The project starts next week.', zh: '排期。' },
          },
          {
            text: '你在做什么项目？',
            pinyin: 'Nǐ zài zuò shénme xiàngmù?',
            meaning: { en: 'What project are you on?', zh: '同事寒暄。' },
          },
        ],
        note: { en: '项目 is a project; 项目经理 is project manager. 急 means urgent.', zh: '「项目」是项目；「项目经理」是项目经理；「急」是急。' },
      },
      {
        word: '文件',
        pinyin: 'wén jiàn',
        meaning: { en: 'file, document', zh: '文件' },
        sentences: [
          {
            text: '把文件发我。',
            pinyin: 'Bǎ wénjiàn fā wǒ.',
            meaning: { en: 'Send me the file.', zh: '工作群常见。' },
          },
          {
            text: '文件在哪儿？',
            pinyin: 'Wénjiàn zài nǎr?',
            meaning: { en: 'Where is the file?', zh: '找不到时。' },
          },
          {
            text: '这个文件太大了。',
            pinyin: 'Zhège wénjiàn tài dà le.',
            meaning: { en: 'This file is too big.', zh: '上传失败时。' },
          },
        ],
        note: { en: '文件 also means official document outside work. 文件夹 is folder.', zh: '「文件」也可指公文；「文件夹」是文件夹。' },
      },
      {
        word: '发',
        pinyin: 'fā',
        meaning: { en: 'to send, to post', zh: '发' },
        sentences: [
          {
            text: '我发你微信。',
            pinyin: 'Wǒ fā nǐ Wēixìn.',
            meaning: { en: 'I will send it on WeChat.', zh: '工作沟通常用。' },
          },
          {
            text: '发给我看看。',
            pinyin: 'Fā gěi wǒ kànkan.',
            meaning: { en: 'Send it to me to look at.', zh: '请求查看。' },
          },
          {
            text: '邮件发完了。',
            pinyin: 'Yóujiàn fā wán le.',
            meaning: { en: 'The email is sent.', zh: '报告进度。' },
          },
        ],
        note: { en: '发 means send or post: 发消息 send a message, 发邮件 send an email, 发朋友圈 post on Moments.', zh: '「发」既能发送也能发布：发消息、发邮件、发朋友圈。' },
      },
      {
        word: '消息',
        pinyin: 'xiāo xi',
        meaning: { en: 'message, news', zh: '消息' },
        sentences: [
          {
            text: '我没看到消息。',
            pinyin: 'Wǒ méi kàndào xiāoxi.',
            meaning: { en: 'I did not see the message.', zh: '解释没回。' },
          },
          {
            text: '消息发错了。',
            pinyin: 'Xiāoxi fā cuò le.',
            meaning: { en: 'Wrong message.', zh: '发错群时。' },
          },
          {
            text: '有新消息。',
            pinyin: 'Yǒu xīn xiāoxi.',
            meaning: { en: 'New message.', zh: '手机提示。' },
          },
        ],
        note: { en: '消息 is a message or news. 回消息 is reply to a message.', zh: '「消息」是消息；「回消息」是回消息。' },
      },
      {
        word: '邮件',
        pinyin: 'yóu jiàn',
        meaning: { en: 'email', zh: '邮件' },
        sentences: [
          {
            text: '我给你发邮件。',
            pinyin: 'Wǒ gěi nǐ fā yóujiàn.',
            meaning: { en: 'I will email you.', zh: '正式沟通。' },
          },
          {
            text: '邮件收到了。',
            pinyin: 'Yóujiàn shōudào le.',
            meaning: { en: 'Email received.', zh: '确认收到。' },
          },
          {
            text: '查一下邮箱。',
            pinyin: 'Chá yíxià yóuxiāng.',
            meaning: { en: 'Check your inbox.', zh: '邮箱是 yóuxiāng。' },
          },
        ],
        note: { en: '邮件 is email (also postal mail in formal contexts); 邮箱 is mailbox.', zh: '「邮件」是邮件；「邮箱」是邮箱。' },
      },
      {
        word: '截止',
        pinyin: 'jié zhǐ',
        meaning: { en: 'deadline, to close', zh: '截止' },
        sentences: [
          {
            text: '什么时候截止？',
            pinyin: 'Shénme shíhou jiézhǐ?',
            meaning: { en: 'When is the deadline?', zh: '问交期。' },
          },
          {
            text: '明天截止。',
            pinyin: 'Míngtiān jiézhǐ.',
            meaning: { en: 'Deadline is tomorrow.', zh: '催促进度。' },
          },
          {
            text: '截止日期是周五。',
            pinyin: 'Jiézhǐ rìqī shì zhōuwǔ.',
            meaning: { en: 'The deadline is Friday.', zh: '明确通知。' },
          },
        ],
        note: { en: '截止 marks a deadline; 报名截止 means registration closes.', zh: '「截止」是到点结束；「报名截止」是报名结束。' },
      },
      {
        word: '请假',
        pinyin: 'qǐng jià',
        meaning: { en: 'to ask for leave', zh: '请假' },
        sentences: [
          {
            text: '我想请一天假。',
            pinyin: 'Wǒ xiǎng qǐng yì tiān jià.',
            meaning: { en: 'I want one day off.', zh: '向老板说。' },
          },
          {
            text: '你请假了吗？',
            pinyin: 'Nǐ qǐngjià le ma?',
            meaning: { en: 'Did you take leave?', zh: '问同事。' },
          },
          {
            text: '生病要请假。',
            pinyin: 'Shēngbìng yào qǐngjià.',
            meaning: { en: 'If you are ill, take leave.', zh: '生病见第 8 课。' },
          },
        ],
        note: { en: '请 means request; 假 is leave. 请假 is the standard way to say you are off work.', zh: '「请」是请求，「假」是假期；「请假」就是请假。' },
      },
      {
        word: '同事',
        pinyin: 'tóng shì',
        meaning: { en: 'colleague', zh: '同事' },
        sentences: [
          {
            text: '这是我的同事。',
            pinyin: 'Zhè shì wǒ de tóngshì.',
            meaning: { en: 'This is my colleague.', zh: '介绍别人。' },
          },
          {
            text: '同事帮了我。',
            pinyin: 'Tóngshì bāng le wǒ.',
            meaning: { en: 'A colleague helped me.', zh: '表达感谢。' },
          },
          {
            text: '和新同事吃饭。',
            pinyin: 'Hé xīn tóngshì chīfàn.',
            meaning: { en: 'Dinner with a new colleague.', zh: '团建场景。' },
          },
        ],
        note: { en: '同事 is colleague; 同 means same, 事 means matter — literally people sharing work.', zh: '「同事」字面是一起做事的人。' },
      },
      {
        word: '老板',
        pinyin: 'lǎo bǎn',
        meaning: { en: 'boss', zh: '老板' },
        sentences: [
          {
            text: '老板同意了。',
            pinyin: 'Lǎobǎn tóngyì le.',
            meaning: { en: 'The boss agreed.', zh: '汇报结果。' },
          },
          {
            text: '我要问老板。',
            pinyin: 'Wǒ yào wèn lǎobǎn.',
            meaning: { en: 'I need to ask the boss.', zh: '表示做不了主。' },
          },
          {
            text: '老板今天不在。',
            pinyin: 'Lǎobǎn jīntiān bú zài.',
            meaning: { en: 'The boss is not in today.', zh: '说明情况。' },
          },
        ],
        note: { en: '老板 is boss and also a polite address for shop owners.', zh: '「老板」既是老板，也是称呼店主的客气说法。' },
      },
      {
        word: '搞定',
        pinyin: 'gǎo dìng',
        meaning: { en: 'to get it done', zh: '搞定' },
        sentences: [
          {
            text: '搞定了！',
            pinyin: 'Gǎodìng le!',
            meaning: { en: 'Done!', zh: '完成任务。' },
          },
          {
            text: '什么时候能搞定？',
            pinyin: 'Shénme shíhou néng gǎodìng?',
            meaning: { en: 'When can you finish it?', zh: '催进度。' },
          },
          {
            text: '这件事我来搞定。',
            pinyin: 'Zhè jiàn shì wǒ lái gǎodìng.',
            meaning: { en: 'I will handle this.', zh: '主动揽活。' },
          },
        ],
        note: { en: '搞定 is casual and very common at work; formal alternatives are 完成 / 解决.', zh: '「搞定」很口语，正式场合用「完成」「解决」。' },
      },
      {
        word: '交',
        pinyin: 'jiāo',
        meaning: { en: 'to hand in, to submit', zh: '交' },
        sentences: [
          {
            text: '明天交报告。',
            pinyin: 'Míngtiān jiāo bàogào.',
            meaning: { en: 'Submit the report tomorrow.', zh: '布置任务。' },
          },
          {
            text: '我交了。',
            pinyin: 'Wǒ jiāo le.',
            meaning: { en: 'I submitted it.', zh: '回复进度。' },
          },
          {
            text: '交给你了。',
            pinyin: 'Jiāo gěi nǐ le.',
            meaning: { en: 'It is in your hands.', zh: '转交任务。' },
          },
        ],
        note: { en: '交 is hand in or hand over; 交作业 is hand in homework, 交差 is meet a requirement.', zh: '「交」是上交或交给；「交作业」「交差」都常用。' },
      },
      {
        word: '改',
        pinyin: 'gǎi',
        meaning: { en: 'to change, to revise', zh: '改' },
        sentences: [
          {
            text: '改一下这个文件。',
            pinyin: 'Gǎi yíxià zhège wénjiàn.',
            meaning: { en: 'Revise this file.', zh: '提修改意见。' },
          },
          {
            text: '改好了。',
            pinyin: 'Gǎi hǎo le.',
            meaning: { en: 'Revised.', zh: '交回修改稿。' },
          },
          {
            text: '第三版了，还要改？',
            pinyin: 'Dì-sān bǎn le, hái yào gǎi?',
            meaning: { en: 'Third version and still changes?', zh: '吐槽返工。' },
          },
        ],
        note: { en: '改 is change or revise; 改天 means some other day, not revise a day.', zh: '「改」是修改；但「改天」是「改天再说」的改天，不是改日期。' },
      },
      {
        word: '确认',
        pinyin: 'què rèn',
        meaning: { en: 'to confirm', zh: '确认' },
        sentences: [
          {
            text: '确认一下时间。',
            pinyin: 'Quèrèn yíxià shíjiān.',
            meaning: { en: 'Confirm the time.', zh: '开会前。' },
          },
          {
            text: '我确认了。',
            pinyin: 'Wǒ quèrèn le.',
            meaning: { en: 'I confirmed it.', zh: '回复。' },
          },
          {
            text: '请确认收到。',
            pinyin: 'Qǐng quèrèn shōudào.',
            meaning: { en: 'Please confirm receipt.', zh: '邮件结尾。' },
          },
        ],
        note: { en: '确认 is the standard word for confirming plans, orders and receipts.', zh: '「确认」用于确认时间、订单、收到等。' },
      },
      {
        word: '汇报',
        pinyin: 'huì bào',
        meaning: { en: 'to report, briefing', zh: '汇报' },
        sentences: [
          {
            text: '跟我汇报一下。',
            pinyin: 'Gēn wǒ huìbào yíxià.',
            meaning: { en: 'Give me a quick update.', zh: '老板要进度。' },
          },
          {
            text: '汇报完了。',
            pinyin: 'Huìbào wán le.',
            meaning: { en: 'Report finished.', zh: '汇报结束。' },
          },
          {
            text: '周会汇报进度。',
            pinyin: 'Zhōuhuì huìbào jìndù.',
            meaning: { en: 'Report progress at the weekly meeting.', zh: '周会场景。' },
          },
        ],
        note: { en: '汇报 is a work report to a superior; 报告 can also be a written report.', zh: '「汇报」是向上汇报；「报告」也可以是书面报告。' },
      },
      {
        word: '辛苦',
        pinyin: 'xīn kǔ',
        meaning: { en: 'hard work, thanks for your effort', zh: '辛苦' },
        sentences: [
          {
            text: '辛苦了！',
            pinyin: 'Xīnkǔ le!',
            meaning: { en: 'Thanks for your hard work!', zh: '对同事或快递员说。' },
          },
          {
            text: '辛苦你了。',
            pinyin: 'Xīnkǔ nǐ le.',
            meaning: { en: 'Thank you for the effort.', zh: '更具体地道谢。' },
          },
          {
            text: '这周很辛苦。',
            pinyin: 'Zhè zhōu hěn xīnkǔ.',
            meaning: { en: 'This week has been tough.', zh: '吐槽工作量。' },
          },
        ],
        note: { en: '辛苦了 is a standard, warm thank-you to anyone who did something for you — not literally \'you suffered\'.', zh: '「辛苦了」是常用道谢，不是字面「你受苦了」。' },
      },
    ],
  },
  {
    slug: '10-chinese-words-at-the-doctor',
    date: '2026-12-04',
    theme: { en: 'At the doctor', zh: '看医生与身体' },
    level: 'beginner',
    title: { en: 'At the Doctor: 20 Chinese Words You\'ll Actually Use', zh: '看医生与身体：20 个真用得上的中文词' },
    description: { en: 'Feeling unwell in Chinese: describing symptoms, registering at a hospital, seeing a doctor, getting medicine and recovering. Twenty high-frequency words with three real sentences each.', zh: '用中文看医生：描述症状、挂号、问诊、拿药、养病。20 个高频词，每词三句真实例句。' },
    goal: { en: 'Today\'s goal: describe how you feel and get through a doctor\'s visit using 20 everyday words.', zh: '今日目标：用 20 个常用词说清病情、看完一次医生。' },
    words: [
      {
        word: '生病',
        pinyin: 'shēng bìng',
        meaning: { en: 'to get sick', zh: '生病' },
        sentences: [
          {
            text: '我生病了。',
            pinyin: 'Wǒ shēngbìng le.',
            meaning: { en: 'I am sick.', zh: '请假时说。' },
          },
          {
            text: '别生病了。',
            pinyin: 'Bié shēngbìng le.',
            meaning: { en: 'Do not get sick.', zh: '关心别人。' },
          },
          {
            text: '生病要看医生。',
            pinyin: 'Shēngbìng yào kàn yīshēng.',
            meaning: { en: 'If sick, see a doctor.', zh: '常识句。' },
          },
        ],
        note: { en: '生病 is to fall ill; 看病 is to see a doctor. Note 病 alone means illness.', zh: '「生病」是生病；「看病」是看医生；「病」单独指疾病。' },
      },
      {
        word: '不舒服',
        pinyin: 'bù shū fu',
        meaning: { en: 'unwell, uncomfortable', zh: '不舒服' },
        sentences: [
          {
            text: '我不舒服。',
            pinyin: 'Wǒ bù shūfu.',
            meaning: { en: 'I feel unwell.', zh: '看病第一句。' },
          },
          {
            text: '哪里不舒服？',
            pinyin: 'Nǎlǐ bù shūfu?',
            meaning: { en: 'Where does it hurt?', zh: '医生问诊。' },
          },
          {
            text: '胃不舒服。',
            pinyin: 'Wèi bù shūfu.',
            meaning: { en: 'My stomach feels off.', zh: '描述具体部位。' },
          },
        ],
        note: { en: '不舒服 is the polite, vague way to say you feel bad — used for both body and mood.', zh: '「不舒服」是不舒服的委婉说法，身体和心理都能用。' },
      },
      {
        word: '疼',
        pinyin: 'téng',
        meaning: { en: 'to hurt, painful', zh: '疼' },
        sentences: [
          {
            text: '头疼。',
            pinyin: 'Tóu téng.',
            meaning: { en: 'Headache.', zh: '最常听到的症状。' },
          },
          {
            text: '这里疼吗？',
            pinyin: 'Zhèlǐ téng ma?',
            meaning: { en: 'Does it hurt here?', zh: '医生按压时问。' },
          },
          {
            text: '疼得厉害。',
            pinyin: 'Téng de lìhai.',
            meaning: { en: 'It hurts a lot.', zh: '加重描述。' },
          },
        ],
        note: { en: '疼 is pain; 痛 is the more formal written form. 牙疼 toothache, 肚子疼 stomachache.', zh: '「疼」口语，「痛」书面；牙疼、肚子疼都常用。' },
      },
      {
        word: '感冒',
        pinyin: 'gǎn mào',
        meaning: { en: 'to catch a cold', zh: '感冒' },
        sentences: [
          {
            text: '我感冒了。',
            pinyin: 'Wǒ gǎnmào le.',
            meaning: { en: 'I caught a cold.', zh: '最常见的小病。' },
          },
          {
            text: '感冒几天了？',
            pinyin: 'Gǎnmào jǐ tiān le?',
            meaning: { en: 'How many days have you had the cold?', zh: '医生问诊。' },
          },
          {
            text: '别传染给我。',
            pinyin: 'Bié chuánrǎn gěi wǒ.',
            meaning: { en: 'Do not pass it to me.', zh: '开玩笑时说。' },
          },
        ],
        note: { en: '感冒 is a cold; 流感 is flu. 传染 means to infect.', zh: '「感冒」是普通感冒；「流感」是流感；「传染」是传染。' },
      },
      {
        word: '发烧',
        pinyin: 'fā shāo',
        meaning: { en: 'to have a fever', zh: '发烧' },
        sentences: [
          {
            text: '我发烧了。',
            pinyin: 'Wǒ fāshāo le.',
            meaning: { en: 'I have a fever.', zh: '量体温后。' },
          },
          {
            text: '多少度？',
            pinyin: 'Duōshao dù?',
            meaning: { en: 'What temperature?', zh: '医生追问。' },
          },
          {
            text: '烧到三十九度。',
            pinyin: 'Shāo dào sānshíjiǔ dù.',
            meaning: { en: 'My fever reached 39 degrees.', zh: '说明严重程度。' },
          },
        ],
        note: { en: '烧 can stand alone for fever: 退烧 means fever goes down. 度 is degrees.', zh: '「烧」可单用指发烧；「退烧」是退烧；「度」是度数。' },
      },
      {
        word: '咳嗽',
        pinyin: 'ké sou',
        meaning: { en: 'to cough', zh: '咳嗽' },
        sentences: [
          {
            text: '我一直咳嗽。',
            pinyin: 'Wǒ yìzhí késou.',
            meaning: { en: 'I keep coughing.', zh: '描述症状。' },
          },
          {
            text: '咳嗽多久了？',
            pinyin: 'Késou duōjiǔ le?',
            meaning: { en: 'How long have you been coughing?', zh: '医生问诊。' },
          },
          {
            text: '夜里咳得厉害。',
            pinyin: 'Yèlǐ ké de lìhai.',
            meaning: { en: 'I cough badly at night.', zh: '说明时间规律。' },
          },
        ],
        note: { en: '咳 alone is also used: 咳了两声. 嗽 is neutral tone in 咳嗽.', zh: '「咳」也能单用：「咳了两声」；「嗽」在咳嗽里读轻声。' },
      },
      {
        word: '挂号',
        pinyin: 'guà hào',
        meaning: { en: 'to register at a hospital', zh: '挂号' },
        sentences: [
          {
            text: '我要挂号。',
            pinyin: 'Wǒ yào guàhào.',
            meaning: { en: 'I need to register.', zh: '进医院第一步。' },
          },
          {
            text: '挂哪个科？',
            pinyin: 'Guà nǎge kē?',
            meaning: { en: 'Which department?', zh: '分诊台问。' },
          },
          {
            text: '网上能挂号吗？',
            pinyin: 'Wǎngshàng néng guàhào ma?',
            meaning: { en: 'Can I register online?', zh: '现在大多可预约。' },
          },
        ],
        note: { en: '科 is department: 内科 internal medicine, 外科 surgery. Hospitals use 挂号 for registration.', zh: '「科」是科室：内科、外科。医院看病第一步是「挂号」。' },
      },
      {
        word: '医生',
        pinyin: 'yī shēng',
        meaning: { en: 'doctor', zh: '医生' },
        sentences: [
          {
            text: '医生，我头疼。',
            pinyin: 'Yīshēng, wǒ tóu téng.',
            meaning: { en: 'Doctor, I have a headache.', zh: '面诊开场。' },
          },
          {
            text: '医生说什么？',
            pinyin: 'Yīshēng shuō shénme?',
            meaning: { en: 'What did the doctor say?', zh: '问检查结果。' },
          },
          {
            text: '看医生吧。',
            pinyin: 'Kàn yīshēng ba.',
            meaning: { en: 'You should see a doctor.', zh: '劝别人。' },
          },
        ],
        note: { en: '医生 is doctor; 大夫 is a common colloquial synonym, especially in northern China.', zh: '「医生」是医生；「大夫」也是医生，北方尤其常用。' },
      },
      {
        word: '医院',
        pinyin: 'yī yuàn',
        meaning: { en: 'hospital', zh: '医院' },
        sentences: [
          {
            text: '去医院吧。',
            pinyin: 'Qù yīyuàn ba.',
            meaning: { en: 'Let us go to the hospital.', zh: '病情严重时。' },
          },
          {
            text: '哪家医院好？',
            pinyin: 'Nǎ jiā yīyuàn hǎo?',
            meaning: { en: 'Which hospital is good?', zh: '求推荐。' },
          },
          {
            text: '医院人很多。',
            pinyin: 'Yīyuàn rén hěn duō.',
            meaning: { en: 'The hospital is crowded.', zh: '排队吐槽。' },
          },
        ],
        note: { en: '医院 is hospital; 诊所 is clinic. 三甲医院 means a top-tier hospital.', zh: '「医院」是医院；「诊所」是诊所；「三甲医院」是三甲医院。' },
      },
      {
        word: '药',
        pinyin: 'yào',
        meaning: { en: 'medicine', zh: '药' },
        sentences: [
          {
            text: '我要吃药。',
            pinyin: 'Wǒ yào chī yào.',
            meaning: { en: 'I need to take medicine.', zh: '医生开药后。' },
          },
          {
            text: '这药多少钱？',
            pinyin: 'Zhè yào duōshao qián?',
            meaning: { en: 'How much is this medicine?', zh: '药房问价。' },
          },
          {
            text: '药很苦。',
            pinyin: 'Yào hěn kǔ.',
            meaning: { en: 'The medicine is bitter.', zh: '孩子常说。' },
          },
        ],
        note: { en: '药 is medicine; 中药 traditional Chinese medicine, 西药 Western medicine.', zh: '「药」是药；「中药」是中药，「西药」是西药。' },
      },
      {
        word: '吃药',
        pinyin: 'chī yào',
        meaning: { en: 'to take medicine', zh: '吃药' },
        sentences: [
          {
            text: '一天吃几次？',
            pinyin: 'Yì tiān chī jǐ cì?',
            meaning: { en: 'How many times a day?', zh: '问用法。' },
          },
          {
            text: '饭后吃药。',
            pinyin: 'Fàn hòu chī yào.',
            meaning: { en: 'Take medicine after meals.', zh: '医嘱常见。' },
          },
          {
            text: '我忘了吃药。',
            pinyin: 'Wǒ wàng le chī yào.',
            meaning: { en: 'I forgot my medicine.', zh: '漏服时。' },
          },
        ],
        note: { en: 'Literally \'eat medicine\' — Chinese uses 吃 for taking medicine. 几次 means how many times.', zh: '中文吃药用「吃」，不用「服」；「几次」问次数。' },
      },
      {
        word: '休息',
        pinyin: 'xiū xi',
        meaning: { en: 'to rest', zh: '休息' },
        sentences: [
          {
            text: '多休息。',
            pinyin: 'Duō xiūxi.',
            meaning: { en: 'Get plenty of rest.', zh: '医生叮嘱。' },
          },
          {
            text: '我休息两天。',
            pinyin: 'Wǒ xiūxi liǎng tiān.',
            meaning: { en: 'I will rest for two days.', zh: '向公司说。' },
          },
          {
            text: '休息好了。',
            pinyin: 'Xiūxi hǎo le.',
            meaning: { en: 'I have rested well.', zh: '恢复时。' },
          },
        ],
        note: { en: '休息 is rest; 休假 is a holiday or leave. 休息一下 is take a break.', zh: '「休息」是休息；「休假」是休假；「休息一下」是歇一会儿。' },
      },
      {
        word: '过敏',
        pinyin: 'guò mǐn',
        meaning: { en: 'allergy, to be allergic', zh: '过敏' },
        sentences: [
          {
            text: '我对花生过敏。',
            pinyin: 'Wǒ duì huāshēng guòmǐn.',
            meaning: { en: 'I am allergic to peanuts.', zh: '点菜时很重要。' },
          },
          {
            text: '你过敏吗？',
            pinyin: 'Nǐ guòmǐn ma?',
            meaning: { en: 'Do you have allergies?', zh: '医生或朋友问。' },
          },
          {
            text: '皮肤过敏了。',
            pinyin: 'Pífū guòmǐn le.',
            meaning: { en: 'My skin broke out.', zh: '描述症状。' },
          },
        ],
        note: { en: '对…过敏 is allergic to something. 过敏 also means an allergic reaction.', zh: '「对…过敏」是对某物过敏；「皮肤过敏」是皮肤过敏。' },
      },
      {
        word: '体检',
        pinyin: 'tǐ jiǎn',
        meaning: { en: 'health check-up', zh: '体检' },
        sentences: [
          {
            text: '每年体检一次。',
            pinyin: 'Měi nián tǐjiǎn yí cì.',
            meaning: { en: 'A check-up once a year.', zh: '健康习惯。' },
          },
          {
            text: '体检结果出来了。',
            pinyin: 'Tǐjiǎn jiéguǒ chūlái le.',
            meaning: { en: 'The check-up results are out.', zh: '拿到报告。' },
          },
          {
            text: '公司组织体检。',
            pinyin: 'Gōngsī zǔzhī tǐjiǎn.',
            meaning: { en: 'The company organised check-ups.', zh: '工作福利。' },
          },
        ],
        note: { en: '体检 is a physical examination; 检查 is a general medical exam or check.', zh: '「体检」是体检；「检查」泛指检查。' },
      },
      {
        word: '好点',
        pinyin: 'hǎo diǎn',
        meaning: { en: 'a bit better', zh: '好点' },
        sentences: [
          {
            text: '好点了吗？',
            pinyin: 'Hǎo diǎn le ma?',
            meaning: { en: 'Feeling better?', zh: '探病常问。' },
          },
          {
            text: '好一点了。',
            pinyin: 'Hǎo yìdiǎn le.',
            meaning: { en: 'A little better.', zh: '回复关心。' },
          },
          {
            text: '还是没好点。',
            pinyin: 'Háishì méi hǎo diǎn.',
            meaning: { en: 'Still not better.', zh: '说明没恢复。' },
          },
        ],
        note: { en: '点 in 好点 / 快点 means \'a bit\', the same 一点 pattern from earlier lessons.', zh: '「好点」的「点」是「一点」的省略，和「快点」同理。' },
      },
      {
        word: '打针',
        pinyin: 'dǎ zhēn',
        meaning: { en: 'to get an injection', zh: '打针' },
        sentences: [
          {
            text: '要打针吗？',
            pinyin: 'Yào dǎzhēn ma?',
            meaning: { en: 'Do I need a shot?', zh: '问医生。' },
          },
          {
            text: '打针有点疼。',
            pinyin: 'Dǎzhēn yǒudiǎn téng.',
            meaning: { en: 'The injection hurts a bit.', zh: '描述感受。' },
          },
          {
            text: '打完针就走。',
            pinyin: 'Dǎ wán zhēn jiù zǒu.',
            meaning: { en: 'Leave right after the shot.', zh: '说明流程。' },
          },
        ],
        note: { en: '打针 is to get a shot; 打疫苗 is to get a vaccine.', zh: '「打针」是打针；「打疫苗」是打疫苗。' },
      },
      {
        word: '检查',
        pinyin: 'jiǎn chá',
        meaning: { en: 'to examine, to check', zh: '检查' },
        sentences: [
          {
            text: '检查一下。',
            pinyin: 'Jiǎnchá yíxià.',
            meaning: { en: 'Let me check.', zh: '医生说。' },
          },
          {
            text: '做个全面检查。',
            pinyin: 'Zuò ge quánmiàn jiǎnchá.',
            meaning: { en: 'Get a full check-up.', zh: '建议检查。' },
          },
          {
            text: '检查结果正常。',
            pinyin: 'Jiǎnchá jiéguǒ zhèngcháng.',
            meaning: { en: 'The results are normal.', zh: '拿到报告。' },
          },
        ],
        note: { en: '检查 covers medical checks and checking everyday things: 检查作业 check homework.', zh: '「检查」既能体检，也能检查作业。' },
      },
      {
        word: '肚子',
        pinyin: 'dù zi',
        meaning: { en: 'stomach, belly', zh: '肚子' },
        sentences: [
          {
            text: '肚子疼。',
            pinyin: 'Dùzi téng.',
            meaning: { en: 'Stomach ache.', zh: '常见症状。' },
          },
          {
            text: '肚子饿了。',
            pinyin: 'Dùzi è le.',
            meaning: { en: 'I am hungry.', zh: '第 4 课的「饿」。' },
          },
          {
            text: '肚子不舒服。',
            pinyin: 'Dùzi bù shūfu.',
            meaning: { en: 'My stomach feels off.', zh: '看病时说。' },
          },
        ],
        note: { en: '肚子 is belly/stomach; 肚子饿 is hungry. Note the neutral tone on 子.', zh: '「肚子」是肚子；「肚子饿」是饿了；「子」读轻声。' },
      },
      {
        word: '头',
        pinyin: 'tóu',
        meaning: { en: 'head', zh: '头' },
        sentences: [
          {
            text: '头疼。',
            pinyin: 'Tóu téng.',
            meaning: { en: 'Headache.', zh: '最常见的症状之一。' },
          },
          {
            text: '头晕。',
            pinyin: 'Tóu yūn.',
            meaning: { en: 'Dizzy.', zh: '另一种不适。' },
          },
          {
            text: '从头查到脚。',
            pinyin: 'Cóng tóu chá dào jiǎo.',
            meaning: { en: 'Checked from head to toe.', zh: '夸张说法。' },
          },
        ],
        note: { en: '头 is head; 头晕 is dizziness. 头 also means first or top: 第一天, 头等.', zh: '「头」是头；「头晕」是头晕；「头」也能表示第一或顶部。' },
      },
      {
        word: '严重',
        pinyin: 'yán zhòng',
        meaning: { en: 'serious, severe', zh: '严重' },
        sentences: [
          {
            text: '严重吗？',
            pinyin: 'Yánzhòng ma?',
            meaning: { en: 'Is it serious?', zh: '最担心的问题。' },
          },
          {
            text: '不太严重。',
            pinyin: 'Bú tài yánzhòng.',
            meaning: { en: 'Not too serious.', zh: '医生安慰。' },
          },
          {
            text: '感冒挺严重的。',
            pinyin: 'Gǎnmào tǐng yánzhòng de.',
            meaning: { en: 'The cold is pretty bad.', zh: '描述程度。' },
          },
        ],
        note: { en: '严重 describes illness, problems and consequences: 严重迟到 would be very late.', zh: '「严重」形容病情、问题和后果都能用。' },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-travel',
    date: '2026-12-04',
    theme: { en: 'Travel & hotels', zh: '旅行与住宿' },
    level: 'beginner',
    title: { en: 'Travel & Hotels: 20 Chinese Words You\'ll Actually Use', zh: '旅行与住宿：20 个真用得上的中文词' },
    description: { en: 'A trip in Chinese: booking a room, checking in and out, handling luggage, reading a map, buying tickets and taking photos. Twenty high-frequency words with three real sentences each.', zh: '用中文走完一趟旅行：订房、入住、退房、拿行李、看地图、买票、拍照。20 个高频词，每词三句真实例句。' },
    goal: { en: 'Today\'s goal: book a room and find your way around using 20 everyday travel words.', zh: '今日目标：用 20 个旅行常用词订房、入住、找路。' },
    words: [
      {
        word: '订',
        pinyin: 'dìng',
        meaning: { en: 'to book, to reserve', zh: '订' },
        sentences: [
          {
            text: '我订了房间。',
            pinyin: 'Wǒ dìng le fángjiān.',
            meaning: { en: 'I booked a room.', zh: '告诉同伴已订好。' },
          },
          {
            text: '能订票吗？',
            pinyin: 'Néng dìng piào ma?',
            meaning: { en: 'Can I book tickets?', zh: '问售票处。' },
          },
          {
            text: '网上订便宜点。',
            pinyin: 'Wǎngshàng dìng piányi diǎn.',
            meaning: { en: 'Booking online is cheaper.', zh: '订票经验。' },
          },
        ],
        note: { en: '订 is used for rooms, tickets and tables; 预订 is the more formal version.', zh: '「订」用于订房、订票、订餐；「预订」是更正式的说法。' },
      },
      {
        word: '酒店',
        pinyin: 'jiǔ diàn',
        meaning: { en: 'hotel', zh: '酒店' },
        sentences: [
          {
            text: '酒店在哪儿？',
            pinyin: 'Jiǔdiàn zài nǎr?',
            meaning: { en: 'Where is the hotel?', zh: '找住处。' },
          },
          {
            text: '这家酒店不错。',
            pinyin: 'Zhè jiā jiǔdiàn búcuò.',
            meaning: { en: 'This hotel is nice.', zh: '评价住宿。' },
          },
          {
            text: '订一家酒店。',
            pinyin: 'Dìng yì jiā jiǔdiàn.',
            meaning: { en: 'Book a hotel.', zh: '行程安排。' },
          },
        ],
        note: { en: '酒店 is hotel; 宾馆 is a simpler, often cheaper guesthouse; 民宿 is a homestay.', zh: '「酒店」是酒店；「宾馆」更简易；「民宿」是民宿。' },
      },
      {
        word: '入住',
        pinyin: 'rù zhù',
        meaning: { en: 'to check in', zh: '入住' },
        sentences: [
          {
            text: '我要入住。',
            pinyin: 'Wǒ yào rùzhù.',
            meaning: { en: 'I would like to check in.', zh: '前台第一句。' },
          },
          {
            text: '几点能入住？',
            pinyin: 'Jǐ diǎn néng rùzhù?',
            meaning: { en: 'What time can I check in?', zh: '提前到达时问。' },
          },
          {
            text: '入住登记。',
            pinyin: 'Rùzhù dēngjì.',
            meaning: { en: 'Check-in registration.', zh: '前台流程。' },
          },
        ],
        note: { en: '入 means enter, 住 means stay; 入住 is check in. 退房 is check out.', zh: '「入」是进入，「住」是住；「入住」是入住，「退房」是退房。' },
      },
      {
        word: '退房',
        pinyin: 'tuì fáng',
        meaning: { en: 'to check out', zh: '退房' },
        sentences: [
          {
            text: '我要退房。',
            pinyin: 'Wǒ yào tuìfáng.',
            meaning: { en: 'I would like to check out.', zh: '离开时说。' },
          },
          {
            text: '几点退房？',
            pinyin: 'Jǐ diǎn tuìfáng?',
            meaning: { en: 'What time is checkout?', zh: '通常中午十二点。' },
          },
          {
            text: '退房前检查一下。',
            pinyin: 'Tuìfáng qián jiǎnchá yíxià.',
            meaning: { en: 'Check everything before checkout.', zh: '别落东西。' },
          },
        ],
        note: { en: '退 is the same return verb from Lesson 5; 退房 is giving the room back.', zh: '「退」和第 5 课的「退货」同字；「退房」是退房。' },
      },
      {
        word: '行李',
        pinyin: 'xíng li',
        meaning: { en: 'luggage', zh: '行李' },
        sentences: [
          {
            text: '行李在这儿。',
            pinyin: 'Xíngli zài zhèr.',
            meaning: { en: 'The luggage is here.', zh: '找行李。' },
          },
          {
            text: '能寄存行李吗？',
            pinyin: 'Néng jìcún xíngli ma?',
            meaning: { en: 'Can I store my luggage?', zh: '退房后寄存。' },
          },
          {
            text: '行李丢了。',
            pinyin: 'Xíngli diū le.',
            meaning: { en: 'My luggage is lost.', zh: '紧急情况。' },
          },
        ],
        note: { en: '行李 is luggage; 行李箱 is a suitcase. 寄存 means to store or check bags.', zh: '「行李」是行李；「行李箱」是行李箱；「寄存」是寄存。' },
      },
      {
        word: '房间',
        pinyin: 'fáng jiān',
        meaning: { en: 'room', zh: '房间' },
        sentences: [
          {
            text: '房间在几楼？',
            pinyin: 'Fángjiān zài jǐ lóu?',
            meaning: { en: 'Which floor is the room on?', zh: '问前台。' },
          },
          {
            text: '房间有点小。',
            pinyin: 'Fángjiān yǒudiǎn xiǎo.',
            meaning: { en: 'The room is a bit small.', zh: '评价住宿。' },
          },
          {
            text: '我要双人间。',
            pinyin: 'Wǒ yào shuāngrénjiān.',
            meaning: { en: 'I want a twin room.', zh: '说明房型。' },
          },
        ],
        note: { en: '房 is room; 间 is the classifier. 单人间 single room, 双人间 twin room.', zh: '「房」是房间，「间」是量词；单人间、双人间是房型。' },
      },
      {
        word: '房卡',
        pinyin: 'fáng kǎ',
        meaning: { en: 'room key card', zh: '房卡' },
        sentences: [
          {
            text: '给我房卡。',
            pinyin: 'Gěi wǒ fángkǎ.',
            meaning: { en: 'Room card, please.', zh: '前台办理入住。' },
          },
          {
            text: '房卡丢了。',
            pinyin: 'Fángkǎ diū le.',
            meaning: { en: 'I lost the room card.', zh: '需要补办。' },
          },
          {
            text: '房卡在包里。',
            pinyin: 'Fángkǎ zài bāo lǐ.',
            meaning: { en: 'The card is in the bag.', zh: '找卡片。' },
          },
        ],
        note: { en: '房卡 is the hotel key card; 钥匙 is a traditional key.', zh: '「房卡」是房卡；「钥匙」是钥匙。' },
      },
      {
        word: '地图',
        pinyin: 'dì tú',
        meaning: { en: 'map', zh: '地图' },
        sentences: [
          {
            text: '看一下地图。',
            pinyin: 'Kàn yíxià dìtú.',
            meaning: { en: 'Let me check the map.', zh: '找路。' },
          },
          {
            text: '手机地图很方便。',
            pinyin: 'Shǒujī dìtú hěn fāngbiàn.',
            meaning: { en: 'Phone maps are convenient.', zh: '现代旅行常态。' },
          },
          {
            text: '地图上看不远。',
            pinyin: 'Dìtú shàng kàn bù yuǎn.',
            meaning: { en: 'It does not look far on the map.', zh: '低估距离。' },
          },
        ],
        note: { en: '地图 is map; 导航 (Lesson 6) is turn-by-turn navigation.', zh: '「地图」是地图；第 6 课的「导航」是导航。' },
      },
      {
        word: '票',
        pinyin: 'piào',
        meaning: { en: 'ticket', zh: '票' },
        sentences: [
          {
            text: '我要买两张票。',
            pinyin: 'Wǒ yào mǎi liǎng zhāng piào.',
            meaning: { en: 'Two tickets, please.', zh: '买票时。' },
          },
          {
            text: '票多少钱？',
            pinyin: 'Piào duōshao qián?',
            meaning: { en: 'How much is a ticket?', zh: '问价。' },
          },
          {
            text: '票丢了怎么办？',
            pinyin: 'Piào diū le zěnme bàn?',
            meaning: { en: 'What if I lose the ticket?', zh: '担心丢票。' },
          },
        ],
        note: { en: '票 is ticket; classifier is 张. 车票 train/bus ticket, 机票 flight ticket.', zh: '「票」是票，量词用「张」；车票、机票。' },
      },
      {
        word: '车站',
        pinyin: 'chē zhàn',
        meaning: { en: 'station', zh: '车站' },
        sentences: [
          {
            text: '车站在哪儿？',
            pinyin: 'Chēzhàn zài nǎr?',
            meaning: { en: 'Where is the station?', zh: '问路。' },
          },
          {
            text: '离车站远吗？',
            pinyin: 'Lí chēzhàn yuǎn ma?',
            meaning: { en: 'Is it far from the station?', zh: '订酒店时考虑。' },
          },
          {
            text: '车站人很多。',
            pinyin: 'Chēzhàn rén hěn duō.',
            meaning: { en: 'The station is crowded.', zh: '节假日吐槽。' },
          },
        ],
        note: { en: '车站 is a station; 火车站 train station, 汽车站 bus station.', zh: '「车站」是车站；「火车站」「汽车站」是具体类型。' },
      },
      {
        word: '机场',
        pinyin: 'jī chǎng',
        meaning: { en: 'airport', zh: '机场' },
        sentences: [
          {
            text: '去机场多久？',
            pinyin: 'Qù jīchǎng duōjiǔ?',
            meaning: { en: 'How long to the airport?', zh: '赶飞机前问。' },
          },
          {
            text: '机场在城外。',
            pinyin: 'Jīchǎng zài chéng wài.',
            meaning: { en: 'The airport is outside the city.', zh: '说明位置。' },
          },
          {
            text: '到机场了。',
            pinyin: 'Dào jīchǎng le.',
            meaning: { en: 'We are at the airport.', zh: '抵达时。' },
          },
        ],
        note: { en: '机场 is airport; 飞机 is aeroplane. 登机牌 is boarding pass.', zh: '「机场」是机场；「飞机」是飞机；「登机牌」是登机牌。' },
      },
      {
        word: '景点',
        pinyin: 'jǐng diǎn',
        meaning: { en: 'tourist attraction', zh: '景点' },
        sentences: [
          {
            text: '有什么景点？',
            pinyin: 'Yǒu shénme jǐngdiǎn?',
            meaning: { en: 'What sights are there?', zh: '问Local。' },
          },
          {
            text: '这个景点很火。',
            pinyin: 'Zhège jǐngdiǎn hěn huǒ.',
            meaning: { en: 'This spot is popular.', zh: '网红打卡地。' },
          },
          {
            text: '景点人太多。',
            pinyin: 'Jǐngdiǎn rén tài duō.',
            meaning: { en: 'Too crowded at the attraction.', zh: '假期吐槽。' },
          },
        ],
        note: { en: '景点 is a sightseeing spot; 景区 is a scenic area. 火 here means popular.', zh: '「景点」是景点；「景区」是景区；「火」在此表示火热门。' },
      },
      {
        word: '拍照',
        pinyin: 'pāi zhào',
        meaning: { en: 'to take a photo', zh: '拍照' },
        sentences: [
          {
            text: '帮我拍张照。',
            pinyin: 'Bāng wǒ pāi zhāng zhào.',
            meaning: { en: 'Take a photo of me.', zh: '请人帮忙。' },
          },
          {
            text: '这里能拍照吗？',
            pinyin: 'Zhèlǐ néng pāizhào ma?',
            meaning: { en: 'Can I take photos here?', zh: '看禁止标志。' },
          },
          {
            text: '拍了很多照片。',
            pinyin: 'Pāi le hěn duō zhàopiàn.',
            meaning: { en: 'Took lots of photos.', zh: '旅行记录。' },
          },
        ],
        note: { en: '拍照 is take a photo; 照片 is the photo itself. 自拍 is a selfie.', zh: '「拍照」是拍照这个动作；「照片」是照片；「自拍」是自拍。' },
      },
      {
        word: '玩',
        pinyin: 'wán',
        meaning: { en: 'to play, to have fun', zh: '玩' },
        sentences: [
          {
            text: '去哪儿玩？',
            pinyin: 'Qù nǎr wán?',
            meaning: { en: 'Where shall we go for fun?', zh: '旅行计划。' },
          },
          {
            text: '玩得开心！',
            pinyin: 'Wán de kāixīn!',
            meaning: { en: 'Have fun!', zh: '送别人出门。' },
          },
          {
            text: '这里很好玩。',
            pinyin: 'Zhèlǐ hěn hǎowán.',
            meaning: { en: 'This place is fun.', zh: '评价景点。' },
          },
        ],
        note: { en: '玩 is play or have fun; 好玩 means fun. 玩得开心 is a standard farewell wish.', zh: '「玩」是玩；「好玩」是好玩；「玩得开心」是祝人玩得开心。' },
      },
      {
        word: '行程',
        pinyin: 'xíng chéng',
        meaning: { en: 'itinerary', zh: '行程' },
        sentences: [
          {
            text: '行程排好了。',
            pinyin: 'Xíngchéng pái hǎo le.',
            meaning: { en: 'The itinerary is set.', zh: '计划完成。' },
          },
          {
            text: '行程有点紧。',
            pinyin: 'Xíngchéng yǒudiǎn jǐn.',
            meaning: { en: 'The schedule is tight.', zh: '赶场吐槽。' },
          },
          {
            text: '发我一下行程。',
            pinyin: 'Fā wǒ yíxià xíngchéng.',
            meaning: { en: 'Send me the itinerary.', zh: '同伴间分工。' },
          },
        ],
        note: { en: '行程 is an itinerary or schedule for travel; 安排行程 is plan a trip.', zh: '「行程」是旅行安排；「安排行程」是安排行程。' },
      },
      {
        word: '床',
        pinyin: 'chuáng',
        meaning: { en: 'bed', zh: '床' },
        sentences: [
          {
            text: '我要一张单人床。',
            pinyin: 'Wǒ yào yì zhāng dānrénchuáng.',
            meaning: { en: 'I want a single bed.', zh: '订房备注。' },
          },
          {
            text: '床很舒服。',
            pinyin: 'Chuáng hěn shūfu.',
            meaning: { en: 'The bed is comfortable.', zh: '评价酒店。' },
          },
          {
            text: '这张床太大了。',
            pinyin: 'Zhè zhāng chuáng tài dà le.',
            meaning: { en: 'This bed is too big.', zh: '床型不符。' },
          },
        ],
        note: { en: '床 is bed, classifier 张. 单人床 single, 双人床 double.', zh: '「床」是床，量词用「张」；单人床、双人床。' },
      },
      {
        word: '早餐',
        pinyin: 'zǎo cān',
        meaning: { en: 'breakfast', zh: '早餐' },
        sentences: [
          {
            text: '含早餐吗？',
            pinyin: 'Hán zǎocān ma?',
            meaning: { en: 'Is breakfast included?', zh: '订房时问。' },
          },
          {
            text: '早餐几点开始？',
            pinyin: 'Zǎocān jǐ diǎn kāishǐ?',
            meaning: { en: 'When does breakfast start?', zh: '问时间。' },
          },
          {
            text: '早餐很丰盛。',
            pinyin: 'Zǎocān hěn fēngshèng.',
            meaning: { en: 'Breakfast is generous.', zh: '评价酒店。' },
          },
        ],
        note: { en: '早餐 breakfast, 午餐 lunch, 晚餐 dinner. 含 is include.', zh: '「早餐」是早餐；午餐、晚餐；「含」是包含。' },
      },
      {
        word: '押金',
        pinyin: 'yā jīn',
        meaning: { en: 'deposit', zh: '押金' },
        sentences: [
          {
            text: '要交押金吗？',
            pinyin: 'Yào jiāo yājīn ma?',
            meaning: { en: 'Is a deposit required?', zh: '入住时问。' },
          },
          {
            text: '押金退回来了。',
            pinyin: 'Yājīn tuì huílái le.',
            meaning: { en: 'The deposit was refunded.', zh: '退房后。' },
          },
          {
            text: '押金五百。',
            pinyin: 'Yājīn wǔbǎi.',
            meaning: { en: 'Deposit is five hundred.', zh: '前台说明。' },
          },
        ],
        note: { en: '押 means pledge, 金 means money; 押金 is a refundable deposit.', zh: '「押」是抵押，「金」是钱；「押金」是可退的押金。' },
      },
      {
        word: '大概',
        pinyin: 'dà gài',
        meaning: { en: 'approximately, probably', zh: '大概' },
        sentences: [
          {
            text: '大概三小时。',
            pinyin: 'Dàgài sān xiǎoshí.',
            meaning: { en: 'About three hours.', zh: '估计路程。' },
          },
          {
            text: '大概多少钱？',
            pinyin: 'Dàgài duōshao qián?',
            meaning: { en: 'Roughly how much?', zh: '问预算。' },
          },
          {
            text: '他大概不来了。',
            pinyin: 'Tā dàgài bù lái le.',
            meaning: { en: 'He probably is not coming.', zh: '推测情况。' },
          },
        ],
        note: { en: '大概 means approximately or probably. 大约 is a more formal synonym.', zh: '「大概」是大概、可能；「大约」是更正式的近似。' },
      },
      {
        word: '导游',
        pinyin: 'dǎo yóu',
        meaning: { en: 'tour guide', zh: '导游' },
        sentences: [
          {
            text: '导游在哪儿？',
            pinyin: 'Dǎoyóu zài nǎr?',
            meaning: { en: 'Where is the guide?', zh: '集合时找人。' },
          },
          {
            text: '导游讲得很好。',
            pinyin: 'Dǎoyóu jiǎng de hěn hǎo.',
            meaning: { en: 'The guide explains things well.', zh: '夸导游。' },
          },
          {
            text: '请个导游吧。',
            pinyin: 'Qíng ge dǎoyóu ba.',
            meaning: { en: 'Let us hire a guide.', zh: '决定请人。' },
          },
        ],
        note: { en: '导游 is guide; 导 means guide, 游 means tour. 导览 is a guided tour or audio guide.', zh: '「导游」是导游；「导览」是导览服务。' },
      },
    ],
  },
  {
    slug: '10-chinese-words-for-online-chat',
    date: '2026-12-04',
    theme: { en: 'Online chat & memes', zh: '网聊与表情包' },
    level: 'beginner',
    title: { en: 'Online Chat: 20 Chinese Words You\'ll Actually Use', zh: '网聊与表情包：20 个真用得上的中文词' },
    description: { en: 'How Chinese people actually text: checking if someone is around, replying, teasing about read receipts, sending memes and reacting in group chats. Twenty high-frequency words with three real sentences each.', zh: '中国人网上到底怎么聊天：问在吗、回消息、调侃已读不回、发表情包、群里接话。20 个高频词，每词三句真实例句。' },
    goal: { en: 'Today\'s goal: chat naturally in Chinese, from \'are you there\' to sending a meme.', zh: '今日目标：用 20 个常用词把中文网聊从「在吗」聊到发表情包。' },
    words: [
      {
        word: '哈哈',
        pinyin: 'hā hā',
        meaning: { en: 'haha, laughter', zh: '哈哈' },
        sentences: [
          {
            text: '哈哈，太好笑了。',
            pinyin: 'Hāhā, tài hǎoxiào le.',
            meaning: { en: 'Haha, that is hilarious.', zh: '回应笑话。' },
          },
          {
            text: '哈哈哈哈。',
            pinyin: 'Hāhāhāhā.',
            meaning: { en: 'Hahahaha.', zh: '重复表示笑得厉害。' },
          },
          {
            text: '哈哈哈我懂了。',
            pinyin: 'Hāhāhā wǒ dǒng le.',
            meaning: { en: 'Haha I get it now.', zh: '恍然大悟。' },
          },
        ],
        note: { en: '哈哈 is the default online laughter; 呵呵 can sound sarcastic or cold, so use 哈哈 instead.', zh: '「哈哈」是网上默认笑声；「呵呵」容易显得冷淡或嘲讽，建议用哈哈。' },
      },
      {
        word: '在吗',
        pinyin: 'zài ma',
        meaning: { en: 'are you there?', zh: '在吗' },
        sentences: [
          {
            text: '在吗？',
            pinyin: 'Zài ma?',
            meaning: { en: 'Are you there?', zh: '微信开场经典。' },
          },
          {
            text: '在吗？有个事。',
            pinyin: 'Zài ma? Yǒu ge shì.',
            meaning: { en: 'There? I need something.', zh: '求人前铺垫。' },
          },
          {
            text: '他问我在吗。',
            pinyin: 'Tā wèn wǒ zài ma.',
            meaning: { en: 'He asked if I was around.', zh: '转述。' },
          },
        ],
        note: { en: '在吗 is the famous WeChat opener. Many people dislike it because it gives no clue what you want — state your business right after.', zh: '「在吗」是微信经典开场，但很多人不喜欢，因为不知道你要干嘛——问完赶紧说正事。' },
      },
      {
        word: '秒回',
        pinyin: 'miǎo huí',
        meaning: { en: 'to reply instantly', zh: '秒回' },
        sentences: [
          {
            text: '你秒回啊！',
            pinyin: 'Nǐ miǎohuí a!',
            meaning: { en: 'You replied instantly!', zh: '夸对方在线。' },
          },
          {
            text: '他从来不秒回。',
            pinyin: 'Tā cónglái bù miǎohuí.',
            meaning: { en: 'He never replies quickly.', zh: '吐槽回消息慢。' },
          },
          {
            text: '秒回才是真朋友。',
            pinyin: 'Miǎohuí cáishì zhēn péngyou.',
            meaning: { en: 'Instant replies are what real friends do.', zh: '网络玩笑。' },
          },
        ],
        note: { en: '秒 means second; 秒回 is replying within seconds. The opposite is 已读不回.', zh: '「秒」是秒；「秒回」是秒速回复；反面是「已读不回」。' },
      },
      {
        word: '已读',
        pinyin: 'yǐ dú',
        meaning: { en: 'read (message)', zh: '已读' },
        sentences: [
          {
            text: '已读了还不回。',
            pinyin: 'Yǐdú le hái bù huí.',
            meaning: { en: 'Read it and still no reply.', zh: '吐槽已读不回。' },
          },
          {
            text: '显示已读。',
            pinyin: 'Xiǎnshì yǐdú.',
            meaning: { en: 'It shows as read.', zh: '看状态。' },
          },
          {
            text: '已读不回最气人。',
            pinyin: 'Yǐdú bù huí zuì qìrén.',
            meaning: { en: 'Leaving messages on read is the worst.', zh: '网络共鸣。' },
          },
        ],
        note: { en: '已读 means read; 已读不回 is the universal complaint about being left on read.', zh: '「已读」是已读；「已读不回」是已读不回，全网共鸣的吐槽。' },
      },
      {
        word: '催',
        pinyin: 'cuī',
        meaning: { en: 'to urge, to nag', zh: '催' },
        sentences: [
          {
            text: '别催我。',
            pinyin: 'Bié cuī wǒ.',
            meaning: { en: 'Do not rush me.', zh: '被催时。' },
          },
          {
            text: '我催一下。',
            pinyin: 'Wǒ cuī yíxià.',
            meaning: { en: 'I will follow up.', zh: '帮忙催进度。' },
          },
          {
            text: '催了好几次。',
            pinyin: 'Cuī le hǎo jǐ cì.',
            meaning: { en: 'Nagged several times.', zh: '不耐烦。' },
          },
        ],
        note: { en: '催 is to urge or follow up: 催进度, 催回复. It can sound pushy, so soften with 一下.', zh: '「催」是催促；「催一下」加「一下」能缓和语气。' },
      },
      {
        word: '发图',
        pinyin: 'fā tú',
        meaning: { en: 'to send a picture', zh: '发图' },
        sentences: [
          {
            text: '我发图给你。',
            pinyin: 'Wǒ fā tú gěi nǐ.',
            meaning: { en: 'I will send you a picture.', zh: '分享照片。' },
          },
          {
            text: '发图看看。',
            pinyin: 'Fā tú kànkan.',
            meaning: { en: 'Send a pic.', zh: '想看图。' },
          },
          {
            text: '别乱发图。',
            pinyin: 'Bié luàn fā tú.',
            meaning: { en: 'Do not send random pictures.', zh: '群里提醒。' },
          },
        ],
        note: { en: '图 is short for 图片 (image). 发图 is sending an image, 表情包 is sending a meme.', zh: '「图」是「图片」的简称；「发图」是发图片。' },
      },
      {
        word: '群',
        pinyin: 'qún',
        meaning: { en: 'group chat', zh: '群' },
        sentences: [
          {
            text: '群里说一下。',
            pinyin: 'Qún lǐ shuō yíxià.',
            meaning: { en: 'Mention it in the group.', zh: '工作或朋友群。' },
          },
          {
            text: '这个群很活跃。',
            pinyin: 'Zhège qún hěn huóyuè.',
            meaning: { en: 'This group is active.', zh: '评价群氛围。' },
          },
          {
            text: '拉我进群。',
            pinyin: 'Lā wǒ jìn qún.',
            meaning: { en: 'Add me to the group.', zh: '请求入群。' },
          },
        ],
        note: { en: '群 is a group chat; 群聊 is group chatting. 微信群 is a WeChat group.', zh: '「群」是群聊；「群聊」是群聊这个功能；「微信群」是微信群。' },
      },
      {
        word: '私聊',
        pinyin: 'sī liáo',
        meaning: { en: 'to chat privately, DM', zh: '私聊' },
        sentences: [
          {
            text: '我们私聊。',
            pinyin: 'Wǒmen sīliáo.',
            meaning: { en: 'Let us talk privately.', zh: '从群里转私聊。' },
          },
          {
            text: '私聊我。',
            pinyin: 'Sīliáo wǒ.',
            meaning: { en: 'DM me.', zh: '请对方私聊。' },
          },
          {
            text: '别在群里说，私聊。',
            pinyin: 'Bié zài qún lǐ shuō, sīliáo.',
            meaning: { en: 'Not in the group, DM me.', zh: '保护隐私。' },
          },
        ],
        note: { en: '私 means private, 聊 is chat. 私聊 is the standard word for direct messages.', zh: '「私」是私下，「聊」是聊天；「私聊」就是发私信聊天。' },
      },
      {
        word: '在线',
        pinyin: 'zài xiàn',
        meaning: { en: 'online', zh: '在线' },
        sentences: [
          {
            text: '你在线吗？',
            pinyin: 'Nǐ zàixiàn ma?',
            meaning: { en: 'Are you online?', zh: '找人时问。' },
          },
          {
            text: '我一直在线。',
            pinyin: 'Wǒ yìzhí zàixiàn.',
            meaning: { en: 'I am always online.', zh: '说明状态。' },
          },
          {
            text: '他显示在线不回。',
            pinyin: 'Tā xiǎnshì zàixiàn bù huí.',
            meaning: { en: 'He shows online but does not reply.', zh: '吐槽。' },
          },
        ],
        note: { en: '在线 is online; 离线 is offline. 隐身 is invisible / appear offline.', zh: '「在线」是在线；「离线」是离线；「隐身」是隐身。' },
      },
      {
        word: '表情包',
        pinyin: 'biǎo qíng bāo',
        meaning: { en: 'meme, sticker', zh: '表情包' },
        sentences: [
          {
            text: '发个表情包。',
            pinyin: 'Fā ge biǎoqíngbāo.',
            meaning: { en: 'Send a meme.', zh: '聊天常用。' },
          },
          {
            text: '这个表情包太搞笑了。',
            pinyin: 'Zhège biǎoqíngbāo tài gǎoxiào le.',
            meaning: { en: 'This meme is hilarious.', zh: '评价表情。' },
          },
          {
            text: '表情包比文字好用。',
            pinyin: 'Biǎoqíngbāo bǐ wénzì hǎoyòng.',
            meaning: { en: 'Memes work better than words.', zh: '网络感慨。' },
          },
        ],
        note: { en: '表情包 is a meme/sticker pack; 表情 is a single emoji or expression. Sending memes is central to Chinese group chat culture.', zh: '「表情包」是表情包；「表情」是表情。发表情包是中文群聊的灵魂。' },
      },
      {
        word: '点赞',
        pinyin: 'diǎn zàn',
        meaning: { en: 'to like, thumbs up', zh: '点赞' },
        sentences: [
          {
            text: '给我点赞。',
            pinyin: 'Gěi wǒ diǎnzàn.',
            meaning: { en: 'Give me a like.', zh: '求赞。' },
          },
          {
            text: '点赞的人很多。',
            pinyin: 'Diǎnzàn de rén hěn duō.',
            meaning: { en: 'Lots of likes.', zh: '评价热度。' },
          },
          {
            text: '帮忙点个赞。',
            pinyin: 'Bāngmáng diǎn ge zàn.',
            meaning: { en: 'Give me a like, please.', zh: '朋友圈常见。' },
          },
        ],
        note: { en: '点 means click, 赞 means praise; 点赞 is liking a post. 赞 alone also means awesome.', zh: '「点」是点，「赞」是赞美；「点赞」是点赞；单说「赞」也能表示很棒。' },
      },
      {
        word: '评论',
        pinyin: 'píng lùn',
        meaning: { en: 'comment, to comment', zh: '评论' },
        sentences: [
          {
            text: '写个评论。',
            pinyin: 'Xiě ge pínglùn.',
            meaning: { en: 'Write a comment.', zh: '朋友圈或视频下。' },
          },
          {
            text: '评论太多了。',
            pinyin: 'Pínglùn tài duō le.',
            meaning: { en: 'Too many comments.', zh: '热门帖子。' },
          },
          {
            text: '别乱评论。',
            pinyin: 'Bié luàn pínglùn.',
            meaning: { en: 'Do not comment carelessly.', zh: '怕惹事。' },
          },
        ],
        note: { en: '评论 is a comment and also to comment; 评论区 is the comment section.', zh: '「评论」既是评论这个动作也是评论内容；「评论区」是评论区。' },
      },
      {
        word: '转发',
        pinyin: 'zhuǎn fā',
        meaning: { en: 'to repost, to forward', zh: '转发' },
        sentences: [
          {
            text: '帮我转发一下。',
            pinyin: 'Bāng wǒ zhuǎnfā yíxià.',
            meaning: { en: 'Please repost this.', zh: '求扩散。' },
          },
          {
            text: '转发的帖子。',
            pinyin: 'Zhuǎnfā de tiězi.',
            meaning: { en: 'A reposted post.', zh: '说明来源。' },
          },
          {
            text: '别乱转发。',
            pinyin: 'Bié luàn zhuǎnfā.',
            meaning: { en: 'Do not forward things randomly.', zh: '防谣言。' },
          },
        ],
        note: { en: '转 is turn/transfer, 发 is send; 转发 is repost or forward a message.', zh: '「转」是转，「发」是发；「转发」是转发。' },
      },
      {
        word: '关注',
        pinyin: 'guān zhù',
        meaning: { en: 'to follow, to pay attention', zh: '关注' },
        sentences: [
          {
            text: '关注我了。',
            pinyin: 'Guānzhù wǒ le.',
            meaning: { en: 'You followed me.', zh: '社交平台。' },
          },
          {
            text: '请关注我的账号。',
            pinyin: 'Qǐng guānzhù wǒ de zhànghào.',
            meaning: { en: 'Please follow my account.', zh: '推广语。' },
          },
          {
            text: '这个号值得关注。',
            pinyin: 'Zhège hào zhíde guānzhù.',
            meaning: { en: 'This account is worth following.', zh: '推荐别人。' },
          },
        ],
        note: { en: '关注 is to follow an account or pay attention to something; 取关 is unfollow.', zh: '「关注」是关注；「取关」是取消关注。' },
      },
      {
        word: '私信',
        pinyin: 'sī xìn',
        meaning: { en: 'direct message', zh: '私信' },
        sentences: [
          {
            text: '我私信你了。',
            pinyin: 'Wǒ sīxìn nǐ le.',
            meaning: { en: 'I sent you a DM.', zh: '发完消息说一声。' },
          },
          {
            text: '查一下私信。',
            pinyin: 'Chá yíxià sīxìn.',
            meaning: { en: 'Check your DMs.', zh: '提醒对方。' },
          },
          {
            text: '只接受私信。',
            pinyin: 'Zhǐ jiēshòu sīxìn.',
            meaning: { en: 'DMs only.', zh: '设置说明。' },
          },
        ],
        note: { en: '私信 is a direct message; 私聊 is the act of chatting privately.', zh: '「私信」是私信消息；「私聊」是私聊这个动作。' },
      },
      {
        word: '回',
        pinyin: 'huí',
        meaning: { en: 'to reply, to return', zh: '回' },
        sentences: [
          {
            text: '回了。',
            pinyin: 'Huí le.',
            meaning: { en: 'Replied.', zh: '简短汇报。' },
          },
          {
            text: '等我回你。',
            pinyin: 'Děng wǒ huí nǐ.',
            meaning: { en: 'Wait for my reply.', zh: '忙时说明。' },
          },
          {
            text: '怎么不回我？',
            pinyin: 'Zěnme bù huí wǒ?',
            meaning: { en: 'Why are you not replying?', zh: '催回复。' },
          },
        ],
        note: { en: '回 means return or reply: 回消息, 回电话, 回家.', zh: '「回」既是回复也是返回：回消息、回电话、回家。' },
      },
      {
        word: '聊',
        pinyin: 'liáo',
        meaning: { en: 'to chat', zh: '聊' },
        sentences: [
          {
            text: '聊会儿吧。',
            pinyin: 'Liáo huìr ba.',
            meaning: { en: 'Let us chat a bit.', zh: '邀请闲聊。' },
          },
          {
            text: '聊不下去了。',
            pinyin: 'Liáo bu xiàqù le.',
            meaning: { en: 'Cannot continue the conversation.', zh: '话题尴尬。' },
          },
          {
            text: '昨晚聊到很晚。',
            pinyin: 'Zuówǎn liáo dào hěn wǎn.',
            meaning: { en: 'We chatted late last night.', zh: '说明时长。' },
          },
        ],
        note: { en: '聊 is chat; 聊天 is chatting, 闲聊 is casual chat, 群聊 is group chat.', zh: '「聊」是聊天；「聊天」「闲聊」「群聊」都是常用组合。' },
      },
      {
        word: '表情',
        pinyin: 'biǎo qíng',
        meaning: { en: 'expression, emoji', zh: '表情' },
        sentences: [
          {
            text: '发个表情。',
            pinyin: 'Fā ge biǎogíng.',
            meaning: { en: 'Send an emoji.', zh: '轻松回应。' },
          },
          {
            text: '这是什么表情？',
            pinyin: 'Zhè shì shénme biǎoqíng?',
            meaning: { en: 'What is this expression?', zh: '看不懂时。' },
          },
          {
            text: '表情很到位。',
            pinyin: 'Biǎoqíng hěn dàowèi.',
            meaning: { en: 'The expression is spot on.', zh: '夸表情包贴切。' },
          },
        ],
        note: { en: '表情 is facial expression or emoji; 表情包 is a meme/sticker.', zh: '「表情」是表情或 emoji；「表情包」是表情包。' },
      },
      {
        word: '笑死',
        pinyin: 'xiào sǐ',
        meaning: { en: 'to die laughing, hilarious', zh: '笑死' },
        sentences: [
          {
            text: '笑死我了。',
            pinyin: 'Xiào sǐ wǒ le.',
            meaning: { en: 'I am dying laughing.', zh: '看到好笑的东西。' },
          },
          {
            text: '太好笑了，笑死。',
            pinyin: 'Tài hǎoxiào le, xiào sǐ.',
            meaning: { en: 'So funny, I am dead.', zh: '网络夸张。' },
          },
          {
            text: '别笑了，我笑死了。',
            pinyin: 'Bié xiào le, wǒ xiào sǐ le.',
            meaning: { en: 'Stop, I cannot breathe laughing.', zh: '聊天夸张。' },
          },
        ],
        note: { en: '笑死 is everyday exaggeration, like 忙死了 / 渴死了 from earlier lessons.', zh: '「笑死」是日常夸张，和第 3、4 课的「忙死了」「渴死了」同理。' },
      },
      {
        word: '稍等',
        pinyin: 'shāo děng',
        meaning: { en: 'wait a moment', zh: '稍等' },
        sentences: [
          {
            text: '稍等一下。',
            pinyin: 'Shāo děng yíxià.',
            meaning: { en: 'One moment please.', zh: '礼貌请求等待。' },
          },
          {
            text: '稍等，我马上回。',
            pinyin: 'Shāo děng, wǒ mǎshàng huí.',
            meaning: { en: 'Hold on, I will reply shortly.', zh: '聊天中。' },
          },
          {
            text: '请稍等。',
            pinyin: 'Qǐng shāoděng.',
            meaning: { en: 'Please wait a moment.', zh: '客服标准用语。' },
          },
        ],
        note: { en: '稍 is a little; 稍等 is more polite than 等一下. 稍后 means later.', zh: '「稍」是一点儿；「稍等」比「等一下」更客气；「稍后」是稍后。' },
      },
    ],
  },
]

export function getCourse(slug: string): Course | undefined {
  return COURSES.find(c => c.slug === slug)
}

/** 课程按发布日期升序维护，最后一门即「今日课程」 */
export function isLatestCourse(slug: string): boolean {
  return COURSES.length > 0 && COURSES[COURSES.length - 1].slug === slug
}

/** 按界面语言取本地化字段；中文界面用中文，其余回退英文 */
export function localized(value: Localized, locale: string): string {
  return locale.startsWith('zh') ? value.zh : value.en
}

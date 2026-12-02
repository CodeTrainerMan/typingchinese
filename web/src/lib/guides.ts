/**
 * 指南内容层数据（SEO 内容层：承接"怎么在某某设备上打中文"这类真实搜索需求）
 *
 * 写死的静态内容而不是从词库生成 —— 指南要的是可照做的准确步骤，
 * 每篇结尾内链到练习入口，把指南流量导进产品。
 * 需求依据见 ref/growth/guide-content-plan.md（Google 自动补全实测）。
 */

export interface GuideSection {
  h2: string
  body: string[]
  list?: string[]
}

export interface Guide {
  slug: string
  /** 面向搜索的标题（英文，匹配查询词） */
  title: string
  description: string
  /** 主关键词（供参考/维护） */
  keyword: string
  intro: string
  sections: GuideSection[]
  nextGuideSlug?: string
}

export const GUIDES: Guide[] = [
  {
    slug: 'pinyin-typing-practice-for-beginners',
    title: 'How to Practise Pinyin Typing Online for Beginners',
    description:
      'Practise Mandarin pinyin with an English keyboard. Try 中国 as zhongguo, add tone numbers with zhong1guo2, and review words you miss for free.',
    keyword: 'pinyin typing practice for beginners',
    intro:
      'You can practise Mandarin pinyin on TypingChinese for free with a regular English keyboard. Start with a few HSK 1 words, type the pinyin you see, then try the same words with tone numbers. For example, type zhongguo for 中国 in Full mode or zhong1guo2 in Tones mode. You can start without creating an account.',
    sections: [
      {
        h2: 'Set up your first practice session',
        body: [
          'Open the HSK 1 word list linked below and start practising that list. In Settings, choose Follow for Practice mode, Type pinyin for Input method, and Full for Answer mode. Turn on Show pinyin hint if you are still learning how each syllable is spelled.',
          'Use an English keyboard so TypingChinese can check each letter as you type. If the keyboard opens a row of Chinese character candidates, switch back to English. To practise selecting and committing Chinese characters instead, choose Chinese IME under Input method.',
        ],
      },
      {
        h2: 'Try these three examples',
        body: [
          'Type the syllables together without spaces. In Tones mode, enter the tone number immediately after each syllable. When the written pinyin has ü, use the v key.',
        ],
        list: [
          '中国 (Zhōngguó, China) → zhongguo in Full mode, zhong1guo2 in Tones mode',
          '学校 (xuéxiào, school) → xuexiao in Full mode, xue2xiao4 in Tones mode',
          '女儿 (nǚ’ér, daughter) → nver in Full mode, nv3er2 in Tones mode',
        ],
      },
      {
        h2: 'Listen, type, and review the words you miss',
        body: [
          'Type a few words in Follow mode, then replay the word audio if your browser has a Chinese voice. Switch to Tones when the spellings feel familiar. Use the pinyin chart linked below to listen to a syllable on its own if you are unsure how it sounds.',
          'Open Mistakes to revisit words you got wrong. TypingChinese uses FSRS spaced repetition to schedule reviews and saves your progress in this browser.',
        ],
      },
    ],
  },
  {
    slug: 'type-chinese-windows-11',
    title: 'How to Type Chinese on Windows 11 (Pinyin Input Method Setup)',
    description:
      'Add the Microsoft Pinyin input method on Windows 11 or 10, switch keyboards with Win+Space, and type ü with v. Includes the one setting that breaks pinyin typing practice.',
    keyword: 'how to type chinese in windows 11',
    intro:
      'Typing Chinese on Windows comes down to one thing: adding a Chinese input method to the system. Once Microsoft Pinyin is installed, you can switch to it in any app — Word, Chrome, WeChat, anything.',
    sections: [
      {
        h2: 'Install the Microsoft Pinyin input method',
        body: [
          'Open Settings → Time & language → Language & region, then choose Add a language.',
          'Search for “Chinese (Simplified)”, tick “Install language pack”, and confirm. Windows downloads the basic typing support, which takes a minute.',
          'Click the “…” next to the language you just added → Language options. Under Keyboards, choose Add a keyboard and pick Microsoft Pinyin.',
        ],
      },
      {
        h2: 'Switch between English and Chinese',
        body: [
          'Win + Space cycles through every input method you have installed. Hold it and release to move one step, or keep tapping to loop around.',
          'Win + . opens the emoji and symbol panel, which is the fastest way to drop in punctuation like 。or 、.',
          'The taskbar shows which input method is active — check it first when typing suddenly produces the wrong script.',
        ],
      },
      {
        h2: 'Typing ü (the v rule)',
        body: [
          'There is no ü key on a normal keyboard. Every real pinyin input method — including the one this site grades against — uses v instead.',
          'So 女 is typed nv, 绿 is lv, and 略 is lve. This is not a workaround; it is the actual convention.',
        ],
        list: ['女 → nv', '绿 → lv', '略 → lve'],
      },
      {
        h2: 'The one thing that breaks pinyin practice',
        body: [
          'If you practise typing on TypingChinese with a Chinese input method still active, the letters never reach the page: the IME composes them into characters first, and per-letter grading stops working.',
          'Switch back to the English (Latin) keyboard before a practice session. On Windows that is Win + Space until the bar shows ENG.',
        ],
      },
    ],
  },
  {
    slug: 'type-chinese-mac',
    title: 'How to Type Chinese on Mac and MacBook (Pinyin + Handwriting)',
    description:
      'Add Chinese input sources on macOS, switch with Control+Space or Caps Lock, use trackpad handwriting, and type ü with v. Plus the setting to change before practising pinyin.',
    keyword: 'how to type chinese on mac',
    intro:
      'On macOS, Chinese typing is an input source. Add it once in System Settings and you can switch to it anywhere — including on a MacBook trackpad, which also supports handwriting recognition.',
    sections: [
      {
        h2: 'Add a Chinese input source',
        body: [
          'Open System Settings → Keyboard → Input Sources, then click the + button.',
          'Choose Chinese, Simplified and add Pinyin (Simplified). Add Handwriting as well if you want to write characters with your finger.',
          'The input menu in the menu bar shows the current source; tick “Show Input menu in menu bar” if you do not see it.',
        ],
      },
      {
        h2: 'Switching keyboards',
        body: [
          'Control + Space cycles to the next input source. On newer Macs the Globe key does the same thing, and Caps Lock can be assigned to switching in the Input Sources settings.',
          'To type pinyin letters, switch to ABC. macOS composes pinyin into characters inside the input method, so a Latin keyboard is what you want for practice.',
        ],
      },
      {
        h2: 'Trackpad handwriting',
        body: [
          'With the Handwriting input source active, write a character on the trackpad with your finger and macOS proposes candidates.',
          'It is slower than pinyin but useful when you can recognise a character and cannot recall its reading.',
        ],
      },
      {
        h2: 'Typing ü and practising',
        body: [
          'macOS follows the same convention as every other pinyin IME: type v for ü (女 → nv).',
          'Before a TypingChinese session, switch to ABC so each letter reaches the page and gets graded individually.',
        ],
        list: ['女 → nv', 'Switch to ABC before practising'],
      },
    ],
  },
  {
    slug: 'type-chinese-iphone',
    title: 'How to Type Chinese on iPhone and iPad (Pinyin + Handwriting)',
    description:
      'Add the Chinese Pinyin and Handwriting keyboards on iOS, switch with the globe key, and learn why pinyin practice needs the English keyboard.',
    keyword: 'how to write chinese characters on iphone',
    intro:
      'iOS ships with a full Chinese keyboard — you only have to enable it. Once added, Pinyin and Handwriting are available in every app that accepts text.',
    sections: [
      {
        h2: 'Enable the Chinese keyboard',
        body: [
          'Open Settings → General → Keyboard → Keyboards → Add New Keyboard, then choose Chinese (Simplified).',
          'Pick Pinyin for typing and Handwriting for drawing characters with your finger. You can add both.',
        ],
      },
      {
        h2: 'Switching keyboards',
        body: [
          'The globe key at the bottom left cycles through your keyboards. Long-press it to jump straight to a specific one.',
          'On iPad, the same key sits next to the space bar and behaves identically.',
        ],
      },
      {
        h2: 'Handwriting mode',
        body: [
          'In the handwriting keyboard, draw the character with your finger; candidates appear along the top. Writing characters on top of each other is supported when “Overlap” is enabled in keyboard settings.',
        ],
      },
      {
        h2: 'Practising pinyin on iOS',
        body: [
          'An iOS pinyin keyboard composes characters before the page sees your letters, so switch to the English keyboard when practising on TypingChinese.',
          'Typing ü works the same way here too: press v.',
        ],
      },
    ],
  },
  {
    slug: 'type-chinese-android',
    title: 'How to Type Chinese on Android (Gboard and Samsung Keyboard)',
    description:
      'Add the Chinese Pinyin keyboard on Gboard or Samsung Keyboard, switch languages by sliding the space bar, and type ü with v.',
    keyword: 'how to type chinese on samsung phone',
    intro:
      'Android phones type Chinese through the keyboard app rather than the OS. Gboard and Samsung Keyboard both ship with a Chinese (Simplified) Pinyin layout — you just need to turn it on.',
    sections: [
      {
        h2: 'Gboard',
        body: [
          'Open Settings → System → Languages & input → On-screen keyboard → Gboard → Languages.',
          'Choose Add keyboard, find Chinese (Simplified), and enable Pinyin. Long-press the comma key afterward to open Gboard settings directly.',
          'Switch languages by sliding the space bar left or right, or by tapping the globe key.',
        ],
      },
      {
        h2: 'Samsung Keyboard',
        body: [
          'Open Settings → General management → Samsung Keyboard settings → Languages and types → Manage input languages.',
          'Enable Chinese (Simplified), then pick Pinyin as the input type.',
        ],
      },
      {
        h2: 'Typing ü and practising',
        body: [
          'Android pinyin keyboards use v for ü as well: 女 is nv.',
          'For per-letter pinyin practice on TypingChinese, switch the keyboard back to English so letters reach the page unmodified.',
        ],
        list: ['女 → nv', 'Use the English layout for practice'],
      },
    ],
  },
  {
    slug: 'type-chinese-in-any-app',
    title: 'How to Type Chinese in WhatsApp, WeChat or Any App',
    description:
      'Apps do not handle Chinese input — your operating system does. Once the keyboard is installed, switching works the same in every app, on desktop and mobile.',
    keyword: 'how to type chinese in whatsapp',
    intro:
      'A common misconception is that each app needs its own Chinese setting. It does not: input methods belong to the operating system. Install one at the system level and every app can use it.',
    nextGuideSlug: 'pinyin-typing-practice-for-beginners',
    sections: [
      {
        h2: 'Why the app does not matter',
        body: [
          'When you type, the app only receives finished text. Deciding which characters your keystrokes become is the input method’s job, and that lives in Windows, macOS, iOS or Android — not in WhatsApp, WeChat, or your browser.',
          'So the setup step is per device, not per app. Do it once and it works everywhere.',
        ],
      },
      {
        h2: 'On a phone',
        body: [
          'Enable the Chinese keyboard in system settings (see the iPhone and Android guides), then switch with the globe key whenever you are in a text field.',
          'Long-pressing the globe key lets you jump straight to Chinese instead of cycling.',
        ],
      },
      {
        h2: 'On a computer',
        body: [
          'Windows: Win + Space. macOS: Control + Space or the Globe key. The menu bar or taskbar shows which input method is active.',
          'If typing produces Latin letters instead of characters, you are simply on the wrong input method — switch again.',
        ],
      },
      {
        h2: 'If you see empty boxes',
        body: [
          'Empty rectangles (tofu) mean a missing font, not a typing problem. On desktop, installing the language pack with the input method usually fixes it; on mobile it is rare.',
        ],
      },
    ],
  },
  {
    slug: 'chinese-keyboard-online',
    title: 'Type Chinese Online Without Installing an Input Method',
    description:
      'Options for typing Chinese when you cannot install software: browser-based input tools, copy-paste workflows, and why pinyin practice only needs a normal English keyboard.',
    keyword: 'chinese keyboard online',
    intro:
      'On a locked-down work machine, a shared library computer, or a borrowed laptop, installing an input method may not be an option. You still have ways to produce Chinese text.',
    sections: [
      {
        h2: 'Browser-based input tools',
        body: [
          'Web-based IMEs let you type pinyin into a page and copy the resulting characters out. They are slower than a native input method and depend on the site staying up, but they need no installation.',
          'They are fine for occasional use — writing one message, filling in a form — and frustrating for anything longer.',
        ],
      },
      {
        h2: 'The copy-paste workflow',
        body: [
          'For one-off needs, typing into an online tool and pasting the result is often faster than fighting with settings you cannot change.',
        ],
      },
      {
        h2: 'For practising, you need nothing installed',
        body: [
          'Practising pinyin is different from producing Chinese text: you only need to type Latin letters. TypingChinese grades each letter you type, so a plain English keyboard is enough — no input method, no admin rights, nothing to install.',
          'That also makes it usable on locked-down machines where a real IME cannot be added.',
        ],
      },
      {
        h2: 'When you should install a real input method',
        body: [
          'If you write Chinese regularly, a native IME is worth the two minutes: it learns your habits, handles punctuation properly, and works offline and everywhere.',
        ],
      },
    ],
  },
  {
    slug: 'pinyin-u-umlaut-v-rule',
    title: 'How to Type ü in Pinyin (It Is Just the v Key)',
    description:
      'There is no ü key on a keyboard. Every pinyin input method types it as v — plus the cases where ü is simply written as u.',
    keyword: 'how to type u umlaut in pinyin',
    intro:
      'The two dots look like a problem, and then you learn the rule: on a keyboard, ü is v. Every real pinyin input method follows it, including the one this site grades against.',
    sections: [
      {
        h2: 'The rule',
        body: ['Type v wherever a syllable has ü. The input method turns it into ü on screen.'],
        list: ['女 (woman) → nv', '绿 (green) → lv', '略 (brief) → lve'],
      },
      {
        h2: 'When ü is written as u',
        body: [
          'After j, q, x and y, the two dots are dropped in writing even though the sound is still ü. You type the plain letter u, and it is still correct.',
          'This trips people up because the spelling and the pronunciation disagree — the spelling is conventional, not phonetic.',
        ],
        list: ['句 (sentence) → ju', '去 (go) → qu', '学 (learn) → xue', '鱼 (fish) → yu'],
      },
      {
        h2: 'After n and l, keep the dots',
        body: [
          'With n and l the ü stays written as ü (typed as v), because plain u is already a different sound there.',
          'Compare: 路 lù (road) is lu, but 绿 lǜ (green) is lv. Mixing them up changes the word.',
        ],
      },
      {
        h2: 'Practising it',
        body: [
          'TypingChinese grades against the same convention, so what you learn here transfers directly to Microsoft Pinyin, Gboard and every other IME.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-learn-chinese',
    title: 'How to Learn Chinese for Beginners (Step-by-Step Study Plan)',
    description:
      'A practical roadmap to learn Mandarin Chinese from scratch: master pinyin and the 4 tones first, build HSK 1–6 vocabulary by typing, and retain words with FSRS spaced repetition.',
    keyword: 'how to learn chinese',
    intro:
      'Learning Mandarin Chinese feels overwhelming until you break it into four sequential layers: pronunciation (pinyin + tones), core vocabulary (HSK 1–3), character recognition & stroke order, and spaced-repetition review. Typing pinyin connects all four layers in one daily habit.',
    sections: [
      {
        h2: 'Step 1: Master Pinyin and the 4 Mandarin tones first',
        body: [
          'Pinyin is the phonetic alphabet of Mandarin Chinese. Spend your first week learning the 23 initials, 24 finals, and how the four tones change word meanings (for example, mā 妈 mother vs. mǎ 马 horse).',
          'Use the interactive Pinyin Chart on TypingChinese to hear every syllable, then test your ear with the 10-question Pinyin Quiz.',
        ],
      },
      {
        h2: 'Step 2: Learn HSK 1–6 vocabulary by typing',
        body: [
          'Passive flashcard tapping makes it easy to fool yourself. Active recall—hearing or seeing an English prompt and typing the exact pinyin and tone numbers—forces your brain to retrieve both pronunciation and spelling.',
          'Start with HSK 1 (150 words), then progress through HSK 2 and HSK 3 to cover everyday conversation.',
        ],
      },
      {
        h2: 'Step 3: Review missed words with FSRS spaced repetition',
        body: [
          'Every word you miss goes into your Mistake Notebook and is scheduled automatically by the FSRS algorithm right before you would forget it. Fifteen minutes a day beats cramming once a week.',
        ],
      },
    ],
    nextGuideSlug: 'learn-chinese-pinyin-guide',
  },
  {
    slug: 'learn-chinese-pinyin-guide',
    title: 'Complete Guide to Chinese Pinyin (Initials, Finals & Spelling Rules)',
    description:
      'Learn how Mandarin Chinese pinyin works: 23 initials, 24 finals, 16 whole syllables, tone mark placement, and tricky letters like j, q, x, zh, ch, sh, and ü.',
    keyword: 'learn chinese pinyin',
    intro:
      'Hanyu Pinyin is the official romanization system for Standard Mandarin Chinese. Because it uses the Latin alphabet, English speakers can learn to read and type pinyin in a few days once they know where Mandarin sounds differ from English.',
    sections: [
      {
        h2: 'Initials and Finals',
        body: [
          'Almost every Chinese syllable splits into an initial consonant (like b, p, m, f, zh, ch, sh) and a final vowel or nasal ending (like a, o, e, ai, ang, ong).',
          'Sixteen whole syllables—such as zhi, chi, shi, ri, zi, ci, si, yi, wu, yu—are memorized as complete units.',
        ],
      },
      {
        h2: 'The tricky sounds for English speakers',
        body: [
          'Pay extra attention to j/q/x versus zh/ch/sh/r, and remember that ü is typed as v on QWERTY keyboards after n and l (nv for 女, lv for 绿), while written as u after j, q, x, and y.',
        ],
      },
    ],
    nextGuideSlug: 'chinese-tones-guide',
  },
  {
    slug: 'chinese-tones-guide',
    title: 'How to Master the 4 Mandarin Chinese Tones (With Typing Practice)',
    description:
      'Understand the 4 Mandarin Chinese tones plus the neutral tone: pitch contours, tone sandhi rules, and how to practice tone numbers (1–4) while typing pinyin.',
    keyword: 'chinese tones guide',
    intro:
      'Mandarin Chinese is a tonal language: the pitch contour of a syllable changes its meaning completely. Learning tones early prevents fossilized pronunciation mistakes later.',
    sections: [
      {
        h2: 'The four main tones + neutral tone',
        body: [
          'Every Mandarin syllable carries one of five pitch patterns:',
        ],
        list: [
          '1st Tone (ā — high and flat, 55): mā 妈 (mother)',
          '2nd Tone (á — rising, 35): má 麻 (hemp)',
          '3rd Tone (ǎ — dipping/low, 214): mǎ 马 (horse)',
          '4th Tone (à — sharp falling, 51): mà 骂 (scold)',
          'Neutral Tone (a — light and short): ma 吗 (question particle)',
        ],
      },
      {
        h2: 'Practice tones actively with Tones Mode',
        body: [
          'In TypingChinese Settings, switch Answer Mode to Tones so you type the tone number after every syllable (e.g. zhong1guo2 for 中国). This trains tone recall alongside spelling.',
        ],
      },
    ],
    nextGuideSlug: 'hsk-1-to-6-study-guide',
  },
  {
    slug: 'hsk-1-to-6-study-guide',
    title: 'HSK 1–6 Vocabulary Guide: Word Counts, Flashcards & Typing Practice',
    description:
      'Everything you need to know about HSK 1 through HSK 6 vocabulary: cumulative word counts (150 to 5,000+ words), study timeline, and free Anki + typing practice.',
    keyword: 'hsk 1 to 6 vocabulary guide',
    intro:
      'The HSK (Hanyu Shuiping Kaoshi) is the standard proficiency benchmark for Mandarin Chinese. Knowing how many words each level requires helps you set realistic weekly targets.',
    sections: [
      {
        h2: 'HSK 1–6 Word Counts at a Glance',
        body: [
          'Each HSK level builds cumulatively on the previous level:',
        ],
        list: [
          'HSK 1: 150 words — basic greetings, numbers, family, and daily verbs',
          'HSK 2: 300 cumulative words — shopping, travel, weather, and comparisons',
          'HSK 3: 600 cumulative words — everyday work, study, and opinions',
          'HSK 4: 1,200 cumulative words — fluent discussion on common topics',
          'HSK 5: 2,500 cumulative words — reading newspapers and watching Chinese media',
          'HSK 6: 5,000+ cumulative words — advanced comprehension and idioms',
        ],
      },
      {
        h2: 'Study online or import into Anki',
        body: [
          'You can browse and practise all 5,004 HSK 1–6 words directly in your browser on TypingChinese, or download our free HSK 1–6 Anki deck (.apkg) with pinyin, tones, and English definitions.',
        ],
      },
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}

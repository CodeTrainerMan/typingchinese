import type { Locale } from './types'

/**
 * Geo 落地页数据（Preply「[语言] tutor in [城市]」模式的本土化移植）。
 *
 * 每个条目对应 geo.ts 里 COUNTRY_TO_LOCALE 的一个国家/地区，用该地区的
 * 界面语言（locale）渲染：hero 用界面语言包文案，seoTitle / seoDescription / learnTip / faqs
 * 全部用当地母语书写，直接承接各国本土“学中文 / 学拼音 / 中文打字”搜索词。
 */
export interface RegionPage {
  /** ISO 国家/地区码，用作 URL 段 /region/[code] */
  code: string
  /** 该地区的界面语言（来自 geo.ts 的映射） */
  locale: Locale
  /** 本地语言中的国家/地区名 */
  country: string
  /** 英文名（用于 URL 关键词锚定） */
  countryEn: string
  /** 该地区主要/官方语言（用于本地化提示） */
  officialLang: string
  /** 本地化页面标题（含当地母语核心词） */
  seoTitle: string
  /** 本地化页面描述（含当地母语核心词） */
  seoDescription: string
  /** 针对该地区的中文学习提示（当地语言，独特内容） */
  learnTip: string
  /** 该地区常见问题（当地语言，内容独特） */
  faqs: { q: string; a: string }[]
}

export const REGION_PAGES: RegionPage[] = [
  {
    code: 'CN',
    locale: 'zh-CN',
    country: '中国',
    countryEn: 'China',
    officialLang: 'Mandarin Chinese',
    seoTitle: '中文拼音打字练习与普通话词汇训练（免费） | TypingChinese',
    seoDescription:
      '免费在线中文打字与拼音练习平台：支持 HSK 1–6 词库、声调训练、FSRS 间隔重复记忆与汉字笔顺书写，无需注册即可开始。',
    learnTip: '作为母语者，真正的差距是把“能认读”练成“盲打”的肌肉记忆。每天跟打 10 分钟，TypingChinese 会把你打错的词自动排进间隔复习。',
    faqs: [
      { q: '在中国怎么练好中文打字？', a: '用拼音输入法每天跟打，把易混词（如“时候/事实”）交给间隔重复来巩固，比单纯背词表更有效。' },
      { q: '支持简体中文界面吗？', a: '支持，所有界面、统计与复习进度全部本地保存，无需注册。' },
    ],
  },
  {
    code: 'HK',
    locale: 'zh-TW',
    country: '香港',
    countryEn: 'Hong Kong',
    officialLang: 'Cantonese & English',
    seoTitle: '普通話拼音打字練習・香港免費線上學中文 | TypingChinese',
    seoDescription:
      '為香港學習者打造的免費普通話拼音打字與漢字筆順練習平台，涵蓋 HSK 1–6 詞彙、四聲訓練與 FSRS 記憶法，免註冊直接使用。',
    learnTip: '香港同學可利用已有漢字認讀基礎，把重點放在普通話聲母（zh/ch/sh vs z/c/s）與四聲的輸入，聽寫模式尤其有效。',
    faqs: [
      { q: '粵語母語者怎麼練習普通話拼音打字？', a: '用聽寫模式辨別翹舌音與四聲，把易混淆的字詞交給間隔複習。' },
      { q: '支援繁體中文介面嗎？', a: '支援繁體中文介面，本機儲存進度，免註冊。' },
    ],
  },
  {
    code: 'TW',
    locale: 'zh-TW',
    country: '台灣',
    countryEn: 'Taiwan',
    officialLang: 'Mandarin Chinese (Traditional)',
    seoTitle: '漢語拼音打字練習・台灣免費線上中文輸入訓練 | TypingChinese',
    seoDescription:
      '習慣注音輸入也能快速上手漢語拼音！免費線上練習漢語拼音打字、四聲辨別、HSK 詞彙與漢字筆順，無需登入。',
    learnTip: '習慣注音輸入的同學可直接對照漢語拼音規則（j/q/x、zh/ch/sh 与 ü 用 v 輸入），每天 10 分鐘就能流暢切換兩種輸入法。',
    faqs: [
      { q: '台灣學習者慣用注音，適合學漢語拼音嗎？', a: '非常適合，掌握漢語拼音規則並用打字跟練，國際溝通與跨平台輸入更方便。' },
      { q: '支援繁體介面嗎？', a: '支援完整繁體中文介面。' },
    ],
  },
  {
    code: 'MO',
    locale: 'zh-TW',
    country: '澳門',
    countryEn: 'Macau',
    officialLang: 'Cantonese & Portuguese',
    seoTitle: '澳門免費普通話拼音打字與中文學習平台 | TypingChinese',
    seoDescription:
      '免費線上練習普通話拼音輸入、四聲辨音、HSK 1–6 詞彙與漢字筆順動畫，支援繁體與葡萄牙語介面，免帳號即開即練。',
    learnTip: '澳門同時有粵語與葡語環境，TypingChinese 支援繁體中文與葡萄牙語介面，方便隨時切換練普通話拼音。',
    faqs: [
      { q: '可同時用繁體與葡語學習嗎？', a: '可以在設定中隨時切換繁體中文或葡萄牙語介面。' },
      { q: '需要帳號嗎？', a: '完全不需要帳號，所有學習紀錄儲存在本機瀏覽器。' },
    ],
  },
  {
    code: 'JP',
    locale: 'ja',
    country: '日本',
    countryEn: 'Japan',
    officialLang: 'Japanese',
    seoTitle: '中国語を学ぶ・ピンインタイピング練習（無料） | TypingChinese',
    seoDescription:
      '無料で中国語を学ぶならTypingChinese。ピンイン入力タイピング、四声トレーニング、HSK 1〜6級単語、漢字書き順練習をブラウザで今すぐ体験。',
    learnTip: 'あなたの漢字の基礎は天生的な強みです。難点はピンインの声調。音読み（on-yomi）をピンインにマッピングすれば、入門が大幅に速くなります。',
    faqs: [
      { q: '日本人が中国語タイピングを始めるには？', a: 'ピンインのタイピング練習から始め、漢字の基礎を活かし、四声の聞き分けと入力に集中します。' },
      { q: 'TypingChinese は日本語対応ですか？', a: 'はい、日本語インターフェースを提供しています。進捗はブラウザに保存され、アカウント不要です。' },
    ],
  },
  {
    code: 'KR',
    locale: 'ko',
    country: '한국',
    countryEn: 'South Korea',
    officialLang: 'Korean',
    seoTitle: '중국어 배우기 · 병음 타자 연습 무료 사이트 | TypingChinese',
    seoDescription:
      '중국어 배우기와 한어병음 타자 연습을 한 번에! HSK 1~6급 단어, 성조 훈련, 한자 획순 쓰기, FSRS 간격 반복 학습을 계정 없이 무료로 이용하세요.',
    learnTip: '한자(Hanja)는 중국어와 어근을 같이합니다 — 부수 색인으로 어휘를 넓히고, 핀인 입력에 집중하세요.',
    faqs: [
      { q: '한국 학습자가 중국어 타자를 효율적으로 연습하는 법?', a: '한자 어근을 활용해 어휘를 넓히고, 타자로 핀인 입력을 굳힙니다. 틀린 단어는 자동 복습됩니다.' },
      { q: '한국어 인터페이스가 있나요?', a: '네, 한국어 인터페이스를 지원하며 계정이 필요 없습니다.' },
    ],
  },
  {
    code: 'RU',
    locale: 'ru',
    country: 'Россия',
    countryEn: 'Russia',
    officialLang: 'Russian',
    seoTitle: 'Учить китайский язык онлайн — тренажёр пиньиня бесплатно | TypingChinese',
    seoDescription:
      'Изучайте китайский язык и печатайте пиньинь онлайн бесплатно: слова HSK 1–6, тренировка 4 тонов, порядок черт и интервальное повторение FSRS без регистрации.',
    learnTip: 'Носители кириллицы могут сопоставить звуки с пиньинем; тоновая система — это новый слой, который нужно ежедневно усваивать.',
    faqs: [
      { q: 'С чего начать русскому ученику?', a: 'Начните с печати пиньиня, сделав акцент на четырёх тонах; неверные слова уходят на повторение.' },
      { q: 'Есть ли русский интерфейс?', a: 'Да, интерфейс на русском; прогресс сохраняется локально, аккаунт не нужен.' },
    ],
  },
  {
    code: 'UA',
    locale: 'uk',
    country: 'Україна',
    countryEn: 'Ukraine',
    officialLang: 'Ukrainian',
    seoTitle: 'Вивчайте китайську мову онлайн — тренажер піньїнь | TypingChinese',
    seoDescription:
      'Безкоштовне вивчення китайської мови через друк піньїнь: словник HSK 1–6, 4 тони, порядок рисок ієрогліфів та інтервальне повторення FSRS без реєстрації.',
    learnTip: 'Українці дуже швидко вчать піньїнь; чотири тони — це головна нова деталь для щоденної практики.',
    faqs: [
      { q: 'З чого почати українському учню?', a: 'Почніть із друку піньїнь, зосередьтесь на тонах; невірні слова потрапляють у повторення.' },
      { q: 'Чи потрібен акаунт?', a: 'Ні, усе працює локально у браузері.' },
    ],
  },
  {
    code: 'FR',
    locale: 'fr',
    country: 'France',
    countryEn: 'France',
    officialLang: 'French',
    seoTitle: 'Apprendre le chinois en ligne — Exercices de Pinyin gratuits | TypingChinese',
    seoDescription:
      'Apprenez le chinois mandarin en tapant le pinyin gratuitement : vocabulaire HSK 1–6, entraînement aux 4 tons, ordre des traits et révision espacée FSRS sans compte.',
    learnTip: 'Les francophones ont tendance à trop appuyer les tons — de courtes dictées quotidiennes entraînent vite l’oreille.',
    faqs: [
      { q: 'Les tons chinois sont-ils difficiles pour un francophone?', a: 'C’est la difficulté nouvelle; de courtes dictées quotidiennes font vite acquérir la perception des tons.' },
      { q: 'TypingChinese a-t-il une interface française?', a: 'Oui, l’interface est en français; la progression est sauvegardée localement, sans compte.' },
    ],
  },
  {
    code: 'DE',
    locale: 'de',
    country: 'Deutschland',
    countryEn: 'Germany',
    officialLang: 'German',
    seoTitle: 'Chinesisch lernen online — Kostenloses Pinyin-Tipptraining | TypingChinese',
    seoDescription:
      'Lernen Sie Chinesisch (Mandarin) kostenlos durch Pinyin-Tippen: HSK 1–6 Wortschatz, 4 Töne trainieren, Strichfolge lernen und FSRS-Wiederholung ohne Anmeldung.',
    learnTip: 'Deutsche Lernende profitieren vom Tonpaar-Training; 10 Minuten Tippen täglich automatisiert die Pinyin-Eingabe.',
    faqs: [
      { q: 'Wie übt ein deutscher Lernender das Chinesisch-Tippen?', a: 'Tippen Sie täglich 10 Minuten, fokus auf Tonpaare; falsche Wörter werden automatisch wiederholt.' },
      { q: 'Gibt es eine deutsche Oberfläche?', a: 'Ja, die Oberfläche ist auf Deutsch; Fortschritt wird lokal gespeichert, kein Konto nötig.' },
    ],
  },
  {
    code: 'ES',
    locale: 'es',
    country: 'España',
    countryEn: 'Spain',
    officialLang: 'Spanish',
    seoTitle: 'Aprender chino online gratis — Práctica de Pinyin y escritura | TypingChinese',
    seoDescription:
      'Aprende chino mandarín gratis escribiendo pinyin: vocabulario HSK 1–6, práctica de los 4 tonos, orden de trazos y repetición espaciada FSRS sin registro.',
    learnTip: 'En español y en chino los tonos transmiten significado — usa esa analogía para practicar la entrada de pinyin.',
    faqs: [
      { q: '¿Tienen ventaja los hispanohablantes con los tonos chinos?', a: 'Sí, la analogía del tono con significado ayuda; el tipeo diario fija la entrada.' },
      { q: '¿TypingChinese tiene interfaz en español?', a: 'Sí, soporta español; no requiere cuenta.' },
    ],
  },
  {
    code: 'PT',
    locale: 'pt',
    country: 'Portugal',
    countryEn: 'Portugal',
    officialLang: 'Portuguese',
    seoTitle: 'Aprender chinês online grátis — Prática de Pinyin e HSK | TypingChinese',
    seoDescription:
      'Aprenda chinês mandarim gratuitamente digitando pinyin: vocabulário HSK 1–6, treino dos 4 tons, ordem dos traços e revisão espaçada FSRS sem conta.',
    learnTip: 'Os lusófonos aprendem pinyin rápido; o tipeo diário fixa os pares de tons mais difíceis.',
    faqs: [
      { q: 'Como um lusofalante pratica datilografia chinesa?', a: 'Tipeie diariamente 10 minutos, foque nos pares de tons; palavras erradas entram em revisão.' },
      { q: 'Tem interface em português?', a: 'Sim, suporta português; sem conta.' },
    ],
  },
  {
    code: 'TH',
    locale: 'th',
    country: 'ประเทศไทย',
    countryEn: 'Thailand',
    officialLang: 'Thai',
    seoTitle: 'เรียนภาษาจีนออนไลน์ฟรี — ฝึกพิมพ์พินอินและคำศัพท์ HSK | TypingChinese',
    seoDescription:
      'เรียนภาษาจีนกลางฟรีด้วยการฝึกพิมพ์พินอิน ฝึกวรรณยุกต์จีน 4 เสียง คำศัพท์ HSK 1–6 และฝึกเขียนลำดับขีดตัวอักษรจีน ไม่ต้องสมัครสมาชิก',
    learnTip: 'ภาษาไทยเป็นภาษา tone เช่นกัน แนวคิดจึงโอนย้ายได้โดยตรง — จับคู่วรรณยุกต์ไทยเข้ากับสี่เสียงของจีนกลาง',
    faqs: [
      { q: 'ผู้ใช้ชาวไทยเรียนวรรณยุกต์จีนยากไหม?', a: 'ไม่ยาก เพราะคุ้นเคยกับแนวคิดวรรณยุกต์แล้ว จับคู่วรรณยุกต์ไทยเข้ากับสี่เสียงได้เลย' },
      { q: 'TypingChinese มีภาษาไทยไหม?', a: 'มี รองรับภาษาไทย ไม่ต้องสมัครบัญชี' },
    ],
  },
  {
    code: 'VN',
    locale: 'vi',
    country: 'Việt Nam',
    countryEn: 'Vietnam',
    officialLang: 'Vietnamese',
    seoTitle: 'Học tiếng Trung & Luyện gõ Pinyin miễn phí | TypingChinese',
    seoDescription:
      'Học tiếng Trung online miễn phí qua luyện gõ Pinyin: từ vựng HSK 1–6, luyện 4 thanh điệu, tập viết chữ Hán theo thứ tự nét và ôn tập FSRS không cần tài khoản.',
    learnTip: 'Tiếng Việt có thanh điệu và dùng chữ Latinh, nên pinyin rất quen thuộc — hãy tập trung vào dấu thanh.',
    faqs: [
      { q: 'Người Việt học pinyin có dễ không?', a: 'Dễ, vì quen với chữ Latinh và thanh điệu; tập trung vào dấu thanh bốn tiếng.' },
      { q: 'TypingChinese có giao diện tiếng Việt không?', a: 'Có, hỗ trợ tiếng Việt; không cần tài khoản.' },
    ],
  },
  {
    code: 'ID',
    locale: 'id',
    country: 'Indonesia',
    countryEn: 'Indonesia',
    officialLang: 'Indonesian',
    seoTitle: 'Belajar Bahasa Mandarin & Latihan Ketik Pinyin Gratis | TypingChinese',
    seoDescription:
      'Belajar bahasa Mandarin online gratis dengan latihan mengetik pinyin: kosakata HSK 1–6, latihan 4 nada, urutan goresan Hanzi, dan ulasan FSRS tanpa akun.',
    learnTip: 'Bahasa Indonesia tidak memiliki nada, jadi empat nada Mandarin adalah hal baru yang perlu dilatih setiap hari.',
    faqs: [
      { q: 'Bagaimana penyuka Indonesia melatih nada Mandarin?', a: 'Tulis ikut setiap hari singkat, fokus pada empat nada; kata salah masuk ke ulangan.' },
      { q: 'Apakah TypingChinese ada antarmuka Indonesia?', a: 'Ya, mendukung bahasa Indonesia; tanpa akun.' },
    ],
  },
  {
    code: 'SA',
    locale: 'ar',
    country: 'السعودية',
    countryEn: 'Saudi Arabia',
    officialLang: 'Arabic',
    seoTitle: 'تعلم اللغة الصينية وتدريب البينيين مجاناً | TypingChinese',
    seoDescription:
      'تعلّم اللغة الصينية (الماندرين) مجاناً عبر كتابة البينيين: مفردات HSK 1–6، تدريب النغمات الأربع، تعلم كتابة الرموز الصينية والمراجعة المتباعدة FSRS دون حساب.',
    learnTip: 'يبدأ المتحدثون بالعربية بنظام البينيين اللاتيني بسرعة؛ ركّز على إتقان النغمات الأربع في الصينية عبر الاستماع والكتابة اليومية لمدة 10 دقائق.',
    faqs: [
      { q: 'كيف أبدأ تعلم اللغة الصينية من الصفر في السعودية؟', a: 'ابدأ بجدول البينيين لسماع الأصوات ثم تدرّب على كتابة كلمات HSK 1 يومياً؛ يقوم النظام بجدولة الأخطاء تلقائياً.' },
      { q: 'هل يدعم الموقع الواجهة العربية؟', a: 'نعم، يدعم واجهة عربية كاملة من اليمين إلى اليسار دون الحاجة لإنشاء حساب.' },
    ],
  },
  {
    code: 'AE',
    locale: 'ar',
    country: 'الإمارات',
    countryEn: 'United Arab Emirates',
    officialLang: 'Arabic',
    seoTitle: 'تعلم الصينية أونلاين وكتابة البينيين — الإمارات | TypingChinese',
    seoDescription:
      'منصة مجانية لتعلم اللغة الصينية والماندرين في الإمارات: تدريب كتابة البينيين، جدول الأصوات والنغمات الأربع، مفردات HSK 1–6 وكتابة الرموز الصينية.',
    learnTip: 'الجمع بين الاستماع لنطق البينيين وكتابته على لوحة المفاتيح يرسّخ الكلمات الصينية أسرع من الحفظ النظري فقط.',
    faqs: [
      { q: 'هل أحتاج لتثبيت لوحة مفاتيح صينية للتدريب؟', a: 'لا، يمكنك البدء بلوحة المفاتيح الإنجليزية العادية أو استخدام لوحة البينيين المباشرة داخل المتصفح.' },
      { q: 'هل الموقع مجاني ومفتوح المصدر؟', a: 'نعم، مجاني 100% ويعمل مباشرة في المتصفح دون تسجيل.' },
    ],
  },
  {
    code: 'EG',
    locale: 'ar',
    country: 'مصر',
    countryEn: 'Egypt',
    officialLang: 'Arabic',
    seoTitle: 'تعلم اللغة الصينية مجاناً واختبار البينيين — مصر | TypingChinese',
    seoDescription:
      'تعلّم اللغة الصينية في مصر مجاناً: مفردات HSK من المستوى 1 إلى 6، تدريبات البينيين والنغمات، وكتابة الرموز الصينية خطوة بخطوة مع مراجعة ذكية.',
    learnTip: 'خصّص 10 دقائق يومياً لكتابة كلمات HSK 1 بالبينيين مع أرقام النغمات (مثل zhong1guo2)، وستلاحظ تحسناً سريعاً في القراءة والنطق.',
    faqs: [
      { q: 'كيف تساعدني الكتابة على تعلم اللغة الصينية؟', a: 'الكتابة بالبينيين تجبر الدماغ على تذكر النطق والنغمة معاً، وتنتقل الأخطاء تلقائياً لدفتر المراجعة.' },
      { q: 'هل يعمل الموقع دون حساب أو اشتراك؟', a: 'نعم، مجاني بالكامل وتُحفظ بيانات تقدمك محلياً في المتصفح.' },
    ],
  },
]

export function getRegionPage(code: string): RegionPage | undefined {
  return REGION_PAGES.find((p) => p.code.toUpperCase() === code.toUpperCase())
}

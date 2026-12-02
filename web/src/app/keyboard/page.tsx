import type { Metadata } from 'next'
import Link from 'next/link'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import OnlinePinyinKeyboard, { type KeyboardEntry } from '@/components/OnlinePinyinKeyboard'
import { ogImages, twitterImages } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Online Chinese Pinyin Keyboard — Type Chinese Online Free | TypingChinese',
  description:
    'Type Chinese characters online with our free pinyin keyboard. No download or IME setup required—enter pinyin on any English keyboard, pick Hanzi candidates, and copy.',
  alternates: { canonical: '/keyboard' },
  openGraph: {
    title: 'Online Chinese Pinyin Keyboard — Type Chinese Online Free',
    description:
      'Type Chinese characters online in your browser using standard pinyin. No installation required.',
    url: '/keyboard',
    type: 'website',
    images: ogImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Chinese Pinyin Keyboard — Type Chinese Online Free',
    description: 'Type Chinese characters online in your browser using standard pinyin.',
    images: twitterImages,
  },
}

interface RawDictWord {
  word: string
  pinyin?: string[]
  flat?: string
  trans?: string
}

const COMMON_PHRASES: KeyboardEntry[] = [
  { w: '你好', f: 'nihao', p: 'nǐ hǎo', t: 'hello' },
  { w: '您好', f: 'ninhao', p: 'nín hǎo', t: 'hello (polite)' },
  { w: '早上好', f: 'zaoshanghao', p: 'zǎo shang hǎo', t: 'good morning' },
  { w: '晚安', f: 'wanan', p: 'wǎn ān', t: 'good night' },
  { w: '谢谢', f: 'xiexie', p: 'xiè xie', t: 'thank you' },
  { w: '不客气', f: 'bukeqi', p: 'bù kè qi', t: "you're welcome" },
  { w: '对不起', f: 'duibuqi', p: 'duì bu qǐ', t: 'sorry' },
  { w: '没关系', f: 'meiguanxi', p: 'méi guān xi', t: "it's okay" },
  { w: '再见', f: 'zaijian', p: 'zài jiàn', t: 'goodbye' },
  { w: '请问', f: 'qingwen', p: 'qǐng wèn', t: 'excuse me' },
  { w: '中文', f: 'zhongwen', p: 'zhōng wén', t: 'Chinese language' },
  { w: '拼音', f: 'pinyin', p: 'pīn yīn', t: 'pinyin' },
  { w: '学习', f: 'xuexi', p: 'xué xí', t: 'to study; learn' },
  { w: '我爱你', f: 'woaini', p: 'wǒ ài nǐ', t: 'I love you' },
]

function loadKeyboardEntries(): KeyboardEntry[] {
  const files = ['hsk1.json', 'hsk2.json', 'hsk3.json', 'daily.json', 'hsk4.json']
  const seen = new Set<string>()
  const result: KeyboardEntry[] = []

  for (const item of COMMON_PHRASES) {
    const key = `${item.w}|${item.f}`
    seen.add(key)
    result.push(item)
  }

  for (const name of files) {
    try {
      const raw = JSON.parse(
        readFileSync(join(process.cwd(), 'public', 'dicts', name), 'utf-8'),
      ) as { words?: RawDictWord[] }
      for (const item of raw.words ?? []) {
        const flat = (item.flat ?? '').toLowerCase()
        if (!item.word || !flat) continue
        const key = `${item.word}|${flat}`
        if (seen.has(key)) continue
        seen.add(key)
        result.push({
          w: item.word,
          f: flat,
          p: (item.pinyin ?? []).join(' '),
          t: item.trans ?? '',
        })
      }
    } catch {
      // ignore missing optional dict
    }
  }
  return result
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'TypingChinese Online Pinyin Keyboard',
      url: 'https://www.typingchinese.club/keyboard',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Free browser-based Chinese Pinyin keyboard to type Chinese characters online without installing an IME.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.typingchinese.club/' },
        { '@type': 'ListItem', position: 2, name: 'Online Chinese Keyboard', item: 'https://www.typingchinese.club/keyboard' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How can I type Chinese online without installing a keyboard?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use the TypingChinese Online Pinyin Keyboard above. Type Mandarin pinyin (such as nihao or xiexie) into the pinyin box and press Space or keys 1–9 to insert Chinese characters.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I type ü in pinyin on an English keyboard?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Replace ü with the letter v. For example, type nv for 女 and lv for 绿.',
          },
        },
      ],
    },
  ],
}

export default function KeyboardPage() {
  const entries = loadKeyboardEntries()

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-xs text-dim">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-1">/</span>
        <span>Online Chinese Keyboard</span>
      </nav>

      <h1 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
        Online Chinese Pinyin Keyboard (Type Chinese Online)
      </h1>
      <p className="mt-3 text-sm leading-6 text-dim sm:text-base">
        Type Mandarin Chinese characters directly in your browser using a standard English QWERTY
        keyboard. No software download or OS input method setup required.
      </p>

      <div className="mt-6">
        <OnlinePinyinKeyboard entries={entries} />
      </div>

      <section className="mt-10 space-y-6 text-sm leading-6 text-dim sm:text-base">
        <div>
          <h2 className="text-lg font-semibold text-ink">How to use this Chinese Pinyin keyboard</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Type pinyin syllables without tone marks into the pinyin input box (for example, <code className="text-ink">nihao</code>, <code className="text-ink">zhongguo</code>, or <code className="text-ink">xiexie</code>).</li>
            <li>Press <strong className="text-ink">Space</strong> or <strong className="text-ink">Enter</strong> to select the first character candidate, or press <strong className="text-ink">1–9</strong> to pick any candidate.</li>
            <li>Use <code className="text-ink">v</code> in place of <code className="text-ink">ü</code> (for example, <code className="text-ink">nv</code> for 女 or <code className="text-ink">lv</code> for 绿).</li>
            <li>Click <strong className="text-ink">Listen</strong> to hear Mandarin pronunciation, or <strong className="text-ink">Copy text</strong> to paste anywhere.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink">More Chinese typing &amp; learning tools</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/typing-test" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Chinese Typing Speed Test
            </Link>
            <Link href="/pinyin" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Interactive Pinyin Chart
            </Link>
            <Link href="/write" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Chinese Stroke Order Practice
            </Link>
            <Link href="/guides/type-chinese-windows-11" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Windows 11 Pinyin Setup Guide
            </Link>
            <Link href="/guides/type-chinese-mac" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Mac Pinyin Setup Guide
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

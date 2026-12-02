import type { Metadata } from 'next'
import Link from 'next/link'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import ChineseTypingTest, { type TestWord } from '@/components/ChineseTypingTest'
import { ogImages, twitterImages } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Chinese Typing Speed Test (Pinyin WPM & Accuracy) | TypingChinese',
  description:
    'Test your Chinese pinyin typing speed online in 30s, 60s, or 120s. Measure WPM, Chinese characters per minute (CPM), and keystroke accuracy across HSK 1–3 vocabulary.',
  alternates: { canonical: '/typing-test' },
  openGraph: {
    title: 'Chinese Typing Speed Test (Pinyin WPM & Accuracy)',
    description:
      'Measure how fast you can type Mandarin pinyin in 30s, 60s, or 120s with live per-letter feedback.',
    url: '/typing-test',
    type: 'website',
    images: ogImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chinese Typing Speed Test (Pinyin WPM & Accuracy)',
    description: 'Measure your Chinese pinyin typing speed and accuracy online for free.',
    images: twitterImages,
  },
}

interface RawDictWord {
  word: string
  pinyin?: string[]
  flat?: string
  trans?: string
}

function loadTestWords(): TestWord[] {
  const levels = [1, 2, 3]
  const result: TestWord[] = []
  for (const lvl of levels) {
    try {
      const raw = JSON.parse(
        readFileSync(join(process.cwd(), 'public', 'dicts', `hsk${lvl}.json`), 'utf-8'),
      ) as { words?: RawDictWord[] }
      for (const item of raw.words ?? []) {
        if (!item.word || !item.flat) continue
        result.push({
          w: item.word,
          p: (item.pinyin ?? []).join(' '),
          f: item.flat.toLowerCase(),
          t: item.trans ?? '',
          lvl,
        })
      }
    } catch {
      // ignore missing dict
    }
  }
  return result
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'TypingChinese Speed Test',
      url: 'https://www.typingchinese.club/typing-test',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description:
        'Free online Chinese pinyin typing speed test measuring WPM, characters per minute, and accuracy.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.typingchinese.club/' },
        { '@type': 'ListItem', position: 2, name: 'Chinese Typing Test', item: 'https://www.typingchinese.club/typing-test' },
      ],
    },
  ],
}

export default function TypingTestPage() {
  const words = loadTestWords()

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="text-xs text-dim">
        <Link href="/" className="hover:underline">Home</Link>
        <span className="mx-1">/</span>
        <span>Chinese Typing Test</span>
      </nav>

      <h1 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
        Chinese Typing Speed Test (Pinyin WPM &amp; CPM)
      </h1>
      <p className="mt-3 text-sm leading-6 text-dim sm:text-base">
        Measure how fast and accurately you can type Mandarin Chinese pinyin. Choose 30s, 60s, or
        120s, pick an HSK vocabulary level, and start typing to begin the timer.
      </p>

      <div className="mt-6">
        <ChineseTypingTest words={words} />
      </div>

      <section className="mt-10 space-y-6 text-sm leading-6 text-dim sm:text-base">
        <div>
          <h2 className="text-lg font-semibold text-ink">How Chinese typing speed is measured</h2>
          <p className="mt-2">
            Chinese typing speed is typically measured in <strong className="text-ink">CPM (Chinese characters per minute)</strong> and <strong className="text-ink">WPM (words per minute)</strong>. Beginners usually type 15–25 CPM, intermediate learners reach 35–55 CPM, and fluent Mandarin typists exceed 70+ CPM.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink">Continue learning Chinese</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/keyboard" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Online Chinese Pinyin Keyboard
            </Link>
            <Link href="/practice" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              FSRS Pinyin Typing Practice
            </Link>
            <Link href="/hsk/1" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              HSK 1 Vocabulary List
            </Link>
            <Link href="/pinyin" className="rounded-lg border border-line px-3 py-1.5 text-sm text-ink hover:bg-hover">
              Mandarin Pinyin Chart
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

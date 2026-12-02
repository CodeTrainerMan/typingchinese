import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ogImages, twitterImages } from '@/lib/seo'

/**
 * HSK 等级词表落地页（服务端渲染的静态页）
 *
 * 应用内 /dicts/[id] 是纯客户端渲染，爬虫拿不到内容；这个页面在构建时就渲染出
 * 词表与释义，用来承接 "HSK 3 word list" "pinyin typing practice" 这类搜索流量。
 */

const LEVELS = [1, 2, 3, 4, 5, 6]
const PREVIEW = 60 // 页面里直接展示的词数，其余提示到应用内练习

interface DictWord {
  word: string
  pinyin: string[]
  trans: string
}
interface DictFile {
  id: string
  name: string
  length: number
  words: DictWord[]
}

function loadDict(level: string): DictFile | null {
  try {
    const file = join(process.cwd(), 'public', 'dicts', `hsk${level}.json`)
    return JSON.parse(readFileSync(file, 'utf-8')) as DictFile
  } catch {
    return null
  }
}

export function generateStaticParams() {
  return LEVELS.map((level) => ({ level: String(level) }))
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const { level } = await params
  const dict = loadDict(level)
  if (!dict) return {}

  const title = `HSK ${level} Word List — Type & Practise ${dict.length} Words`
  const description = level === '1'
    ? `Read all ${dict.length} words in our HSK 2.0 Level 1 practice list with pinyin and English meanings. Practise typing online for free or download the Anki deck.`
    : `Preview HSK ${level} words with pinyin and English meanings, then practise all ${dict.length} words in the app. Free, open source, no account.`
  return {
    title,
    description,
    alternates: { canonical: `/hsk/${level}` },
    openGraph: { title, description, url: `/hsk/${level}`, type: 'article', images: ogImages },
    twitter: { card: 'summary_large_image', title, description, images: twitterImages },
  }
}

export default async function HskLevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params
  const dict = loadDict(level)
  if (!dict) notFound()

  const isHskOne = level === '1'
  const visibleWords = isHskOne ? dict.words : dict.words.slice(0, PREVIEW)
  const rest = dict.words.length - visibleWords.length
  const listedWords = isHskOne ? visibleWords : visibleWords.slice(0, 30)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LearningResource',
        name: `HSK ${level} Vocabulary Word List`,
        description: `HSK ${level} vocabulary with pinyin and English meanings. All ${dict.length} words are available for typing practice.`,
        educationalLevel: `HSK ${level}`,
        learningResourceType: 'Word List',
        inLanguage: ['zh', 'en'],
        url: `https://www.typingchinese.club/hsk/${level}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.typingchinese.club/' },
          { '@type': 'ListItem', position: 2, name: 'HSK Lists', item: 'https://www.typingchinese.club/dicts' },
          { '@type': 'ListItem', position: 3, name: `HSK ${level}` },
        ],
      },
      {
        '@type': 'ItemList',
        name: `HSK ${level} Core Words`,
        numberOfItems: listedWords.length,
        itemListElement: listedWords.map((w, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: w.word,
          description: `${(w.pinyin ?? []).join(' ')} - ${w.trans}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How many words are in HSK ${level}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `The TypingChinese HSK ${level} practice list contains ${dict.length} words.`,
            },
          },
          {
            '@type': 'Question',
            name: `How can I practice typing HSK ${level} pinyin?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `You can practice directly on TypingChinese for free: view the hanzi character, type the pinyin with tones or initials, listen to native audio pronunciation, and review missed words with spaced repetition.`,
            },
          },
        ],
      },
    ],
  }

  const curLevel = Number(level)
  const nextLevel = curLevel < 6 ? curLevel + 1 : null
  const prevLevel = curLevel > 1 ? curLevel - 1 : null

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-semibold sm:text-3xl">
        HSK {level} vocabulary — {dict.length} words you can type
      </h1>

      <p className="mt-4 text-sm leading-6 text-dim sm:text-base">
        {isHskOne
          ? `Read all ${dict.length} words in the TypingChinese HSK 2.0 Level 1 practice list, with pinyin and English meanings.`
          : `Preview HSK ${level} words with pinyin and English meanings. All ${dict.length} words are available in the app.`}
        {' '}Practise on an English keyboard and review words you miss.
      </p>

      {isHskOne && (
        <p className="mt-2 text-sm leading-6 text-dim">
          The list follows the 150-word scope published in the{' '}
          <a className="underline" href="https://download.chinesetest.cn/newhsk-site/Syllabus/H1_DG.pdf">
            HSK 2.0 Level 1 syllabus
          </a>
          . Pinyin and English meanings come from the{' '}
          <a className="underline" href="/dicts/hsk1.json">TypingChinese practice dictionary</a>.
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href={`/dicts/hsk${level}`}
          className="inline-flex h-11 items-center rounded-lg bg-fg px-5 text-sm font-medium text-bg hover:opacity-90"
        >
          Practise HSK {level} now
        </Link>
        <a
          href="/decks/TypingChinese-HSK.apkg"
          download="TypingChinese-HSK.apkg"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-card px-4 text-sm font-medium text-ink hover:bg-surface2 transition-colors"
          title="Download 5,004 HSK 1-6 Anki Flashcards for free"
        >
          <svg className="h-4 w-4 text-dim" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download Free Anki Deck (HSK 1–6)
        </a>
        <span className="text-xs text-dim">Free · 5,004 cards · runs offline</span>
      </div>

      <h2 className="mt-10 text-lg font-semibold">
        HSK {level} word list ({rest > 0 ? `first ${visibleWords.length} of ${dict.length}` : `${dict.length} words`})
      </h2>

      <div className="mt-3 overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface2 text-xs uppercase text-dim">
            <tr>
              <th className="px-3 py-2 font-medium">Word</th>
              <th className="px-3 py-2 font-medium">Pinyin</th>
              <th className="px-3 py-2 font-medium">Meaning</th>
            </tr>
          </thead>
          <tbody>
            {visibleWords.map((w) => (
              <tr key={w.word} className="border-t border-line">
                <td className="whitespace-nowrap px-3 py-2 text-base">{w.word}</td>
                <td className="whitespace-nowrap px-3 py-2 text-dim">{(w.pinyin ?? []).join(' ')}</td>
                <td className="px-3 py-2 text-dim">{w.trans}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {rest > 0 && (
        <p className="mt-3 text-sm text-dim">
          {rest} more words — open the full list in the app and start typing.
        </p>
      )}

      {/* 底部转化与层级内链卡片 */}
      <div className="mt-8 rounded-2xl border border-line bg-card p-6 shadow-sm">
        <h3 className="text-base font-semibold text-ink">
          Ready to master all {dict.length} HSK {level} words?
        </h3>
        <p className="mt-1 text-sm text-dim">
          Turn passive reading into active recall: type pinyin, hear native tones, and let spaced repetition fix your mistakes.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href={`/dicts/hsk${level}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-5 text-sm font-medium text-bg hover:opacity-90"
          >
            Start Interactive Practice ↗
          </Link>
          {nextLevel && (
            <Link
              href={`/hsk/${nextLevel}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-solid px-4 text-sm font-medium text-ink hover:bg-hover"
            >
              Next: HSK {nextLevel} Word List →
            </Link>
          )}
          {prevLevel && (
            <Link
              href={`/hsk/${prevLevel}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-solid px-4 text-sm font-medium text-dim hover:bg-hover"
            >
              ← Previous: HSK {prevLevel}
            </Link>
          )}
        </div>
      </div>

      <h2 className="mt-10 text-lg font-semibold">How the practice works</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-dim">
        <li>See the hanzi, type the pinyin — full pinyin, initials, or tone-marked.</li>
        <li>Every word is pronounced and graded letter by letter.</li>
        <li>Missed words go into a mistake book and return on a spaced-repetition schedule (FSRS).</li>
        <li>Progress stays in your browser: no account, no backend, no ads.</li>
      </ul>

      <h2 className="mt-10 text-lg font-semibold">Other HSK levels</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {LEVELS.map((l) => (
          <Link
            key={l}
            href={`/hsk/${l}`}
            className={`inline-flex h-9 items-center rounded-lg border px-3 text-xs ${
              l === Number(level) ? 'border-fg text-fg' : 'border-line text-dim hover:bg-surface2'
            }`}
          >
            HSK {l}
          </Link>
        ))}
      </div>

      <p className="mt-10 text-xs text-dim">
        TypingChinese is open source —{' '}
        <a
          className="underline"
          href="https://github.com/CodeTrainerMan/typingchinese"
          rel="noopener"
          target="_blank"
        >
          view the code on GitHub
        </a>
        .
      </p>
    </main>
  )
}

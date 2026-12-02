import type { Metadata } from 'next'
import Link from 'next/link'
import { ogImages, twitterImages } from '@/lib/seo'
import { PILOT_CHARS } from '@/lib/write/pilot-chars'

export const metadata: Metadata = {
  title: 'Write Chinese & Mandarin Characters — Stroke Order Practice | TypingChinese',
  description:
    'Learn how to write Chinese and Mandarin characters online with animated stroke order, interactive handwriting tracing, and stroke count guides. 100% free.',
  alternates: { canonical: '/write' },
  openGraph: {
    title: 'Write Chinese & Mandarin Characters — Stroke Order Practice',
    description:
      'Learn how to write Chinese and Mandarin characters with animated stroke order and interactive handwriting practice.',
    url: '/write',
    type: 'website',
    images: ogImages,
  },
  twitter: { card: 'summary_large_image', images: twitterImages },
}

export default function WriteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <section className="mx-auto w-full max-w-4xl px-4 pb-12 pt-4">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <h2 className="text-base font-semibold text-ink">
            Write Chinese &amp; Mandarin Characters — Stroke Order Index (HSK 1)
          </h2>
          <p className="mt-1 text-xs text-dim">
            Select any Chinese character below to view animated stroke order, stroke count, and interactive handwriting practice.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {PILOT_CHARS.map((ch) => (
              <Link
                key={ch}
                href={`/write/${encodeURIComponent(ch)}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface2 text-sm text-ink transition hover:border-brand hover:bg-hover"
              >
                {ch}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

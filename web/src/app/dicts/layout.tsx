import type { Metadata } from 'next'
import { ogImages, twitterImages } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Study & Research Chinese Vocabulary — HSK 1–6 Mandarin Dictionary | TypingChinese',
  description:
    'Look up, study, and research Chinese and Mandarin vocabulary: complete HSK 1–6 word lists with pinyin, tones, meanings, example sentences, and typing practice.',
  alternates: { canonical: '/dicts' },
  openGraph: {
    title: 'Study & Research Chinese Vocabulary — HSK 1–6 Mandarin Dictionary',
    description:
      'Explore HSK 1–6 Chinese and Mandarin word lists, daily conversations, idioms, and custom vocabulary lookup.',
    url: '/dicts',
    type: 'website',
    images: ogImages,
  },
  twitter: { card: 'summary_large_image', images: twitterImages },
}

export default function DictsLayout({ children }: { children: React.ReactNode }) {
  return children
}

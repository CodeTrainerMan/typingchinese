import type { Metadata } from 'next'
import CyberLanding from '@/components/CyberLanding'
import { htmlLangOf } from '@/i18n/server'
import { REGION_PAGES } from '@/lib/geo-pages'
import { ogImages, twitterImages } from '@/lib/seo'

/** 首页元数据：精准匹配 "typing chinese", "learn chinese", "pinyin typing practice" 核心词 */
export const metadata: Metadata = {
  title: 'TypingChinese — Typing Chinese & Learn Chinese by Pinyin Practice | Free',
  description:
    'Learn Chinese by typing pinyin online. Free Chinese typing practice with HSK 1–6 vocabulary lists, tone training, FSRS spaced-repetition flashcards, online pinyin keyboard, and stroke order animations.',
  alternates: {
    canonical: '/',
    languages: Object.fromEntries([
      ...REGION_PAGES.map((p) => [htmlLangOf(p.locale), `/${p.code.toLowerCase()}`]),
      ['x-default', '/'],
    ]),
  },
  openGraph: {
    title: 'TypingChinese — Typing Chinese & Learn Chinese by Pinyin Practice',
    description:
      'Learn Chinese by typing pinyin online. Free Chinese typing practice with HSK 1–6 vocabulary, tone training, and FSRS spaced-repetition review.',
    url: 'https://www.typingchinese.club',
    type: 'website',
    images: ogImages,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TypingChinese — Typing Chinese & Learn Chinese by Pinyin Practice',
    description:
      'Learn Chinese by typing pinyin online. Free & open source Chinese typing practice.',
    images: twitterImages,
  },
}

/**
 * 引导页（首次访问入口）：只做产品介绍、功能说明与社区/作者链接。
 * 练习工作台已迁到 /dashboard，这里不再渲染任何仪表盘卡片。
 */
export default function HomePage() {
  return <CyberLanding />
}

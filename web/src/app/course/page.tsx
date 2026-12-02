import type { Metadata } from 'next'
import CourseIndex from '@/components/CourseIndex'
import { ogImages, twitterImages } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Learn Chinese & Mandarin Course — Spoken Lessons & Typing | TypingChinese',
  description:
    'Free online Chinese and Mandarin course: learn everyday spoken words with pinyin, native audio, example sentences, and interactive typing practice.',
  alternates: { canonical: '/course' },
  openGraph: {
    title: 'Learn Chinese & Mandarin Course — Spoken Lessons & Typing',
    description: 'Learn Mandarin Chinese with practical everyday words, pinyin, real sentences, and typing practice.',
    url: '/course',
    type: 'website',
    images: ogImages,
  },
  twitter: { card: 'summary_large_image', images: twitterImages },
}

/** 课程中心：服务端出 metadata，界面文案由客户端组件按语言渲染 */
export default function CoursePage() {
  return <CourseIndex />
}

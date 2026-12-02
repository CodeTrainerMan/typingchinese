import type { Metadata } from 'next'
import { PINYIN_AUDIO_DIR, pinyinAudioFile } from '@/lib/pinyinAudio'
import { ogImages, twitterImages } from '@/lib/seo'

const title = 'Free Mandarin Pinyin Quiz with Audio | TypingChinese'
const description =
  'Take a free 10-question Mandarin pinyin quiz. Listen and choose the pinyin you hear, match written pinyin to Chinese characters, and get feedback after each answer.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pinyin/quiz' },
  openGraph: { title, description, url: '/pinyin/quiz', type: 'website', images: ogImages },
  twitter: { card: 'summary_large_image', title, description, images: twitterImages },
}

export default function PinyinQuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <section lang="en" className="mx-auto w-full max-w-3xl px-4 pb-10">
        <h2 className="text-lg font-semibold text-ink">Sample pinyin quiz questions</h2>
        <ol className="mt-3 list-decimal space-y-4 pl-5 text-sm leading-6 text-dim">
          <li>
            <h3 className="font-medium text-ink">Listen and choose the pinyin you hear</h3>
            <p>Which pronunciation do you hear? mā, má, mǎ, or mà?</p>
            <audio
              aria-label="Audio for the first sample question"
              className="my-2 w-full max-w-xs"
              controls
              preload="none"
              src={`${PINYIN_AUDIO_DIR}/${pinyinAudioFile('mǎ', 'mǎ')}`}
            />
            <details>
              <summary className="cursor-pointer">Show answer</summary>
              <p>The answer is mǎ, the third tone. The mark over the a is the third-tone mark.</p>
            </details>
          </li>
          <li>
            <h3 className="font-medium text-ink">Read the pinyin and choose the character</h3>
            <p>Which character is pronounced nǚ? <span lang="zh-Hans">你、女、马、雨</span></p>
            <details>
              <summary className="cursor-pointer">Show answer</summary>
              <p><span lang="zh-Hans">女</span> is nǚ. The two dots distinguish ü from u, and the mark above them shows the third tone.</p>
            </details>
          </li>
        </ol>
      </section>
    </>
  )
}

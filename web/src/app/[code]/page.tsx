import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CyberLanding from '@/components/CyberLanding'
import { I18nOverride } from '@/i18n'
import { htmlLangOf } from '@/i18n/server'
import { REGION_PAGES, getRegionPage } from '@/lib/geo-pages'
import { ogImages, twitterImages } from '@/lib/seo'

/** 仅允许已配置的 18 个小写国家/地区短路径，其他未知路径正常 404 */
export const dynamicParams = false

export function generateStaticParams() {
  return REGION_PAGES.map((p) => ({ code: p.code.toLowerCase() }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>
}): Promise<Metadata> {
  const { code } = await params
  const page = getRegionPage(code)
  if (!page) return { title: 'Not found' }

  const slug = page.code.toLowerCase()
  const title = page.seoTitle
  const description = page.seoDescription

  return {
    title,
    description,
    alternates: {
      canonical: `/${slug}`,
      languages: Object.fromEntries([
        ...REGION_PAGES.map((p) => [htmlLangOf(p.locale), `/${p.code.toLowerCase()}`]),
        ['x-default', '/'],
      ]),
    },
    openGraph: {
      title,
      description,
      url: `/${slug}`,
      type: 'website',
      locale: htmlLangOf(page.locale).replace('-', '_'),
      images: ogImages,
    },
    twitter: { card: 'summary_large_image', title, description, images: twitterImages },
  }
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const page = getRegionPage(code)
  if (!page) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <div
      lang={htmlLangOf(page.locale)}
      dir={page.locale === 'ar' ? 'rtl' : undefined}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <I18nOverride locale={page.locale}>
        <CyberLanding />
      </I18nOverride>
    </div>
  )
}

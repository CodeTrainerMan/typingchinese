import { permanentRedirect, notFound } from 'next/navigation'
import { REGION_PAGES, getRegionPage } from '@/lib/geo-pages'

export function generateStaticParams() {
  return REGION_PAGES.map((p) => ({ code: p.code }))
}

/** 301 永久重定向到小写短路径（例如 /region/CN -> /cn，无损保留已有 Google 收录权重） */
export default async function LegacyRegionRedirect({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params
  const page = getRegionPage(code)
  if (!page) notFound()
  permanentRedirect(`/${page.code.toLowerCase()}`)
}

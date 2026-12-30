import type { Metadata } from 'next'
import { href, htmlLang, locales, type Locale, type PageKey } from '@/i18n/routes'
import { asMedia, getGlobal } from './data'

export const siteUrl = () => (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const abs = (path: string) => new URL(path, siteUrl() + '/').toString()

export function languageAlternates(page: PageKey, slug?: string, available: readonly Locale[] = locales) {
  const out: Record<string, string> = {}
  for (const l of available) out[htmlLang[l]] = abs(href(l, page, slug))
  out['x-default'] = abs(href(available.includes('vi') ? 'vi' : available[0], page, slug))
  return out
}

type Input = {
  locale: Locale; page: PageKey; slug?: string; available?: readonly Locale[]
  title?: string | null; description?: string | null; image?: unknown
  type?: 'website' | 'article'; publishedAt?: string | null; query?: string; noindex?: boolean
}

export async function buildMeta(i: Input): Promise<Metadata> {
  const pageSeo = (await getGlobal('page-seo', i.locale))[i.page]
  const title = i.title || pageSeo?.title || 'iMDS Việt Nam'
  // Trang chi tiết thiếu mô tả thì để trống, không mượn mô tả của trang danh sách.
  const description = i.description || (i.slug ? undefined : pageSeo?.description) || undefined
  const m = asMedia(i.image) ?? asMedia(pageSeo?.image)
  const image = abs(m?.sizes?.og?.url || m?.url || '/og.jpg')
  const url = abs(href(i.locale, i.page, i.slug)) + (i.query ?? '')
  return {
    title, description,
    alternates: { canonical: url, languages: i.query ? undefined : languageAlternates(i.page, i.slug, i.available) },
    robots: i.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title, description, url, siteName: 'iMDS Việt Nam', images: [{ url: image }],
      locale: { vi: 'vi_VN', en: 'en_US', zh: 'zh_CN' }[i.locale],
      type: i.type ?? 'website',
      ...(i.type === 'article' && i.publishedAt ? { publishedTime: i.publishedAt } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export const orgId = () => abs('/#organization')

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((b, n) => ({ '@type': 'ListItem', position: n + 1, name: b.name, item: abs(b.path) })),
  }
}

import type { MetadataRoute } from 'next'
import { href, locales, pageKeys, type Locale, type PageKey } from '@/i18n/routes'
import { db } from '@/lib/data'
import { abs, languageAlternates } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const p = await db()
  const out: MetadataRoute.Sitemap = []
  const add = (page: PageKey, slug?: string, available: readonly Locale[] = locales, lastModified?: string) => {
    for (const l of available)
      out.push({ url: abs(href(l, page, slug)), lastModified, alternates: { languages: languageAlternates(page, slug, available) } })
  }
  pageKeys.forEach((k) => add(k))
  for (const [collection, page] of [['services', 'services'], ['posts', 'news'], ['courses', 'training']] as const) {
    const { docs } = await p.find({ collection, locale: 'all', pagination: false, depth: 0, overrideAccess: false, select: { title: true, slug: true, updatedAt: true } })
    for (const d of docs) {
      const titles = (d.title ?? {}) as unknown as Partial<Record<Locale, string>>
      const available = locales.filter((l) => titles[l])
      if (d.slug && available.length) add(page, d.slug, available, d.updatedAt)
    }
  }
  return out
}

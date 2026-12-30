import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'
import { href, locales, type Locale, type PageKey } from '@/i18n/routes'
import type { Config, Media } from '@/payload-types'

export const db = () => getPayload({ config })
type Slugged = 'services' | 'posts' | 'courses'

// overrideAccess: false để bản nháp không bao giờ lộ ra website.
const pub = { overrideAccess: false } as const
/** Chỉ lấy bản đã dịch sang ngôn ngữ đang xem. */
const translated: Where = { title: { exists: true } }

export const getGlobal = cache(
  async <S extends keyof Config['globals']>(slug: S, locale: Locale): Promise<Config['globals'][S]> =>
    (await (await db()).findGlobal({ slug, locale, depth: 1, ...pub })) as Config['globals'][S],
)

export const list = cache(
  async <C extends Slugged>(collection: C, locale: Locale, limit = 100): Promise<Config['collections'][C][]> => {
    const sort = collection === 'posts' ? '-publishedAt' : 'order'
    const { docs } = await (await db()).find({ collection, locale, sort, limit, depth: 1, where: translated, ...pub })
    return docs as Config['collections'][C][]
  },
)

/** Lấy một mục theo slug, kèm danh sách ngôn ngữ đã dịch. */
export const bySlug = cache(async <C extends Slugged>(collection: C, slug: string, locale: Locale) => {
  const p = await db()
  const where: Where = { slug: { equals: slug } }
  const all = (await p.find({ collection, where, locale: 'all', limit: 1, depth: 0, ...pub })).docs[0]
  if (!all) return null
  const titles = (all.title ?? {}) as unknown as Partial<Record<Locale, string>>
  const available = locales.filter((l) => titles[l])
  if (!available.includes(locale)) return { doc: null, available }
  const doc = (await p.find({ collection, where, locale, limit: 1, depth: 2, ...pub })).docs[0]
  return { doc: doc as Config['collections'][C], available }
})

export const PER_PAGE = 9
export async function searchPosts(locale: Locale, opts: { q?: string; category?: string; page: number }) {
  const and: Where[] = [translated]
  if (opts.q) and.push({ or: [{ title: { like: opts.q } }, { summary: { like: opts.q } }] })
  if (opts.category) and.push({ 'category.slug': { equals: opts.category } })
  return (await db()).find({
    collection: 'posts', locale, sort: '-publishedAt', limit: PER_PAGE, page: opts.page, depth: 1, where: { and }, ...pub,
  })
}

export const getCategories = cache(async (locale: Locale) =>
  (await (await db()).find({ collection: 'categories', locale, limit: 50, ...pub })).docs)

export const getDocuments = cache(async (locale: Locale) =>
  (await (await db()).find({ collection: 'documents', locale, limit: 300, sort: '-createdAt', ...pub })).docs)

export async function findRedirect(from: string) {
  const { docs } = await (await db()).find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1 })
  return docs[0]?.to
}

export const asMedia = (m: unknown): Media | null => (m && typeof m === 'object' && 'url' in m ? (m as Media) : null)

export type NavItem = { label: string; href: string; children: { label: string; href: string }[] }
type Link = { label: string; page: PageKey | 'custom'; url?: string | null }

export const getNav = cache(async (locale: Locale): Promise<NavItem[]> => {
  const { dicts } = await import('@/i18n/dict')
  const t = dicts[locale]
  const [nav, services] = await Promise.all([getGlobal('navigation', locale), list('services', locale)])
  const to = (l: Link) => ({ label: l.label, href: l.page === 'custom' ? l.url || '/' : href(locale, l.page) })
  const items: (Link & { children?: Link[] | null })[] = nav.items?.length
    ? nav.items
    : (['home', 'about', 'services', 'news', 'training', 'platform', 'contact'] as const).map((page) => ({
        page, label: t[page],
        children: page === 'training' ? [{ page: 'training', label: t.allCourses }, { page: 'documents', label: t.documents }] : [],
      }))
  return items.map((i) => ({
    ...to(i),
    children: i.children?.length
      ? i.children.map(to)
      : i.page === 'services'
        ? services.map((s) => ({ label: s.title, href: href(locale, 'services', s.slug!) }))
        : [],
  }))
})

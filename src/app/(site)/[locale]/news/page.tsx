import Link from 'next/link'
import { PageHead, PostCard } from '@/components/ui'
import { href } from '@/i18n/routes'
import { getCategories, searchPosts } from '@/lib/data'
import { getLocale, one, type Params, type Search } from '@/lib/page'
import { buildMeta } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const read = async (searchParams: Search['searchParams']) => {
  const s = await searchParams
  return { q: one(s.q).trim().slice(0, 80), category: one(s.category).slice(0, 100), page: Math.min(Math.max(1, Math.floor(Number(one(s.page))) || 1), 10000) }
}
const query = (o: { q?: string; category?: string; page?: number }) => {
  const p = new URLSearchParams()
  if (o.q) p.set('q', o.q)
  if (o.category) p.set('category', o.category)
  if (o.page && o.page > 1) p.set('page', String(o.page))
  return p.size ? `?${p}` : ''
}

export async function generateMetadata({ params, searchParams }: Params & Search) {
  const { locale } = await getLocale(params)
  const f = await read(searchParams)
  return buildMeta({ locale, page: 'news', query: query(f), noindex: Boolean(f.q || f.category) })
}

export default async function Page({ params, searchParams }: Params & Search) {
  const { locale, t } = await getLocale(params)
  const f = await read(searchParams)
  const [res, cats] = await Promise.all([searchPosts(locale, f), getCategories(locale)])
  const base = href(locale, 'news')
  return (
    <>
      <PageHead locale={locale} title={t.news} lead={t.newsLead} trail={[{ name: t.news, path: base }]} />
      <div className="wrap py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <ul className="flex flex-wrap gap-2">
            <li><Link href={base + query({ q: f.q })} aria-current={!f.category ? 'true' : undefined} className="chip">{t.all}</Link></li>
            {cats.map((c) => <li key={c.id}><Link href={base + query({ q: f.q, category: c.slug! })} aria-current={f.category === c.slug ? 'true' : undefined} className="chip">{c.title}</Link></li>)}
          </ul>
          <form action={base} role="search" className="flex w-full gap-2 md:w-auto">
            {f.category && <input type="hidden" name="category" value={f.category} />}
            <input type="search" name="q" defaultValue={f.q} aria-label={t.searchPlaceholder} placeholder={t.searchPlaceholder} className="field min-w-0 md:w-64" />
            <button className="btn-outline min-h-11 shrink-0 px-5 py-2">{t.search}</button>
          </form>
        </div>
        {res.docs.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">{res.docs.map((p) => <PostCard key={p.id} post={p} locale={locale} as="h2" />)}</div>
        ) : (
          <p className="mt-12 text-lg">{t.noResults} {(f.q || f.category) && <Link href={base} className="link">{t.clearFilter}</Link>}</p>
        )}
        {res.totalPages > 1 && (
          <nav aria-label={t.page} className="mt-14 flex items-center gap-4">
            {res.hasPrevPage && <Link rel="prev" href={base + query({ ...f, page: f.page - 1 })} className="btn-outline">{t.prev}</Link>}
            <span>{f.page} / {res.totalPages}</span>
            {res.hasNextPage && <Link rel="next" href={base + query({ ...f, page: f.page + 1 })} className="btn-outline">{t.next}</Link>}
          </nav>
        )}
      </div>
    </>
  )
}

import Link from 'next/link'
import { PageHead } from '@/components/ui'
import { href } from '@/i18n/routes'
import { getDocuments } from '@/lib/data'
import { getLocale, one, type Params, type Search } from '@/lib/page'
import { buildMeta } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params, searchParams }: Params & Search) {
  const { locale } = await getLocale(params)
  return buildMeta({ locale, page: 'documents', noindex: Boolean(one((await searchParams).category)) })
}

const size = (n?: number | null) => (n ? (n >= 1e6 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`) : '')

export default async function Page({ params, searchParams }: Params & Search) {
  const { locale, t } = await getLocale(params)
  const current = one((await searchParams).category)
  const all = await getDocuments(locale)
  const cats = (Object.keys(t.docCat) as (keyof typeof t.docCat)[]).filter((c) => all.some((d) => d.category === c))
  const docs = current ? all.filter((d) => d.category === current) : all
  const base = href(locale, 'documents')
  return (
    <>
      <PageHead locale={locale} title={t.documents} lead={t.docsLead} trail={[{ name: t.training, path: href(locale, 'training') }, { name: t.documents, path: base }]} />
      <div className="wrap py-8 sm:py-10">
        <ul className="flex flex-wrap gap-2">
          <li><Link href={base} aria-current={!current ? 'true' : undefined} className="chip">{t.all}</Link></li>
          {cats.map((c) => <li key={c}><Link href={`${base}?category=${c}`} aria-current={current === c ? 'true' : undefined} className="chip">{t.docCat[c]}</Link></li>)}
        </ul>
        {!docs.length && <p className="mt-10 text-lg">{t.noResults}</p>}
        <ul className="mt-8 space-y-4">
          {docs.map((d) => (
            <li key={d.id} className="card grid items-center gap-x-6 gap-y-4 p-5 sm:grid-cols-[auto_1fr_auto]">
              <span aria-hidden="true" className="flex h-13 w-11 items-center justify-center rounded-md bg-navy text-xs font-bold text-white">{d.filename?.split('.').pop()?.toUpperCase()}</span>
              <div className="min-w-0">
                <h2 className="text-lg">{d.title}</h2>
                {d.description && <p className="mt-1.5">{d.description}</p>}
                <p className="mt-1.5 text-sm">{[t.docCat[d.category], d.filename?.split('.').pop()?.toUpperCase(), size(d.filesize)].filter(Boolean).join(', ')}</p>
              </div>
              <a href={d.url!} target="_blank" aria-label={`${t.download}: ${d.title}`} className="btn-outline">{t.download}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

import Link from 'next/link'
import { JsonLd, PageHead, Picture, Rich } from '@/components/ui'
import { href } from '@/i18n/routes'
import { list } from '@/lib/data'
import { getLocale, requireDoc, type SlugParams } from '@/lib/page'
import { abs, buildMeta, orgId } from '@/lib/seo'
import { bind } from '@/lib/typography'

export const generateStaticParams = () => []

export async function generateMetadata({ params }: SlugParams) {
  const { locale } = await getLocale(params)
  const { slug } = await params
  const { doc, available } = await requireDoc('services', 'services', locale, slug)
  return buildMeta({ locale, page: 'services', slug, available, title: doc.meta?.title || `${doc.title} | iMDS`, description: doc.meta?.description || doc.summary, image: doc.meta?.image || doc.image })
}

export default async function Page({ params }: SlugParams) {
  const { locale, t } = await getLocale(params)
  const { slug } = await params
  const { doc } = await requireDoc('services', 'services', locale, slug)
  const others = (await list('services', locale)).filter((s) => s.id !== doc.id)
  // Gom các hạng mục liền nhau có cùng tên nhóm.
  type Item = NonNullable<typeof doc.highlights>[number]
  const groups: { name?: string | null; items: Item[] }[] = []
  for (const h of doc.highlights ?? []) {
    const last = groups.at(-1)
    if (last && (last.name || '') === (h.section || '')) last.items.push(h)
    else groups.push({ name: h.section, items: [h] })
  }
  return (
    <>
      <PageHead locale={locale} title={doc.title} lead={doc.summary} trail={[{ name: t.services, path: href(locale, 'services') }, { name: doc.title, path: href(locale, 'services', slug) }]} art={doc.icon ?? 'leaf'}>
        <Link href={href(locale, 'contact')} className="btn-light mt-6">{t.consult}</Link>
      </PageHead>
      <div className="section wrap grid gap-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          <Picture media={doc.image} sizes="(min-width: 1024px) 52rem, 100vw" className="mb-10 w-full rounded-lg" />
          {!!doc.highlights?.length && (
            <>
              <h2>{t.mainItems}</h2>
              {groups.map((g) => (
                <section key={g.items[0].id} className="mt-6">
                  {g.name && <h3 className="mb-3 mt-8 text-lg text-teal">{bind(g.name)}</h3>}
                  <dl>
                    {g.items.map((h) => (
                      <div key={h.id} className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[13rem_1fr] lg:grid-cols-[15rem_1fr]">
                        <dt className="font-display font-semibold leading-snug text-navy">{h.title}</dt><dd>{h.text}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </>
          )}
          {doc.content && <div className="mt-10"><Rich data={doc.content} /></div>}
        </div>
        <aside className="self-start rounded-xl bg-mint p-5 lg:sticky lg:top-28">
          <h2 className="text-lg">{t.otherServices}</h2>
          <ul className="mt-4 border-t border-line">
            {others.map((s) => <li key={s.id} className="border-b border-line"><Link href={href(locale, 'services', s.slug!)} className="block py-3.5 font-medium text-navy hover:text-teal">{s.title}</Link></li>)}
          </ul>
        </aside>
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: doc.title, description: doc.summary ?? undefined, url: abs(href(locale, 'services', slug)), provider: { '@id': orgId() }, areaServed: 'VN' }} />
    </>
  )
}

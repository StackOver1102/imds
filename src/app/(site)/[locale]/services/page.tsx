import Link from 'next/link'
import { Cover, PageHead } from '@/components/ui'
import { href } from '@/i18n/routes'
import { list } from '@/lib/data'
import { getLocale, type Params } from '@/lib/page'
import { buildMeta } from '@/lib/seo'
import { bind } from '@/lib/typography'

export const generateMetadata = async ({ params }: Params) =>
  buildMeta({ locale: (await getLocale(params)).locale, page: 'services' })

export default async function Page({ params }: Params) {
  const { locale, t } = await getLocale(params)
  const services = await list('services', locale)
  return (
    <>
      <PageHead locale={locale} title={t.services} lead={t.servicesLead} trail={[{ name: t.services, path: href(locale, 'services') }]} />
      <div className="section wrap space-y-5">
        {services.map((s) => (
          <section key={s.id} className="group card reveal grid overflow-hidden md:grid-cols-[1fr_2fr]">
            <Cover media={s.image} name={s.icon ?? undefined} sizes="(min-width: 768px) 32rem, 100vw" className="aspect-[16/9] h-full w-full md:aspect-auto" />
            <div className="p-5 sm:p-7">
              <h2 className="text-xl"><Link href={href(locale, 'services', s.slug!)} className="hover:text-teal">{bind(s.title)}</Link></h2>
              <p className="mt-3 max-w-[50ch]">{s.summary}</p>
              <ul className="mt-4 grid gap-x-8 border-t border-line pt-4 sm:grid-cols-2">
              {s.highlights?.map((h) => <li key={h.id} className="flex items-center gap-3 py-1.5 font-medium text-navy"><span className="size-2.5 shrink-0 rounded-full border-2 border-teal" />{h.title}</li>)}
              </ul>
              <Link href={href(locale, 'services', s.slug!)} aria-label={`${t.details}: ${s.title}`} className="link mt-4 inline-block">{t.details}</Link>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

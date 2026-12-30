import { Icon, PageHead, Picture, Rich } from '@/components/ui'
import { href } from '@/i18n/routes'
import { Circuit } from '@/components/Art'
import { getGlobal } from '@/lib/data'
import { getLocale, type Params } from '@/lib/page'
import { buildMeta } from '@/lib/seo'
import { bind } from '@/lib/typography'

export const generateMetadata = async ({ params }: Params) =>
  buildMeta({ locale: (await getLocale(params)).locale, page: 'about' })

export default async function Page({ params }: Params) {
  const { locale, t } = await getLocale(params)
  const [a, s] = await Promise.all([getGlobal('about', locale), getGlobal('settings', locale)])
  return (
    <>
      <PageHead locale={locale} title={a.title} lead={a.intro} trail={[{ name: t.about, path: href(locale, 'about') }]} />
      <section className="section wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Rich data={a.content} />
        <Picture media={a.image} quality={90} sizes="(min-width: 1024px) 36rem, 100vw" className="aspect-[16/10] w-full rounded-xl object-cover object-bottom" />
      </section>
      {s.fullName && (
        <section className="section bg-mint">
          <div className="wrap">
            <h2>{t.nameMeaning}</h2>
            <p lang="en" className="mt-4 font-display text-xl font-bold text-teal sm:text-2xl">{s.fullName}</p>
            {a.nameMeaning && <p className="mt-2 max-w-[62ch]">{a.nameMeaning}</p>}
            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {a.pillars?.map((p) => (
                <li key={p.id} className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <Icon name={p.icon} className="size-8 shrink-0 text-teal" />
                  <div><p className="font-display font-semibold leading-snug text-navy">{bind(p.title)}</p>{p.text && <p className="mt-1">{p.text}</p>}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <section className="section brand-field">
        <Circuit className="absolute inset-y-0 right-0 -z-10 h-full w-full opacity-50 md:w-2/3" />
        <div className="wrap">
          <h2 className="text-white">{t.vision}</h2>
          <p className="mt-4 max-w-[56ch] font-display text-lg leading-relaxed text-white sm:text-xl">{a.vision}</p>
          <ul aria-label={t.directions} className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-6">
            {a.directions?.map((d) => (
              <li key={d.id} className="rounded-xl border border-white/20 bg-navy-deep/45 p-5 text-cyan"><Icon name={d.icon} className="size-8" /><h3 className="mt-4 text-white">{bind(d.title)}</h3>{d.text && <p className="mt-2 text-[#c5d5e2]">{d.text}</p>}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section wrap">
        <h2>{t.values}</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {a.values?.map((v) => (
            <div key={v.id} className="card reveal p-6 sm:p-6">
              <Icon name={v.icon} className="size-8 text-teal" />
              <div className="mt-3"><dt className="font-display text-lg font-bold text-navy">{v.title}</dt>{v.subtitle && <dd className="mt-1 font-semibold text-navy">{v.subtitle}</dd>}<dd className="mt-2">{v.text}</dd></div>
            </div>
          ))}
        </dl>
      </section>
    </>
  )
}

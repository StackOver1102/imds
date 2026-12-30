import { ContactForm } from '@/components/ContactForm'
import { PageHead, Rich } from '@/components/ui'
import { href } from '@/i18n/routes'
import { getGlobal } from '@/lib/data'
import { getLocale, type Params } from '@/lib/page'
import { buildMeta } from '@/lib/seo'

export const generateMetadata = async ({ params }: Params) =>
  buildMeta({ locale: (await getLocale(params)).locale, page: 'platform' })

export default async function Page({ params }: Params) {
  const { locale, t } = await getLocale(params)
  const p = await getGlobal('platform', locale)
  return (
    <>
      <PageHead locale={locale} title={p.title} lead={p.intro} trail={[{ name: t.platform, path: href(locale, 'platform') }]} art="chart">
        {p.comingSoon && <p className="mt-6 inline-block rounded bg-white px-3 py-1.5 text-sm font-semibold text-navy">{t.comingSoon}</p>}
      </PageHead>
      <div className="section wrap">
        {p.content && <div className="mb-14"><Rich data={p.content} /></div>}
        <div className="mx-auto max-w-3xl rounded-xl bg-mint p-5 sm:p-7"><h2 className="mb-5">{t.platformForm}</h2><ContactForm locale={locale} type="platform" /></div>
      </div>
    </>
  )
}

import { ContactForm } from '@/components/ContactForm'
import { tel, zaloUrl } from '@/components/Footer'
import { PageHead } from '@/components/ui'
import { href } from '@/i18n/routes'
import { getGlobal } from '@/lib/data'
import { getLocale, type Params } from '@/lib/page'
import { buildMeta } from '@/lib/seo'

export const generateMetadata = async ({ params }: Params) =>
  buildMeta({ locale: (await getLocale(params)).locale, page: 'contact' })

export default async function Page({ params }: Params) {
  const { locale, t } = await getLocale(params)
  const s = await getGlobal('settings', locale)
  const map = s.mapQuery ? encodeURIComponent(s.mapQuery) : null
  const dt = 'text-sm'
  const dd = 'mt-0.5 mb-4 font-medium text-white'
  return (
    <>
      <PageHead locale={locale} title={t.contact} lead={t.contactLead} trail={[{ name: t.contact, path: href(locale, 'contact') }]} />
      <div className="section wrap grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <ContactForm locale={locale} />
        <dl className="brand-field self-start rounded-xl p-6">
          {s.phone && <><dt className={dt}>{t.phone}</dt><dd className={dd}><a href={tel(s.phone)} className="hover:underline">{s.phone}</a></dd></>}
          {s.zalo && <><dt className={dt}>Zalo</dt><dd className={dd}><a href={zaloUrl(s.zalo)} className="hover:underline">{s.zalo}</a></dd></>}
          {s.email && <><dt className={dt}>Email</dt><dd className={dd}><a href={`mailto:${s.email}`} className="break-all hover:underline">{s.email}</a></dd></>}
          {s.address && <><dt className={dt}>{t.address}</dt><dd className={dd}>{s.address}{map && <a href={`https://www.google.com/maps/search/?api=1&query=${map}`} target="_blank" rel="noopener" className="mt-2 block text-base underline underline-offset-4">{t.openMap}</a>}</dd></>}
        </dl>
      </div>
      {map && <iframe title={t.openMap} src={`https://www.google.com/maps?q=${map}&hl=${locale === 'zh' ? 'zh-CN' : locale}&output=embed`} loading="lazy" className="block h-72 w-full sm:h-96 border-0" />}
    </>
  )
}

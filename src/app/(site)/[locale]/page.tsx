import Link from 'next/link'
import { ContactForm } from '@/components/ContactForm'
import { Art, Circuit } from '@/components/Art'
import { Cover, Picture, PostCard } from '@/components/ui'
import { href } from '@/i18n/routes'
import { getDocuments, getGlobal, list } from '@/lib/data'
import { getLocale, type Params } from '@/lib/page'
import { buildMeta } from '@/lib/seo'
import { bind } from '@/lib/typography'

// Tên chuẩn và quy định được nêu trong profile, giữ nguyên ở cả 3 ngôn ngữ.
const standards = ['UNIDO', 'World Bank', 'GIZ', 'GRI', 'SASB', 'CBAM', 'EUDR']

export const generateMetadata = async ({ params }: Params) =>
  buildMeta({ locale: (await getLocale(params)).locale, page: 'home' })

export default async function Home({ params }: Params) {
  const { locale, t } = await getLocale(params)
  const [home, services, posts, courses, docs] = await Promise.all([
    getGlobal('home', locale), list('services', locale), list('posts', locale, 3), list('courses', locale, 4), getDocuments(locale),
  ])
  const [lead, ...rest] = posts
  return (
    <>
      <section className="relative overflow-hidden bg-[#f3f9fb]">
        <Picture media={home.heroImage} priority quality={90} sizes="(min-width: 768px) 60vw, 100vw"
          className="h-[min(52vw,42svh)] min-h-36 w-full object-cover object-[70%_45%] [mask-image:linear-gradient(to_top,transparent,#000_22%)] md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[60%] lg:w-[54%] md:[mask-image:linear-gradient(to_right,transparent,#000_38%)]" />
        <div className="hero-in wrap relative pb-14 pt-4 sm:pt-6 md:flex md:min-h-[min(27rem,calc(100svh-4.5rem))] md:flex-col md:justify-center md:py-10 lg:min-h-[min(36rem,calc(100svh-4.5rem))] lg:pb-32 lg:pt-10">
          <h1 className="max-w-[17ch]">{bind(home.heroTitle)}</h1>
          <p className="mt-5 max-w-[33rem] sm:text-[1.0625rem] text-navy/85 sm:mt-6 md:max-lg:max-w-[24rem] md:max-lg:text-base">{home.heroText}</p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
            <Link href={href(locale, 'contact')} className="btn-primary max-xs:w-full">{t.consult}</Link>
            <Link href={href(locale, 'services')} className="btn-outline bg-white/70 max-xs:w-full">{t.seeServices}</Link>
          </div>
        </div>
      </section>

      {!!home.audiences?.length && (
        <section className="relative z-10 lg:-mt-20">
          <div className="wrap max-lg:!max-w-none max-lg:!px-0">
            <div className="brand-field px-4 py-8 sm:px-8 lg:rounded-xl lg:p-7">
              <Circuit className="absolute inset-0 -z-10 size-full opacity-40" />
              <h2 className="text-xl">{home.audienceTitle}</h2>
              <ul className="mt-4 grid gap-3 md:grid-cols-3 lg:gap-4">
                {home.audiences.map((a) => {
                  const slug = a.service && typeof a.service === 'object' ? a.service.slug! : undefined
                  return (
                    <li key={a.id} className="group relative rounded-xl border border-white/20 bg-navy-deep/45 p-4 transition-colors hover:border-cyan hover:bg-navy-deep/75 lg:p-5">
                      <h3 className="text-white"><Link href={href(locale, 'services', slug)} className="after:absolute after:inset-0">{bind(a.title)}</Link></h3>
                      <p className="mt-2">{a.text}</p>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="wrap pt-10 lg:pt-14">
        <p className="text-sm">{t.standards}</p>
        <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 font-display font-bold text-navy/70 sm:gap-x-10">
          {standards.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </section>

      <section className="section wrap">
        <h2>{home.servicesTitle || t.services}</h2>
        {home.servicesText && <p className="mt-3 max-w-[60ch]">{home.servicesText}</p>}
        <div className="relative mt-8 xl:mt-10 xl:pt-10">
          {/* Đường nối kết thúc bằng mũi tên, như chữ S trong logo */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-5 xl:block">
            <span className="absolute left-0 right-3 top-2 h-1 bg-teal" />
            <span className="absolute -right-1 top-0 border-y-[0.625rem] border-l-[1rem] border-y-transparent border-l-teal" />
            <div className="grid h-full" style={{ gridTemplateColumns: `repeat(${services.length}, 1fr)`, columnGap: '1.5rem' }}>
              {services.map((s) => <span key={s.id} className="path-node" />)}
            </div>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 xl:auto-cols-fr xl:grid-flow-col xl:grid-cols-none xl:gap-6">
            {services.map((s) => (
              <li key={s.id} className="group card reveal relative overflow-hidden">
                <Cover media={s.image} name={s.icon ?? undefined} sizes="(min-width: 640px) 40rem, 100vw" className="aspect-[2/1] w-full xl:aspect-[16/9]" />
                <div className="p-5">
                  <h3><Link href={href(locale, 'services', s.slug!)} className="transition-colors after:absolute after:inset-0 group-hover:text-teal">{bind(s.title)}</Link></h3>
                  <p className="mt-2">{s.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {!!home.advantages?.length && (
        <section className="section bg-mint">
          <div className="wrap">
            <h2>{bind(home.advantageTitle)}</h2>
            <table className="mt-8 w-full border-collapse text-left max-md:block">
              <thead className="max-md:sr-only">
                <tr className="font-display text-navy">
                  <th scope="col" className="w-1/4 pb-4 pr-6 font-semibold">{t.criteria}</th>
                  <th scope="col" className="pb-4 pr-6 font-semibold">{t.traditional}</th>
                  <th scope="col" className="w-[44%] rounded-t-xl bg-navy px-6 py-4 font-bold text-white lg:px-8">iMDS</th>
                </tr>
              </thead>
              <tbody className="max-md:block max-md:space-y-4">
                {home.advantages.map((a) => (
                  <tr key={a.id} className="border-t border-[#b5d3d6] align-top max-md:block max-md:overflow-hidden max-md:rounded-xl max-md:border max-md:bg-white">
                    <th scope="row" className="py-4 pr-6 font-semibold text-navy max-md:block max-md:px-5 max-md:pb-0 max-md:pt-5 ">{a.criteria}</th>
                    <td className="py-4 pr-6 max-md:block max-md:px-5 max-md:py-4"><span className="block text-sm font-semibold md:hidden">{t.traditional}</span>{a.traditional}</td>
                    <td className="bg-navy px-6 py-4 font-medium text-white max-md:block max-md:px-5 max-md:py-4 lg:px-8"><span className="block text-sm font-semibold text-cyan md:hidden">iMDS</span>{a.imds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {lead && (
        <section className="section wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2>{t.latestNews}</h2>
            <Link href={href(locale, 'news')} className="link">{t.allNews}</Link>
          </div>
          <div className="mt-6 grid items-stretch gap-5 sm:mt-8 lg:grid-cols-2 lg:gap-6">
            <PostCard post={lead} locale={locale} lead />
            {rest.length > 0 && <div className="grid gap-5 lg:gap-6">{rest.map((p) => <PostCard key={p.id} post={p} locale={locale} wide />)}</div>}
          </div>
        </section>
      )}

      {(courses.length > 0 || docs.length > 0) && (
        <section className="wrap" style={{ paddingBottom: 'clamp(2.75rem, 2.1rem + 2.6vw, 4.5rem)' }}>
          <h2>{t.trainingAndDocs}</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-6">
            <div className="card overflow-hidden md:grid md:grid-cols-[2fr_3fr]">
              <Art name="people" fit="meet" className="art-live aspect-[16/9] md:aspect-auto" />
              <div className="p-5 sm:p-6">
                <ul>
                  {courses.map((c) => (
                    <li key={c.id} className="border-b border-line py-4 first:pt-0">
                      <h3><Link href={href(locale, 'training', c.slug!)} className="hover:text-teal">{bind(c.title)}</Link></h3>
                      <p className="mt-1">{c.summary}</p>
                    </li>
                  ))}
                </ul>
                <Link href={href(locale, 'training')} className="link mt-5 inline-block">{t.allCourses}</Link>
              </div>
            </div>
            <div className="flex flex-col rounded-xl bg-mint p-5 sm:p-6">
              <h3 className="text-lg">{t.documents}</h3>
              <ul className="mt-3">
                {docs.slice(0, 4).map((d) => (
                  <li key={d.id} className="border-b border-[#b5d3d6] py-4">
                    <a href={d.url!} className="font-semibold text-navy hover:text-teal" target="_blank">{d.title}</a>
                    <p className="mt-1 text-sm">{t.docCat[d.category]}</p>
                  </li>
                ))}
              </ul>
              <Link href={href(locale, 'documents')} className="link mt-5 self-start">{t.allDocs}</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section brand-field">
        <Circuit className="absolute inset-y-0 left-0 -z-10 h-full w-full opacity-40" />
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div><h2>{t.consult}</h2><p className="mt-3 max-w-[40ch]">{t.contactLead}</p></div>
          <div className="rounded-xl bg-white p-5 text-body sm:p-7"><ContactForm locale={locale} /></div>
        </div>
      </section>
    </>
  )
}

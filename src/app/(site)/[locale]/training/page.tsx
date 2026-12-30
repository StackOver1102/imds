import Link from 'next/link'
import { Cover, formatDate, PageHead } from '@/components/ui'
import { href } from '@/i18n/routes'
import { list } from '@/lib/data'
import { getLocale, type Params } from '@/lib/page'
import { buildMeta } from '@/lib/seo'
import { bind } from '@/lib/typography'

const courseArt = ['people', 'factory', 'shield']

export const generateMetadata = async ({ params }: Params) =>
  buildMeta({ locale: (await getLocale(params)).locale, page: 'training' })

export default async function Page({ params }: Params) {
  const { locale, t } = await getLocale(params)
  const courses = await list('courses', locale)
  return (
    <>
      <PageHead locale={locale} title={t.training} lead={t.trainingLead} trail={[{ name: t.training, path: href(locale, 'training') }]}>
        <Link href={href(locale, 'documents')} className="btn-light mt-6">{t.allDocs}</Link>
      </PageHead>
      <div className="section wrap grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
        {!courses.length && <p className="py-10 text-lg">{t.noResults}</p>}
        {courses.map((c, n) => (
          <section key={c.id} className="group card reveal relative flex flex-col overflow-hidden">
            <Cover media={c.image} name={courseArt[n % 3]} sizes="(min-width: 768px) 40rem, 100vw" className="aspect-[2/1] w-full" />
            <div className="p-5 pb-0">
              <h2 className="text-lg"><Link href={href(locale, 'training', c.slug!)} className="transition-colors group-hover:text-teal after:absolute after:inset-0">{bind(c.title)}</Link></h2>
              <p className="mt-2 max-w-[60ch]">{c.summary}</p>
            </div>
            <div className="mt-auto p-5">
              <p className="font-semibold text-navy">{c.startDate ? `${t.startDate}: ${formatDate(c.startDate, locale)}` : t.scheduleTbd}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

import { ContactForm } from '@/components/ContactForm'
import { formatDate, JsonLd, PageHead, Picture, Rich } from '@/components/ui'
import { href } from '@/i18n/routes'
import { getLocale, requireDoc, type SlugParams } from '@/lib/page'
import { abs, buildMeta, orgId } from '@/lib/seo'

export const generateStaticParams = () => []

export async function generateMetadata({ params }: SlugParams) {
  const { locale } = await getLocale(params)
  const { slug } = await params
  const { doc, available } = await requireDoc('courses', 'training', locale, slug)
  return buildMeta({ locale, page: 'training', slug, available, title: doc.meta?.title || `${doc.title} | iMDS`, description: doc.meta?.description || doc.summary, image: doc.meta?.image || doc.image })
}

export default async function Page({ params }: SlugParams) {
  const { locale, t } = await getLocale(params)
  const { slug } = await params
  const { doc } = await requireDoc('courses', 'training', locale, slug)
  const facts = [
    [t.startDate, doc.startDate ? formatDate(doc.startDate, locale) : t.scheduleTbd],
    [t.duration, doc.duration], [t.location, doc.location], [t.fee, doc.fee],
  ].filter(([, v]) => v)
  return (
    <>
      <PageHead locale={locale} title={doc.title} lead={doc.summary} trail={[{ name: t.training, path: href(locale, 'training') }, { name: doc.title, path: href(locale, 'training', slug) }]} art="people" />
      <div className="section wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Picture media={doc.image} sizes="(min-width: 1024px) 32rem, 100vw" className="mb-10 w-full rounded-lg" />
          <dl className="space-y-2">{facts.map(([k, v]) => <div key={k} className="flex flex-wrap gap-x-3"><dt>{k}:</dt><dd className="font-semibold text-navy">{v}</dd></div>)}</dl>
          {!!doc.highlights?.length && (
            <>
              <h2 className="mt-8 text-xl">{t.courseContent}</h2>
              <ul className="mt-4 border-t border-line">{doc.highlights.map((h) => <li key={h.id} className="border-b border-line py-3"><span className="font-medium text-navy">{h.title}</span>{h.text && <p>{h.text}</p>}</li>)}</ul>
            </>
          )}
          {doc.content && <div className="mt-10"><Rich data={doc.content} /></div>}
        </div>
        <section className="self-start rounded-xl bg-mint p-5 sm:p-7">
          <h2 className="mb-4 text-xl">{t.register}</h2>
          <ContactForm locale={locale} type="course" course={doc.id} />
        </section>
      </div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Course', name: doc.title, description: doc.summary || doc.title, url: abs(href(locale, 'training', slug)), provider: { '@id': orgId() } }} />
    </>
  )
}

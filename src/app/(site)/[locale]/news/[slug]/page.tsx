import { formatDate, JsonLd, PageHead, Picture, PostCard, Rich } from '@/components/ui'
import { href, htmlLang } from '@/i18n/routes'
import { asMedia, list } from '@/lib/data'
import { getLocale, requireDoc, type SlugParams } from '@/lib/page'
import { abs, buildMeta, orgId } from '@/lib/seo'

export const generateStaticParams = () => []

export async function generateMetadata({ params }: SlugParams) {
  const { locale } = await getLocale(params)
  const { slug } = await params
  const { doc, available } = await requireDoc('posts', 'news', locale, slug)
  return buildMeta({ locale, page: 'news', slug, available, type: 'article', publishedAt: doc.publishedAt, title: doc.meta?.title || `${doc.title} | iMDS`, description: doc.meta?.description || doc.summary, image: doc.meta?.image || doc.image })
}

export default async function Page({ params }: SlugParams) {
  const { locale, t } = await getLocale(params)
  const { slug } = await params
  const { doc } = await requireDoc('posts', 'news', locale, slug)
  const cat = (c: typeof doc.category) => (c && typeof c === 'object' ? c.id : c)
  const pool = (await list('posts', locale, 13)).filter((p) => p.id !== doc.id)
  const related = [...pool.filter((p) => cat(p.category) === cat(doc.category)), ...pool.filter((p) => cat(p.category) !== cat(doc.category))].slice(0, 3)
  return (
    <>
      <article>
        <PageHead locale={locale} title={doc.title} lead={doc.summary} trail={[{ name: t.news, path: href(locale, 'news') }, { name: doc.title, path: href(locale, 'news', slug) }]}>
          {doc.publishedAt && <p className="mt-6 text-sm"><time dateTime={doc.publishedAt}>{formatDate(doc.publishedAt, locale)}</time></p>}
        </PageHead>
        <div className="wrap py-12 sm:py-16 lg:[&>*]:mx-auto">
          <Picture media={doc.image} priority sizes="(min-width: 1024px) 48rem, 100vw" className="mb-10 w-full max-w-3xl rounded-lg" />
          <Rich data={doc.content} />
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-mint"><div className="wrap py-14">
          <h2>{t.related}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{related.map((p) => <PostCard key={p.id} post={p} locale={locale} />)}</div>
        </div></section>
      )}
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Article', headline: doc.title, description: doc.summary ?? undefined, inLanguage: htmlLang[locale],
        image: abs(asMedia(doc.image)?.url || '/og.jpg'), datePublished: doc.publishedAt ?? doc.createdAt, dateModified: doc.updatedAt,
        mainEntityOfPage: abs(href(locale, 'news', slug)), author: { '@id': orgId() }, publisher: { '@id': orgId() },
      }} />
    </>
  )
}

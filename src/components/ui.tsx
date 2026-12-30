import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { dicts } from '@/i18n/dict'
import { href, htmlLang, type Locale } from '@/i18n/routes'
import { asMedia } from '@/lib/data'
import { bind } from '@/lib/typography'
import { breadcrumbLd } from '@/lib/seo'
import type { Post } from '@/payload-types'
import { Art, Circuit } from './Art'

const paths: Record<string, ReactNode> = {
  factory: <path d="M3 21V9l6 4V9l6 4V4h5v17H3Zm5-4h1m4 0h1m3 0h0" />,
  chart: <path d="M4 20h16M6 16v-4m5 4V9m5 7v-5M5 8l5-4 4 3 6-5" />,
  shield: <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
  leaf: <path d="M5 20c0-9 5-15 15-16 0 10-5 15-12 15M5 20c2-5 5-8 9-10" />,
  recycle: <path d="M4 12a8 8 0 0 1 14-5l2 2m0-5v5h-5m5 3a8 8 0 0 1-14 5l-2-2m0 5v-5h5" />,
  people: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 9c0-4 2-6 6-6s6 2 6 6m1-15a3 3 0 0 1 0 6m2 3c2 1 3 3 3 6" />,
  globe: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9Z" />,
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" />,
  mind: <path d="M9 21v-3H7a2 2 0 0 1-2-2v-2l-2-1 2-4a7 7 0 1 1 12 6v6M12 7v2m0 4v2m-4-4h2m4 0h2m-4 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  idea: <path d="M9 18h6m-5 3h4M9 18c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8M12 18v-6m-2-1 2 1 2-1" />,
  network: <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6.5 6.5l4 4m3 3 4 4m0-11-4 4m-3 3-4 4" />,
  target: <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-4a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v5m0 10v5M2 12h5m10 0h5" />,
}
export const Icon = ({ name, className = 'size-7' }: { name?: string | null; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {paths[name ?? 'leaf'] ?? paths.leaf}
  </svg>
)

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
)

export const Rich = ({ data }: { data: unknown }) =>
  data ? <RichText className="prose" data={data as SerializedEditorState} /> : null

export function PageHead({ locale, title, lead, trail = [], art, children }: {
  locale: Locale; title: string; lead?: string | null
  trail?: { name: string; path: string }[]; art?: string | null; children?: ReactNode
}) {
  const t = dicts[locale]
  const crumbs = [{ name: t.home, path: href(locale, 'home') }, ...trail]
  return (
    <div className="brand-field">
      <Circuit className="absolute inset-y-0 right-0 -z-10 h-full w-full opacity-35 sm:w-2/3 sm:opacity-100 sm:[mask-image:linear-gradient(to_right,transparent_10%,#000_65%)]" />
      <div className={`wrap py-8 sm:py-10 lg:py-12 ${art ? 'grid items-center gap-10 lg:grid-cols-[1fr_21rem]' : ''}`}>
       <div className="hero-in min-w-0">
        <nav aria-label="Breadcrumb" className="mb-3 text-sm">
          <ol className="flex flex-wrap gap-x-2">
            {crumbs.map((c, n) => (
              <li key={c.path} className="flex gap-2">
                {n > 0 && <span aria-hidden="true">/</span>}
                {n === crumbs.length - 1 && n > 0
                  ? <span aria-current="page" className="text-white">{c.name}</span>
                  : <Link href={c.path} className="hover:text-white hover:underline">{c.name}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-[24ch]">{bind(title)}</h1>
        {lead && <p className="mt-3 max-w-[62ch] sm:text-[1.0625rem]">{lead}</p>}
        {children}
       </div>
       {art && <Art name={art} className="art-live hidden aspect-[4/3] rounded-xl ring-1 ring-white/25 lg:block" />}
      </div>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </div>
  )
}

export const formatDate = (d: string, locale: Locale) =>
  new Intl.DateTimeFormat({ vi: 'vi-VN', en: 'en-GB', zh: 'zh-CN' }[locale], {
    ...(locale === 'vi' ? { day: '2-digit', month: '2-digit', year: 'numeric' } : { dateStyle: 'long' }), timeZone: 'Asia/Ho_Chi_Minh',
  }).format(new Date(d))

export function Picture({ media, sizes, className = '', priority, quality = 75 }: { media: unknown; sizes: string; className?: string; priority?: boolean; quality?: 75 | 90 }) {
  const m = asMedia(media)
  if (!m?.url) return null
  return <Image src={m.url} alt={m.alt ?? ''} width={m.width ?? 1200} height={m.height ?? 675} sizes={sizes} className={className} priority={priority} quality={quality} />
}

/** Ảnh đại diện, hoặc hình minh họa khi chưa có ảnh. */
export function Cover({ media, name, id, sizes, className = '' }: { media: unknown; name?: string; id?: number; sizes: string; className?: string }) {
  return asMedia(media)?.url
    ? <Picture media={media} sizes={sizes} className={`object-cover ${className}`} />
    : <Art name={name} id={id} className={className} />
}

export function PostCard({ post, locale, as: H = 'h3', wide = false, lead = false }: { post: Post; locale: Locale; as?: 'h2' | 'h3'; wide?: boolean; lead?: boolean }) {
  const cat = post.category && typeof post.category === 'object' ? post.category.title : null
  return (
    <article className={`group card reveal relative overflow-hidden ${wide ? 'grid sm:grid-cols-[2fr_3fr]' : 'flex flex-col'}`}>
      <Cover media={post.image} id={post.id} sizes="(min-width: 1024px) 40rem, 100vw" className={wide ? 'aspect-[16/9] h-full w-full sm:aspect-auto' : `w-full ${lead ? 'aspect-[2/1] lg:aspect-[21/9] lg:grow' : 'aspect-[2/1]'}`} />
      <div className="p-5">
        <p className="flex flex-wrap gap-x-3 text-sm">
          {post.publishedAt && <time dateTime={post.publishedAt} lang={htmlLang[locale]}>{formatDate(post.publishedAt, locale)}</time>}
          {cat && <span className="font-medium text-teal">{cat}</span>}
        </p>
        <H className={`mt-1.5 ${lead ? 'text-xl' : 'text-[1.0625rem] leading-snug'}`}>
          <Link href={href(locale, 'news', post.slug!)} className="transition-colors group-hover:text-teal after:absolute after:inset-0">{bind(post.title)}</Link>
        </H>
        {post.summary && <p className="mt-2 line-clamp-3">{post.summary}</p>}
      </div>
    </article>
  )
}

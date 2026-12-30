import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { dicts } from '@/i18n/dict'
import { href, isLocale, type Locale, type PageKey } from '@/i18n/routes'
import { bySlug, findRedirect } from './data'

export type Params = { params: Promise<{ locale: string }> }
export type SlugParams = { params: Promise<{ locale: string; slug: string }> }
export type Search = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export async function getLocale(params: Promise<{ locale: string }>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return { locale, t: dicts[locale] }
}

export async function redirectOr404(path: string): Promise<never> {
  const to = await findRedirect(path)
  if (to && to !== path) permanentRedirect(to)
  notFound()
}

/** Tìm mục theo slug; chưa dịch thì về trang danh sách, không có thì xét chuyển hướng 301. */
export async function requireDoc<C extends 'services' | 'posts' | 'courses'>(
  collection: C, page: PageKey, locale: Locale, slug: string,
) {
  const found = await bySlug(collection, slug, locale)
  if (!found) return redirectOr404(href(locale, page, slug))
  if (!found.doc) redirect(href(locale, page))
  return { doc: found.doc!, available: found.available }
}

export const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

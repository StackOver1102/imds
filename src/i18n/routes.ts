export const locales = ['vi', 'en', 'zh'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'vi'
export const isLocale = (v: unknown): v is Locale => locales.includes(v as Locale)
export const htmlLang = { vi: 'vi', en: 'en', zh: 'zh-Hans' } as const

export type PageKey =
  | 'home' | 'about' | 'services' | 'news' | 'training' | 'documents' | 'platform' | 'contact'

// Đường dẫn nội bộ (thư mục trong app/) và bản tiếng Việt. Tiếng Anh và Trung dùng bản nội bộ.
const internal: Record<PageKey, string> = {
  home: '', about: 'about', services: 'services', news: 'news', training: 'training',
  documents: 'training/documents', platform: 'platform', contact: 'contact',
}
const vietnamese: Record<PageKey, string> = {
  home: '', about: 'gioi-thieu', services: 'dich-vu', news: 'tin-tuc', training: 'dao-tao',
  documents: 'dao-tao/tai-lieu', platform: 'platform', contact: 'lien-he',
}
export const pageKeys = Object.keys(internal) as PageKey[]
const table = (l: Locale) => (l === 'vi' ? vietnamese : internal)

/** Địa chỉ công khai của một trang: vi không có tiền tố, en/zh có. */
export function href(locale: Locale, page: PageKey, slug?: string) {
  const parts = [locale === defaultLocale ? '' : locale, table(locale)[page], slug ?? '']
  return '/' + parts.filter(Boolean).join('/')
}

/** Tách địa chỉ công khai thành ngôn ngữ, trang và slug. */
export function parsePath(pathname: string): { locale: Locale; page?: PageKey; slug?: string; rest: string } {
  const seg = pathname.split('/').filter(Boolean)
  const locale = isLocale(seg[0]) ? (seg.shift() as Locale) : defaultLocale
  const rest = seg.join('/')
  if (!rest) return { locale, page: 'home', rest }
  // Đường dẫn dài xét trước để "dao-tao/tai-lieu" không bị hiểu là khóa học.
  const keys = pageKeys.filter((k) => k !== 'home').sort((a, b) => table(locale)[b].length - table(locale)[a].length)
  for (const page of keys) {
    const base = table(locale)[page]
    if (rest === base) return { locale, page, rest }
    if (rest.startsWith(base + '/')) return { locale, page, slug: rest.slice(base.length + 1), rest }
  }
  return { locale, rest }
}

export const internalPath = (page: PageKey, slug?: string) =>
  [internal[page], slug].filter(Boolean).join('/')

/** Cùng trang đó ở ngôn ngữ khác. */
export function switchLocale(pathname: string, to: Locale) {
  const { page, slug } = parsePath(pathname)
  return page ? href(to, page, slug) : href(to, 'home')
}

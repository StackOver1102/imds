import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, href, internalPath, pageKeys, parsePath } from './i18n/routes'

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const go = (path: string) => {
    const url = req.nextUrl.clone()
    url.pathname = path
    return url
  }

  // /vi/... không phải địa chỉ công khai: chuyển về bản không tiền tố.
  if (/^\/vi(\/|$)/.test(pathname)) return NextResponse.redirect(go(pathname.slice(3) || '/'), 308)

  const { locale, page, slug, rest } = parsePath(pathname)
  if (locale !== defaultLocale) return NextResponse.next()

  if (page) {
    const path = internalPath(page, slug)
    return NextResponse.rewrite(go(`/vi${path && '/' + path}`))
  }
  // /about, /services/x... gõ thiếu tiền tố: đưa về địa chỉ tiếng Việt, tránh trùng nội dung.
  for (const key of pageKeys.filter((k) => k !== 'home').sort((a, b) => internalPath(b).length - internalPath(a).length)) {
    const base = internalPath(key)
    if (rest === base || rest.startsWith(base + '/'))
      return NextResponse.redirect(go(href('vi', key, rest.slice(base.length + 1) || undefined)), 308)
  }
  return NextResponse.rewrite(go('/vi/' + rest))
}

export const config = { matcher: ['/((?!api/|admin(?:/|$)|_next/|.*\\.[a-zA-Z0-9]+$).*)'] }

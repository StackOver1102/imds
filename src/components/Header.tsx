'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { dicts } from '@/i18n/dict'
import { href, htmlLang, locales, switchLocale, type Locale } from '@/i18n/routes'
import type { NavItem } from '@/lib/data'

const short = { vi: 'VI', en: 'EN', zh: '中文' }

export function Header({ locale, nav }: { locale: Locale; nav: NavItem[] }) {
  const t = dicts[locale]
  const routed = usePathname()
  // Máy chủ thấy đường dẫn nội bộ, trình duyệt thấy đường dẫn công khai: chỉ dùng sau khi tải xong.
  const [path, setPath] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    setPath(window.location.pathname)
    setOpen(false)
  }, [routed])
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [])

  // Khóa cuộn trang phía sau khi menu điện thoại đang mở.
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const wide = window.matchMedia('(min-width: 80rem)')
    const close = () => wide.matches && setOpen(false)
    wide.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = ''
      wide.removeEventListener('change', close)
    }
  }, [open])

  const home = href(locale, 'home')
  const active = (h: string) => path !== null && (h === home ? path === home : path === h || path.startsWith(h + '/'))

  const languages = (
    <nav aria-label={t.language} className="flex text-sm font-semibold">
      {locales.map((l) => (
        // Thẻ a thường: đổi ngôn ngữ cần tải lại để cập nhật thuộc tính lang của trang.
        <a key={l} href={path ? switchLocale(path, l) : href(l, 'home')} hrefLang={htmlLang[l]} lang={htmlLang[l]}
          aria-label={dicts[l].langName} aria-current={l === locale ? 'true' : undefined}
          className="flex min-h-10 min-w-10 items-center justify-center rounded px-2 hover:text-teal aria-[current]:text-teal aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8">
          {short[l]}
        </a>
      ))}
    </nav>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">{t.skip}</a>
      <div className="wrap flex h-15 items-center gap-4 sm:h-16 sm:gap-6">
        <Link href={home} className="flex min-h-11 shrink-0 items-center">
          <Image src="/logo.png" alt="iMDS" width={800} height={264} sizes="112px" className="h-8 w-auto" priority />
        </Link>
        <nav aria-label={t.menu} className="ml-auto hidden xl:block">
          <ul className="flex">
            {nav.map((i) => (
              <li key={i.href + i.label} className="group relative">
                <Link href={i.href} aria-current={active(i.href) ? 'page' : undefined}
                  className="flex h-16 items-center px-3.5 text-[0.95rem] font-medium text-navy hover:text-teal aria-[current]:text-teal aria-[current]:shadow-[inset_0_-3px_0_var(--color-teal)]">
                  {i.label}
                </Link>
                {i.children.length > 0 && (
                  <ul className="invisible absolute left-0 top-full w-72 rounded-b-md border border-line bg-white py-2 opacity-0 shadow-lg transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {i.children.map((c) => (
                      <li key={c.href}><Link href={c.href} className="block px-4 py-2.5 text-[0.95rem] text-navy hover:bg-mint hover:text-teal">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto hidden sm:block xl:ml-0">{languages}</div>
        <Link href={href(locale, 'contact')} className="btn-primary hidden min-h-10 px-4 py-1.5 text-[0.95rem] xl:inline-flex">{t.consult}</Link>
        <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}
          className="ml-auto min-h-11 rounded-md border border-navy/30 px-4 font-semibold text-navy sm:ml-0 xl:hidden">
          {open ? t.close : t.menu}
        </button>
      </div>
      <nav id="mobile-menu" hidden={!open} aria-label={t.menu} className="h-[calc(100dvh-3.75rem)] overflow-y-auto overscroll-contain sm:h-[calc(100dvh-4rem)] border-t border-line bg-white xl:hidden">
        <ul className="wrap py-3 md:columns-2 md:gap-12">
          {nav.map((i) => (
            <li key={i.href + i.label} className="break-inside-avoid border-b border-line py-1">
              <Link href={i.href} onClick={() => setOpen(false)} aria-current={active(i.href) ? 'page' : undefined} className="block py-2 font-semibold text-navy aria-[current]:text-teal">{i.label}</Link>
              {i.children.length > 0 && (
                <ul className="pb-2 pl-4">
                  {i.children.map((c) => (
                    <li key={c.href}><Link href={c.href} onClick={() => setOpen(false)} className="block py-2">{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 pb-24 pt-3">
          <Link href={href(locale, 'contact')} onClick={() => setOpen(false)} className="btn-primary">{t.consult}</Link>
          <div className="sm:hidden">{languages}</div>
        </div>
      </nav>
    </header>
  )
}

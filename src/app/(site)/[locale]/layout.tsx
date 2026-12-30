import '../site.css'
import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Montserrat } from 'next/font/google'
import { notFound } from 'next/navigation'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { Footer, tel, zaloUrl } from '@/components/Footer'
import { Header } from '@/components/Header'
import { JsonLd } from '@/components/ui'
import { dicts } from '@/i18n/dict'
import { htmlLang, isLocale } from '@/i18n/routes'
import { getGlobal, getNav } from '@/lib/data'
import { abs, orgId, siteUrl } from '@/lib/seo'

const head = Montserrat({ subsets: ['latin', 'vietnamese'], variable: '--font-head', display: 'swap' })
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' })

type Props = { children: ReactNode; params: Promise<{ locale: string }> }

// Trang được tạo khi có người xem lần đầu, sau đó lưu đệm tới khi nội dung đổi.
export const generateStaticParams = () => []
export const revalidate = 3600
export const viewport: Viewport = { themeColor: '#0e2a4d', width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { gscCode } = await getGlobal('settings', locale)
  return { metadataBase: new URL(siteUrl()), verification: gscCode ? { google: gscCode } : undefined }
}

export default async function Layout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = dicts[locale]
  const [s, nav] = await Promise.all([getGlobal('settings', locale), getNav(locale)])
  const float = 'flex min-h-12 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white shadow-lg ring-2 ring-white hover:bg-teal'
  return (
    <html lang={htmlLang[locale]} className={`${head.variable} ${body.variable}`}>
      <body>
        <Header locale={locale} nav={nav} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 flex gap-2">
          {s.zalo && <a href={zaloUrl(s.zalo)} target="_blank" rel="noopener" className={float}>Zalo</a>}
          {s.phone && (
            <a href={tel(s.phone)} aria-label={`${t.call} ${s.phone}`} className="flex size-12 items-center justify-center rounded-full bg-teal text-white shadow-lg ring-2 ring-white lg:hidden">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
            </a>
          )}
        </div>
        <JsonLd data={{
          '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': orgId(), alternateName: s.fullName || undefined,
          name: s.companyName, url: abs('/'), logo: abs('/logo.png'), image: abs('/og.jpg'), slogan: s.slogan ?? undefined,
          telephone: s.phone ?? undefined, email: s.email ?? undefined, areaServed: 'VN',
          address: s.address ? { '@type': 'PostalAddress', streetAddress: s.address, addressCountry: 'VN' } : undefined,
          sameAs: [s.facebook, s.linkedin].filter(Boolean),
        }} />
        {s.gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${s.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${s.gaId}')`}</Script>
          </>
        )}
      </body>
    </html>
  )
}

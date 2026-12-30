import Image from 'next/image'
import Link from 'next/link'
import { dicts } from '@/i18n/dict'
import { href, type Locale } from '@/i18n/routes'
import { getGlobal, getNav } from '@/lib/data'

export const tel = (p: string) => 'tel:' + p.replace(/[^\d+]/g, '')
export const zaloUrl = (z: string) => 'https://zalo.me/' + z.replace(/\D/g, '')

export async function Footer({ locale }: { locale: Locale }) {
  const t = dicts[locale]
  const [s, nav] = await Promise.all([getGlobal('settings', locale), getNav(locale)])
  const services = nav.find((n) => n.href === href(locale, 'services'))?.children ?? []
  const link = 'hover:text-white hover:underline'
  return (
    <footer className="bg-navy-deep text-[#b9cad8]">
      <div className="wrap grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_1.3fr]">
        <div className="sm:max-lg:col-span-2">
          <Image src="/logo-white.png" alt="iMDS" width={800} height={264} sizes="140px" className="h-9 w-auto" />
          {s.fullName && <p lang="en" className="mt-3 text-sm">{s.fullName}</p>}
          <p className="mt-4 font-semibold text-white">{s.companyName}</p>
          <address className="mt-2 space-y-1 not-italic">
            {s.address && <p>{s.address}</p>}
            {s.phone && <p><a href={tel(s.phone)} className={link}>{s.phone}</a></p>}
            {s.email && <p><a href={`mailto:${s.email}`} className={link}>{s.email}</a></p>}
          </address>
          <p className="mt-4 flex gap-5">
            {s.facebook && <a href={s.facebook} rel="noopener" target="_blank" className={link}>Facebook</a>}
            {s.linkedin && <a href={s.linkedin} rel="noopener" target="_blank" className={link}>LinkedIn</a>}
          </p>
        </div>
        <nav aria-label="iMDS">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 lg:grid-cols-1">{nav.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t.services}>
          <p className="mb-3 font-semibold text-white">{t.services}</p>
          <ul className="space-y-2">{services.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="wrap"><p className="border-t border-white/15 py-5 text-sm">© {new Date().getFullYear()} {s.companyName}</p></div>
    </footer>
  )
}

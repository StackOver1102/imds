'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { dicts } from '@/i18n/dict'
import { href, isLocale } from '@/i18n/routes'

export default function NotFound() {
  const { locale: l } = useParams()
  const locale = isLocale(l) ? l : 'vi'
  const t = dicts[locale]
  return (
    <div className="wrap section">
      <h1>{t.notFound}</h1>
      <p className="mt-4 text-lg">{t.notFoundText}</p>
      <Link href={href(locale, 'home')} className="btn-primary mt-8">{t.backHome}</Link>
    </div>
  )
}

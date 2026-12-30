import { getLocale, redirectOr404 } from '@/lib/page'

export const generateStaticParams = () => []

export default async function Page({ params }: { params: Promise<{ locale: string; rest: string[] }> }) {
  const { locale } = await getLocale(params)
  const { rest } = await params
  return redirectOr404(`${locale === 'vi' ? '' : '/' + locale}/${rest.map(decodeURIComponent).join('/')}`)
}

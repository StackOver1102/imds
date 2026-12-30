'use server'
import { headers } from 'next/headers'
import { isLocale } from '@/i18n/routes'
import { db } from './data'

export type FormState = {
  status: 'idle' | 'ok' | 'error'
  error?: 'errName' | 'errContact' | 'errLimit' | 'errServer'
  values?: Record<string, string>
}

const WINDOW = 10 * 60 * 1000
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k)
  const recent = (hits.get(ip) ?? []).filter((x) => now - x < WINDOW)
  if (recent.length >= 5) return true
  hits.set(ip, [...recent, now])
  return false
}

export async function submitForm(_: FormState, form: FormData): Promise<FormState> {
  const get = (k: string, max: number) => String(form.get(k) ?? '').trim().slice(0, max)
  const values = {
    name: get('name', 120), phone: get('phone', 30), email: get('email', 160), company: get('company', 200), message: get('message', 4000),
  }
  if (get('website', 10)) return { status: 'ok' } // ô ẩn, chỉ máy gửi rác mới điền

  if (!values.name) return { status: 'error', error: 'errName', values }
  const phoneOk = /^[+\d][\d\s().-]{6,}$/.test(values.phone)
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
  if ((!values.phone && !values.email) || (values.phone && !phoneOk) || (values.email && !emailOk))
    return { status: 'error', error: 'errContact', values }

  const h = await headers()
  const ip = h.get('cf-connecting-ip') ?? h.get('x-forwarded-for')?.split(',').pop()?.trim() ?? 'local'
  if (limited(ip)) return { status: 'error', error: 'errLimit', values }

  const kind = get('type', 20)
  const type = kind === 'course' || kind === 'platform' ? kind : 'contact'
  const locale = get('locale', 5)
  const payload = await db()
  try {
    await payload.create({
      collection: 'submissions',
      data: {
        ...values, email: values.email || undefined, type, status: 'new',
        locale: isLocale(locale) ? locale : 'vi',
        course: type === 'course' ? Number(form.get('course')) || undefined : undefined,
      },
    })
  } catch (err) {
    payload.logger.error({ err, msg: 'Không lưu được form liên hệ' })
    return { status: 'error', error: 'errServer', values }
  }

  // Email chỉ là thông báo: lỗi gửi không được làm mất yêu cầu đã lưu.
  if (process.env.SMTP_HOST) {
    try {
      const { email } = await payload.findGlobal({ slug: 'settings' })
      if (email)
        await payload.sendEmail({
          to: email, replyTo: values.email || undefined,
          subject: `Yêu cầu mới từ website: ${values.name.replace(/[\r\n]+/g, ' ')}`,
          text: [`Họ tên: ${values.name}`, `Điện thoại: ${values.phone}`, `Email: ${values.email}`, `Đơn vị: ${values.company}`, '', values.message].join('\n'),
        })
    } catch (err) {
      payload.logger.error({ err, msg: 'Không gửi được email thông báo' })
    }
  }
  return { status: 'ok' }
}

'use client'
import { useActionState, useEffect, useRef } from 'react'
import { dicts } from '@/i18n/dict'
import type { Locale } from '@/i18n/routes'
import { submitForm, type FormState } from '@/lib/submit'

const initial: FormState = { status: 'idle' }

export function ContactForm({ locale, type = 'contact', course }: { locale: Locale; type?: 'contact' | 'course' | 'platform'; course?: number }) {
  const t = dicts[locale].form
  const [state, action, pending] = useActionState(submitForm, initial)
  const note = useRef<HTMLParagraphElement>(null)
  useEffect(() => { if (state.status !== 'idle') note.current?.focus() }, [state])

  if (state.status === 'ok')
    return <p ref={note} tabIndex={-1} role="status" className="rounded-md border border-teal bg-mint p-6 text-lg font-medium text-navy">{t.ok}</p>

  const v = state.values ?? {}
  const label = 'mb-1.5 block text-sm font-semibold text-navy'
  return (
    // key: dựng lại form khi có lỗi để giữ nội dung khách đã nhập.
    <form action={action} key={JSON.stringify(state)} className="grid gap-4 sm:grid-cols-2" noValidate>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="type" value={type} />
      {course && <input type="hidden" name="course" value={course} />}
      <div className="absolute -left-[9999px]" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      {state.status === 'error' && (
        <p ref={note} tabIndex={-1} role="alert" className="rounded-md border border-[#b42318] bg-[#fef3f2] px-4 py-3 text-[#8f1c13] sm:col-span-2">{t[state.error!]}</p>
      )}
      <label><span className={label}>{t.name} ({t.required})</span><input name="name" className="field" required maxLength={120} autoComplete="name" defaultValue={v.name} aria-invalid={state.error === 'errName'} /></label>
      <label><span className={label}>{t.company}</span><input name="company" className="field" maxLength={200} autoComplete="organization" defaultValue={v.company} /></label>
      <label><span className={label}>{t.phone}</span><input name="phone" type="tel" className="field" maxLength={30} autoComplete="tel" defaultValue={v.phone} aria-invalid={state.error === 'errContact'} /></label>
      <label><span className={label}>{t.email}</span><input name="email" type="email" className="field" maxLength={160} autoComplete="email" defaultValue={v.email} aria-invalid={state.error === 'errContact'} /></label>
      <p className="-mt-1 text-sm sm:col-span-2">{t.contactHint}</p>
      <label className="sm:col-span-2"><span className={label}>{t.message}</span><textarea name="message" rows={4} className="field" maxLength={4000} defaultValue={v.message} /></label>
      <div className="sm:col-span-2"><button className="btn-primary w-full disabled:opacity-60 sm:w-auto" disabled={pending}>{pending ? t.sending : t.send}</button></div>
    </form>
  )
}

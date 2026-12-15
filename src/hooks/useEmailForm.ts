import { useState } from 'react'
import { FORM_ACCESS_KEY } from '@/data/contact'

const ENDPOINT = 'https://api.web3forms.com/submit'

export type EmailFormStatus = 'idle' | 'sending' | 'sent' | 'failed'

/**
 * Emails a form's named fields to the inbox behind FORM_ACCESS_KEY.
 * On failure nothing typed is lost: the form stays filled in and `mailtoHref`
 * holds the same message as a ready-to-send email.
 */
export function useEmailForm(subjectPrefix: string, fallbackEmail: string) {
  const [status, setStatus] = useState<EmailFormStatus>('idle')
  const [mailtoHref, setMailtoHref] = useState(`mailto:${fallbackEmail}`)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    // Hidden checkbox that only bots tick.
    if (status === 'sending' || data.has('botcheck')) return

    const subject = [subjectPrefix, data.get('subject')].filter(Boolean).join(': ')
    data.set('subject', subject)
    const body = [...data]
      .filter(([key]) => key !== 'subject')
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n')
    setMailtoHref(
      `mailto:${fallbackEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    )

    setStatus('sending')
    try {
      if (!FORM_ACCESS_KEY) throw new Error('FORM_ACCESS_KEY is not set in src/data/contact.ts')
      data.set('access_key', FORM_ACCESS_KEY)
      data.set('from_name', 'AASU Website')
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
        signal: AbortSignal.timeout(20_000),
      })
      const result = await res.json()
      if (!res.ok || !result.success) throw new Error(`Form service returned ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error('Form submission failed:', err)
      setStatus('failed')
    }
  }

  return { status, mailtoHref, onSubmit }
}

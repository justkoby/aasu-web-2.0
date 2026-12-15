import type { EmailFormStatus } from '@/hooks'
import { AppLink } from './AppLink'

/** Spam trap, result message and submit button shared by the contact and partner forms. */
export function EmailFormFooter({
  status,
  mailtoHref,
  submitLabel,
}: {
  status: EmailFormStatus
  mailtoHref: string
  submitLabel: string
}) {
  return (
    <>
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div aria-live="polite">
        {status === 'sent' && (
          <p className="rounded-xl border border-border-subtle bg-surface-alt p-3.5 text-sm text-ink">
            Thank you. Your message has been sent to the AASU Secretariat.
          </p>
        )}
        {status === 'failed' && (
          <p className="rounded-xl border border-border-subtle bg-aasu-red/[0.06] p-3.5 text-sm text-ink">
            Sorry, your message could not be sent. Nothing you typed has been
            lost:{' '}
            <a href={mailtoHref} className="font-semibold text-aasu-red underline">
              send it from your email app instead
            </a>
            .
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-aasu-red px-6 py-2.5 font-display text-xs font-semibold text-aasu-white transition-colors hover:bg-aasu-red-dark disabled:cursor-wait disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : submitLabel}
      </button>

      <p className="text-xs text-ink-muted">
        Messages are delivered to AASU by Web3Forms, a third-party email
        service. Please do not include passwords or sensitive personal details.{' '}
        <AppLink href="/privacy" target="_blank" className="underline">
          Privacy Policy (opens in a new tab)
        </AppLink>
      </p>
    </>
  )
}

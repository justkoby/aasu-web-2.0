import { ArrowUpRight, Building2, ChevronDown } from 'lucide-react'
import type { InstitutionalPartnerRecord } from '@/data/about'

interface PartnerCardProps {
  partner: InstitutionalPartnerRecord
}

export function PartnerCard({ partner }: PartnerCardProps) {
  return (
    <details
      name="partner-directory"
      className="group overflow-hidden rounded-xl border border-border-subtle bg-surface-card"
    >
      <summary className="flex min-h-[4.5rem] cursor-pointer list-none items-center gap-3 px-3 py-2.5 hover:bg-surface-alt focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aasu-red [&::-webkit-details-marker]:hidden">
        <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-alt p-1">
          {partner.logo ? (
            <img
              src={partner.logo}
              alt=""
              className="h-full w-full rounded-sm bg-aasu-white object-contain"
              loading="lazy"
            />
          ) : (
            <Building2 className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-sm font-bold leading-snug text-ink">
            {partner.name}
          </span>
          <span className="mt-0.5 block text-xs text-ink-secondary">
            {partner.category}
          </span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted group-open:rotate-180" aria-hidden="true" />
      </summary>

      <div className="space-y-2 border-t border-border-subtle px-4 py-3 text-sm leading-relaxed text-ink-secondary">
        <p>{partner.description}</p>
        <p>{partner.collaboration}</p>
        {partner.url && (
          <a
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-display font-semibold text-ink hover:text-aasu-red"
          >
            Visit partner website
            <ArrowUpRight className="h-4 w-4 text-aasu-red" aria-hidden="true" />
          </a>
        )}
      </div>
    </details>
  )
}

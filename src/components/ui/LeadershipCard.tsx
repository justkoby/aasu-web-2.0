import { MapPin } from 'lucide-react'
import type { LeadershipProfile } from '@/data/about'

interface LeadershipCardProps {
  profile: LeadershipProfile
}

export function LeadershipCard({ profile }: LeadershipCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden p-3 sm:p-0 rounded-2xl border border-border-subtle bg-surface-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="size-14 shrink-0 overflow-hidden rounded-full bg-surface-alt sm:aspect-square sm:h-auto sm:w-full sm:rounded-none">
        <img
          src={profile.portrait}
          alt={`${profile.name}, ${profile.position}`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>

      <div className="mt-3 flex flex-1 flex-col sm:mt-0 sm:p-5">
        <span className="text-[10px] font-semibold uppercase tracking-wide sm:text-[11px] sm:tracking-[0.12em] text-aasu-red">
          {profile.region}
        </span>
        <h3 className="mt-1.5 font-display text-sm font-bold leading-snug break-words text-ink sm:text-base">
          {profile.name}
        </h3>
        <p className="mt-1 mb-3 text-xs font-medium leading-snug break-words text-ink-secondary sm:text-sm">
          {profile.position}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-border-subtle pt-2 text-xs text-ink-muted sm:pt-3">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-aasu-red" aria-hidden="true" />
            <span className="min-w-0 break-words">{profile.country}</span>
          </span>
          <span className="font-display font-medium">{profile.term}</span>
        </div>
      </div>
    </article>
  )
}

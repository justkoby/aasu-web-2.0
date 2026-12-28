import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Globe2,
} from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import { OPPORTUNITY_CATEGORIES } from '@/data/homepage'
import type { OpportunityCategory } from '@/types'

function CategoryIcon({ icon }: { icon: OpportunityCategory['icon'] }) {
  switch (icon) {
    case 'calendar':
      return <CalendarDays className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
    case 'award':
      return <Award className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
    case 'globe':
    default:
      return <Globe2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
  }
}

export function OpportunitiesSection() {
  return (
    <section
      id="opportunities"
      aria-labelledby="opportunities-heading"
      className="border-b border-border-subtle bg-surface-alt py-16 lg:py-22"
    >
      <Container>
        {/* Balanced 2-Column Editorial Header (Flush Top & Same Height) */}
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="opportunities-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Find Your Next Opportunity.
              </h2>
              <p className="font-display text-base font-semibold text-ink">
                Events, scholarships, fellowships, exchanges and training across
                Africa.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-5 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                Discover upcoming AASU events, continental and international
                conferences, scholarships, fellowships, training programmes and
                other opportunities for students and young people.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button href="/events" variant="dark" size="sm">
                  <span>Explore Events</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/opportunities" variant="outline" size="sm">
                  <span>Browse Opportunities</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="swipe-row mt-10 grid gap-6 md:grid-cols-3">
          {OPPORTUNITY_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.06} className="h-full">
              <AppLink
                href={category.href}
                className="group flex h-full flex-col justify-between rounded-3xl border border-border-subtle bg-surface-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-aasu-red/40 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-aasu-red/10 text-aasu-red transition-colors duration-200 group-hover:bg-aasu-red group-hover:text-aasu-white">
                      <CategoryIcon icon={category.icon} />
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.14em] text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-aasu-red">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="font-display text-sm font-semibold text-ink transition-colors group-hover:text-aasu-red">
                    {category.ctaLabel}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aasu-red"
                    aria-hidden="true"
                  />
                </div>
              </AppLink>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

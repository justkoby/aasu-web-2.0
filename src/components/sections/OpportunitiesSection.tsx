import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal, SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import { OPPORTUNITY_CATEGORIES } from '@/data/homepage'

export function OpportunitiesSection() {
  return (
    <section
      id="opportunities"
      className="border-b border-border-subtle bg-surface-alt py-16 lg:py-22"
    >
      <Container>
        <Reveal>
          <SectionHeading
            title="Find Your Next Opportunity."
            description="Discover upcoming AASU events, continental and international conferences, scholarships, fellowships, training programmes and other opportunities for students and young people."
            action={
              <div className="flex flex-wrap gap-2.5">
                <Button href="/events" variant="dark" size="sm">
                  Explore Events
                </Button>
                <Button href="/opportunities" variant="outline" size="sm">
                  Browse Opportunities
                </Button>
              </div>
            }
          />
        </Reveal>

        <div className="swipe-row mt-10 grid gap-6 md:grid-cols-3">
          {OPPORTUNITY_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.06}>
              <AppLink
                href={category.href}
                className="group flex h-full flex-col justify-between rounded-3xl border border-border-subtle bg-surface-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-aasu-red">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {category.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink transition-colors group-hover:text-aasu-red">
                  {category.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </AppLink>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

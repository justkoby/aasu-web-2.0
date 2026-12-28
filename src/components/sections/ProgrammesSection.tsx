import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import { FEATURED_PROGRAMMES } from '@/data/homepage'

export function ProgrammesSection() {
  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="border-b border-border-subtle bg-surface py-16 lg:py-22"
    >
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="programmes-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Our Work. Across Africa and Beyond.
              </h2>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                Explore some of the programmes, policy engagements and
                partnerships through which AASU is advancing its mandate.
              </p>
              <Button href="/what-we-do/programmes" variant="outline" size="sm">
                <span>View All Programmes &amp; Initiatives</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="swipe-row mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROGRAMMES.map((programme, idx) => (
            <Reveal key={programme.id} delay={idx * 0.06}>
              <AppLink
                href={programme.href}
                className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl bg-[#101114] text-aasu-white shadow-sm transition-shadow duration-300 hover:shadow-xl sm:min-h-[420px]"
              >
                <img
                  src={programme.image}
                  alt={programme.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101114]/95 via-[#101114]/55 to-[#101114]/15"
                  aria-hidden="true"
                />

                <div className="relative z-10 p-6 sm:p-7">
                  <span className="inline-block rounded-full bg-aasu-red px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-aasu-white">
                    {programme.category}
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-aasu-white">
                    {programme.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                    {programme.shortDescription}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-aasu-white transition-colors group-hover:text-aasu-red">
                    <span>{programme.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </AppLink>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

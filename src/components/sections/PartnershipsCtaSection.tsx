import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal } from '@/components/ui'
import { VERIFIED_PARTNERS_DIRECTORY } from '@/data/about'
import type { InstitutionalPartnerRecord } from '@/data/about'

// Same size for every partner: the logo when we have one, otherwise the name.
// Logos sit on white so they never invert in dark mode.
function PartnerTile({ partner, hidden }: { partner: InstitutionalPartnerRecord; hidden: boolean }) {
  const tile = (
    <div className="flex h-16 w-52 items-center justify-center rounded-2xl border border-border-subtle bg-aasu-white px-4 transition-shadow duration-200 hover:shadow-xs">
      {partner.logo ? (
        <img
          src={partner.logo}
          alt={partner.name}
          title={partner.name}
          className="max-h-9 w-auto max-w-full object-contain grayscale transition-all duration-200 hover:grayscale-0"
          decoding="async"
        />
      ) : (
        <span className="line-clamp-3 text-center font-display text-xs font-semibold leading-tight text-neutral-700">
          {partner.name}
        </span>
      )}
    </div>
  )
  return partner.url ? (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={partner.logo ? partner.name : undefined}
      tabIndex={hidden ? -1 : undefined}
      className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aasu-red"
    >
      {tile}
    </a>
  ) : (
    tile
  )
}

export function PartnershipsCtaSection() {
  return (
    <section
      id="partnerships"
      aria-labelledby="partnerships-heading"
      className="bg-surface py-16 lg:py-22"
    >
      <Container>
        {/* Balanced 2-Column Editorial Header (Flush Top & Same Height) */}
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="partnerships-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Partnering for the Future of African Education.
              </h2>
              <p className="font-display text-base font-semibold text-ink">
                We welcome partnerships that advance the interests of African
                students and strengthen their participation in Africa&apos;s
                future.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-5 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                AASU works with governments, the African Union, educational
                institutions, regional and international organisations, and
                development partners to bring student perspectives into policy
                processes and build initiatives addressing Africa&apos;s
                education and development priorities.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button href="/about/partners" variant="dark" size="sm">
                  <span>Our Partners</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact/partner" variant="outline" size="sm">
                  <span>Partner With AASU</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Every verified partner, given equal weight, in one endless strip.
            The list is rendered twice so the -50% loop is seamless; the copy is hidden from assistive tech.
            It pauses on hover/focus, and with reduced motion it stops and becomes a scrollable row. */}
        <div
          className="group/marquee mt-10 overflow-hidden motion-reduce:overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
          aria-label="AASU partners"
          role="region"
        >
          <ul className="flex w-max animate-[aasu-partner-marquee_70s_linear_infinite] group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused] motion-reduce:animate-none">
            {[0, 1].map((copy) =>
              VERIFIED_PARTNERS_DIRECTORY.map((partner) => (
                <li key={`${copy}-${partner.name}`} className="pr-3" aria-hidden={copy === 1 || undefined}>
                  <PartnerTile partner={partner} hidden={copy === 1} />
                </li>
              )),
            )}
          </ul>
        </div>
        <style>{'@keyframes aasu-partner-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}'}</style>

        {/* Integrated Bold AASU Red Contact / Membership CTA */}
        <Reveal delay={0.08} className="mt-12">
          <div
            id="join"
            className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-aasu-red p-8 text-aasu-white sm:p-10 lg:flex-row lg:items-center lg:p-12"
          >
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-aasu-white sm:text-4xl">
                Be Part of Africa&apos;s Student Movement.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-aasu-white/90 sm:text-base">
                Whether you represent a student union, an institution or a
                prospective partner, there are opportunities to connect,
                collaborate and contribute to AASU&apos;s work.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Button
                href="/membership"
                variant="dark"
                size="lg"
                className="bg-aasu-white text-aasu-black hover:bg-neutral-100 dark:bg-aasu-white dark:text-aasu-black dark:hover:bg-neutral-200"
              >
                <span>Explore Membership</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outlineLight" size="lg">
                Get in Touch
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

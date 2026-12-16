import { useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Mail, Search } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { InnerPageHero } from '@/components/layout/InnerPageHero'
import { RelatedPagesNav } from '@/components/layout/RelatedPagesNav'
import { AppLink } from '@/components/ui/AppLink'
import { PartnerCard } from '@/components/ui/PartnerCard'
import { Button, Reveal, SectionHeading } from '@/components/ui'
import {
  FEATURED_COLLABORATIONS,
  VERIFIED_PARTNERS_DIRECTORY,
} from '@/data/about'
import type { PartnerCategoryName } from '@/data/about'

const PARTNER_CATEGORIES: ('All' | PartnerCategoryName)[] = [
  'All',
  'Strategic Partners',
  'Academic & Education Partners',
  'Development & NGO Partners',
  'Programme & Event Partners',
]

const PARTNERS_PER_PAGE = 6
const FILTER_CLASS = 'min-h-11 w-full rounded-xl border border-border-subtle bg-surface-card px-3 text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aasu-red'

export function PartnersPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | PartnerCategoryName>('All')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const resultsRef = useRef<HTMLParagraphElement>(null)

  const searchTerms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matchingPartners = VERIFIED_PARTNERS_DIRECTORY.filter((partner) => {
    const searchableText = `${partner.name} ${partner.description} ${partner.collaboration}`.toLowerCase()
    return (
      (selectedCategory === 'All' || partner.category === selectedCategory) &&
      searchTerms.every((term) => searchableText.includes(term))
    )
  })
  const pageCount = Math.ceil(matchingPartners.length / PARTNERS_PER_PAGE)
  const pageStart = (page - 1) * PARTNERS_PER_PAGE
  const visiblePartners = matchingPartners.slice(pageStart, pageStart + PARTNERS_PER_PAGE)

  function changePage(nextPage: number) {
    setPage(nextPage)
    resultsRef.current?.focus({ preventScroll: true })
    resultsRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <InnerPageHero
        title="Partners & Institutional Relations"
        subtitle="AASU collaborates with governments, the African Union, universities, regional bodies and international partners to advance African education and youth leadership."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About AASU', href: '/about' },
          { label: 'Partners & Institutional Relations' },
        ]}
        images={[
          {
            src: '/images/web/nels-breakout.webp',
            alt: 'International partners collaborating during the NELS 3rd Strategic Partners Meeting in Ghana',
          },
        ]}
      />

      <section className="border-b border-border-subtle bg-surface py-12 lg:py-18">
        <Container>
          <SectionHeading title="Partner Directory" />

          <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_17rem]">
            <div className="relative">
              <label htmlFor="partner-search" className="sr-only">Search partners</label>
              <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                id="partner-search"
                type="search"
                placeholder="Search partners"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setPage(1)
                }}
                className={`${FILTER_CLASS} pl-9`}
              />
            </div>
            <div>
              <label htmlFor="partner-category" className="sr-only">Partner category</label>
              <select
                id="partner-category"
                value={selectedCategory}
                onChange={(event) => {
                  const category = PARTNER_CATEGORIES.find((item) => item === event.target.value)
                  setSelectedCategory(category ?? 'All')
                  setPage(1)
                }}
                className={FILTER_CLASS}
              >
                {PARTNER_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category === 'All' ? 'All categories' : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p ref={resultsRef} tabIndex={-1} className="mt-4 scroll-mt-28 text-sm text-ink-secondary" role="status">
            {matchingPartners.length === 0
              ? 'No partners match your search.'
              : `Showing ${pageStart + 1}–${pageStart + visiblePartners.length} of ${matchingPartners.length} partners`}
          </p>

          {visiblePartners.length > 0 && (
            <ul className="mt-3 grid items-start gap-2 sm:grid-cols-2">
              {visiblePartners.map((partner) => (
                <li key={partner.name}>
                  <PartnerCard partner={partner} />
                </li>
              ))}
            </ul>
          )}

          {pageCount > 1 && (
            <nav aria-label="Partner directory pages" className="mt-4 flex items-center justify-between gap-2 sm:justify-end">
              <Button
                variant="outline"
                type="button"
                disabled={page === 1}
                onClick={() => changePage(page - 1)}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </Button>
              <span className="px-1 text-center text-sm text-ink-secondary">
                {page} / {pageCount}
              </span>
              <Button
                variant="outline"
                type="button"
                disabled={page === pageCount}
                onClick={() => changePage(page + 1)}
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </nav>
          )}
        </Container>
      </section>

      {/* Featured Collaboration Stories */}
      <section className="border-b border-border-subtle bg-surface-alt py-16 lg:py-22">
        <Container>
          <Reveal>
            <SectionHeading
              title="Collaborative Frameworks in Action"
              description="Selected verified initiatives advancing green skills, qualification recognition and student leadership."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {FEATURED_COLLABORATIONS.map((story, idx) => (
              <Reveal key={story.id} delay={idx * 0.06}>
                <AppLink
                  href={story.href}
                  external={story.external}
                  className="group grid overflow-hidden rounded-3xl border border-border-subtle bg-surface-card transition-shadow hover:shadow-md sm:grid-cols-12"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#101114] sm:col-span-5 sm:aspect-auto">
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col justify-between p-6 sm:col-span-7">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-aasu-red">
                        {story.partner}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-aasu-red">
                        {story.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {story.summary}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-ink group-hover:text-aasu-red">
                      <span>Explore Collaboration</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-aasu-red" aria-hidden="true" />
                    </div>
                  </div>
                </AppLink>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Partnership Enquiry CTA */}
      <section className="bg-surface-alt py-16 lg:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-aasu-red p-8 text-aasu-white sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold leading-tight text-aasu-white sm:text-4xl">
                Partner With the All-Africa Students Union
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-aasu-white/90 sm:text-base">
                We welcome institutional cooperation, research collaborations
                and joint programmes that advance African education and youth
                leadership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Button
                href="mailto:info@aasuonline.org?subject=Institutional%20Partnership%20Enquiry%20(AASU)"
                variant="dark"
                size="lg"
                className="bg-aasu-white text-aasu-black hover:bg-neutral-100 dark:bg-aasu-white dark:text-aasu-black dark:hover:bg-neutral-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Partnership Enquiry</span>
              </Button>
              <Button href="mailto:info@aasuonline.org?subject=For%20the%20Office%20of%20the%20Secretary-General" variant="outlineLight" size="lg">
                <span>Office of the Secretary General</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <RelatedPagesNav currentPath="/about/partners" />
    </>
  )
}

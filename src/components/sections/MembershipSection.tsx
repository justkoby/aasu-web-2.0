import { lazy, Suspense, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPinned, Search } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal } from '@/components/ui'
import { AFRICA_REGIONS } from '@/data/homepage'
import type { AfricaRegionId } from '@/types'
import { cn } from '@/lib/utils'

const AfricaGlobe = lazy(() => import('./AfricaGlobe'))
const MOBILE_UNION_PREVIEW = 5

export function MembershipSection() {
  const [activeRegionId, setActiveRegionId] = useState<AfricaRegionId>('west')
  const [unionQuery, setUnionQuery] = useState('')
  // Phones show the first few unions with a "Show all" button instead of a scroll box inside the page
  const [showAllUnions, setShowAllUnions] = useState(false)

  const activeRegion =
    AFRICA_REGIONS.find((r) => r.id === activeRegionId) ?? AFRICA_REGIONS[1]

  const handleSelectRegion = (regionId: AfricaRegionId) => {
    setActiveRegionId(regionId)
    setUnionQuery('')
    setShowAllUnions(false)
  }

  // Below lg the union list sits under the globe, so bring it into view after a tap
  const handleGlobeSelect = (regionId: AfricaRegionId) => {
    handleSelectRegion(regionId)
    if (window.matchMedia('(width < 64rem)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document
        .getElementById('regional-explorer')
        ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  const visibleUnions = useMemo(() => {
    const q = unionQuery.trim().toLowerCase()
    if (!q) return activeRegion.unions
    return activeRegion.unions.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q) ||
        u.membershipType.toLowerCase().includes(q),
    )
  }, [activeRegion, unionQuery])

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="relative overflow-hidden bg-[#101114] py-16 text-aasu-white lg:py-22"
    >
      <Container className="relative z-10">
        {/* Balanced 2-Column Editorial Header (Flush Top & Same Height) */}
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <h2
                id="membership-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-aasu-white sm:text-4xl lg:text-[2.75rem]"
              >
                Across Borders. United in Purpose.
              </h2>
              <p className="font-display text-base font-medium text-neutral-300">
                Africa&apos;s student movement draws its strength from the
                organisations and students who constitute it.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-5 lg:col-span-7">
              <p className="text-base leading-relaxed text-[#B7BBC3]">
                Through its network of national and sub-national student unions,
                AASU connects student representatives across North, West,
                Central, East and Southern Africa. Together, our members
                contribute to common positions, share knowledge, strengthen
                cooperation and advance the collective interests of African
                students.
              </p>
              <Button href="/membership" variant="primary" size="md">
                <span>Explore Our Membership</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Aligned Split Stage: 3D Globe Left + Regional Directory Right */}
        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Column: Dedicated Interactive 3D Africa Globe Stage */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
              <div className="w-full">
                <Suspense
                  fallback={
                    <div className="mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                      <img
                        src="/images/brand/africa-map.svg"
                        alt="Africa regional network map"
                        className="h-44 w-auto opacity-70"
                      />
                    </div>
                  }
                >
                  <AfricaGlobe
                    activeRegionId={activeRegionId}
                    onSelectRegion={handleGlobeSelect}
                  />
                </Suspense>
              </div>
            </div>
          </Reveal>

          {/* Right Column: 5-Region Selector + Verified Member Union Directory */}
          <Reveal delay={0.06} className="min-w-0 lg:col-span-7">
            <div
              id="regional-explorer"
              className="flex h-full scroll-mt-24 flex-col justify-between rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6"
            >
              <div>
                <div
                  role="tablist"
                  aria-label="African Regions"
                  className="-mx-5 flex gap-2 overflow-x-auto border-b border-white/10 px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
                >
                  {AFRICA_REGIONS.map((region) => {
                    const selected = region.id === activeRegionId
                    return (
                      <button
                        key={region.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => handleSelectRegion(region.id)}
                        className={cn(
                          'min-h-11 shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 lg:min-h-0 font-display text-xs font-medium transition-colors cursor-pointer',
                          selected
                            ? 'bg-aasu-red text-aasu-white'
                            : 'border border-white/15 text-neutral-300 hover:border-white/40 hover:text-aasu-white',
                        )}
                      >
                        {region.name}
                      </button>
                    )
                  })}
                </div>

                <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-[#B7BBC3]">
                    {activeRegion.summary}
                  </p>
                  <label className="relative block w-full shrink-0 sm:w-52">
                    <span className="sr-only">
                      Filter verified member unions
                    </span>
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={unionQuery}
                      onChange={(e) => {
                        setUnionQuery(e.target.value)
                        setShowAllUnions(false)
                      }}
                      placeholder="Filter country or union..."
                      className="w-full rounded-full border border-white/15 bg-[#101114]/80 py-2.5 pl-9 pr-3 text-xs text-aasu-white placeholder:text-neutral-500 focus:border-aasu-red focus:outline-none lg:py-1.5"
                    />
                  </label>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeRegion.id}-${unionQuery}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-2 grid divide-y divide-white/10 sm:mt-4 sm:max-h-[320px] sm:grid-cols-2 sm:gap-2.5 sm:divide-y-0 sm:overflow-y-auto sm:pr-1 sm:[scrollbar-color:rgba(255,255,255,0.22)_transparent] sm:[scrollbar-width:thin]"
                  >
                    {visibleUnions.length === 0 ? (
                      <p className="col-span-full py-6 text-center text-sm text-[#B7BBC3]">
                        No verified member unions match &ldquo;{unionQuery}
                        &rdquo;.
                      </p>
                    ) : (
                      visibleUnions.map((union, idx) => (
                        <div
                          key={`${union.country}-${union.name}`}
                          className={cn(
                            'py-3 transition-colors sm:block sm:rounded-xl sm:border sm:border-white/10 sm:bg-[#101114]/60 sm:p-3.5',
                            idx >= MOBILE_UNION_PREVIEW &&
                              !showAllUnions &&
                              !unionQuery &&
                              'hidden',
                          )}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="inline-flex items-center gap-1.5 font-semibold text-neutral-200">
                              <MapPinned
                                className="h-3.5 w-3.5 text-aasu-red"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              {union.country}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                              {union.membershipType}
                            </span>
                          </div>
                          <p className="mt-1.5 font-display text-sm font-semibold leading-snug text-aasu-white">
                            {union.name}
                          </p>
                        </div>
                      ))
                    )}
                  </motion.div>
                </AnimatePresence>

                {!showAllUnions &&
                  !unionQuery &&
                  visibleUnions.length > MOBILE_UNION_PREVIEW && (
                    <button
                      type="button"
                      onClick={() => setShowAllUnions(true)}
                      className="mt-1 min-h-11 w-full rounded-full border border-white/15 font-display text-xs font-medium text-neutral-200 transition-colors hover:border-white/40 hover:text-aasu-white sm:hidden cursor-pointer"
                    >
                      Show all {visibleUnions.length} unions
                    </button>
                  )}
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <span className="text-xs text-[#B7BBC3]">
                  {visibleUnions.length} verified union
                  {visibleUnions.length === 1 ? '' : 's'} in {activeRegion.name}
                </span>
                <Button
                  href="/membership/member-unions"
                  variant="primary"
                  size="sm"
                  className="w-full justify-center sm:w-auto"
                >
                  <span>Find a Member Union</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

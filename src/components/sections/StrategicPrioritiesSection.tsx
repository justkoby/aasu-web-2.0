import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { Button, Reveal } from '@/components/ui'
import { STRATEGIC_PRIORITIES } from '@/data/homepage'
import { AASU_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function StrategicPrioritiesSection() {
  const prefersReducedMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [photoIndex, setPhotoIndex] = useState(0)

  const activePriority =
    STRATEGIC_PRIORITIES[selectedIndex] ?? STRATEGIC_PRIORITIES[0]
  const activePhoto =
    activePriority.photos[photoIndex] ?? activePriority.photos[0]

  const handleSelectPriority = (idx: number) => {
    setSelectedIndex(idx)
    setPhotoIndex(0)
  }

  return (
    <section
      id="priorities"
      aria-labelledby="priorities-heading"
      className="border-b border-border-subtle bg-surface-alt py-16 lg:py-22"
    >
      <Container>
        {/* Balanced 2-Column Editorial Header */}
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="priorities-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Advancing the Issues That Matter to African Students.
              </h2>
              <p className="font-display text-base font-semibold text-ink">
                Our work is guided by seven strategic priorities.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                From access to quality education and student welfare to
                employment, climate action and democratic governance, AASU works
                with its members and partners to advance the interests of
                African students through advocacy, policy engagement,
                partnerships and programmes across the continent.
              </p>
              <Button
                href="/what-we-do/strategic-priorities"
                variant="outline"
                size="sm"
              >
                <span>Explore Our Strategic Priorities</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Mobile & Tablet Horizontal Selector (< lg) */}
        <div
          role="tablist"
          aria-label="AASU Strategic Priorities"
          className="mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden"
        >
          {STRATEGIC_PRIORITIES.map((priority, idx) => {
            const isSelected = idx === selectedIndex
            return (
              <button
                key={priority.number}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectPriority(idx)}
                className={cn(
                  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 lg:min-h-0 font-display text-xs font-medium transition-colors cursor-pointer',
                  isSelected
                    ? 'border-transparent bg-aasu-red text-aasu-white'
                    : 'border-border-subtle bg-surface-card text-ink hover:border-ink/40',
                )}
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aasu-white p-0.5">
                  <img
                    src={priority.iconPath}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="whitespace-nowrap">
                  {priority.number}. {priority.title}
                </span>
              </button>
            )
          })}
        </div>

        {/* Aligned Split Editorial Stage */}
        <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Desktop Selectable List of All 7 Official Priorities */}
          <div
            role="tablist"
            aria-label="AASU Strategic Priorities"
            className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:gap-2"
          >
            {STRATEGIC_PRIORITIES.map((priority, idx) => {
              const isSelected = idx === selectedIndex
              return (
                <button
                  key={priority.number}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectPriority(idx)}
                  className={cn(
                    'group flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition-all duration-200 cursor-pointer',
                    isSelected
                      ? 'border-aasu-red/40 bg-surface-card shadow-xs'
                      : 'border-transparent bg-surface-card/40 hover:border-border-subtle hover:bg-surface-card',
                  )}
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-aasu-white p-1">
                    <img
                      src={priority.iconPath}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-contain"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block font-display text-[11px] font-semibold tracking-[0.14em]',
                        isSelected ? 'text-aasu-red' : 'text-ink-muted',
                      )}
                    >
                      {priority.number}
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 block font-display text-sm font-semibold leading-snug',
                        isSelected
                          ? 'text-aasu-red'
                          : 'text-ink-secondary group-hover:text-ink',
                      )}
                    >
                      {priority.title}
                    </span>
                  </div>

                  <ArrowUpRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-all duration-200',
                      isSelected
                        ? 'text-aasu-red'
                        : 'text-ink-muted opacity-0 group-hover:opacity-100',
                    )}
                    aria-hidden="true"
                  />
                </button>
              )
            })}
          </div>

          {/* Full-Bleed Featured Photograph Stage with Gradient Content Overlay */}
          <div
            role="tabpanel"
            aria-label={activePriority.title}
            className="lg:col-span-7"
          >
            <div className="relative flex min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl border border-border-subtle bg-[#101114] shadow-xs sm:min-h-[490px] lg:h-full">
              {/* Background Crossfade Photograph */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${activePriority.number}-${activePhoto.src}`}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
                    ease: AASU_EASE,
                  }}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </AnimatePresence>

              {/* Top Subtle Scrim for Caption Pill & Thumbnails */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#101114]/70 via-[#101114]/25 to-transparent"
                aria-hidden="true"
              />

              {/* Top Row: Photo Caption Pill + Compact Thumbnail Switcher */}
              <div className="relative z-10 flex items-start justify-between gap-3 p-4 sm:p-5">
                <p className="max-w-[70%] rounded-full bg-[#101114]/65 px-3 py-1.5 text-xs font-medium text-neutral-100 backdrop-blur-xs">
                  {activePhoto.caption}
                </p>

                {activePriority.photos.length > 1 && (
                  <div className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[#101114]/70 p-1 backdrop-blur-xs">
                    {activePriority.photos.map((photo, idx) => {
                      const isCurrent = idx === photoIndex
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setPhotoIndex(idx)}
                          aria-label={`View photo ${idx + 1} for ${activePriority.title}`}
                          aria-pressed={isCurrent}
                          className={cn(
                            'h-9 w-12 overflow-hidden rounded-lg border-2 transition-all cursor-pointer',
                            isCurrent
                              ? 'border-aasu-white opacity-100'
                              : 'border-transparent opacity-65 hover:opacity-100',
                          )}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Bottom Gradient Overlay with Priority Identity, Summary & CTA */}
              <div className="relative z-10 mt-auto bg-gradient-to-t from-[#101114]/95 via-[#101114]/80 to-transparent px-5 pb-6 pt-28 sm:px-7 sm:pb-7">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-aasu-white p-1.5 shadow-xs">
                    <img
                      src={activePriority.iconPath}
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <span className="font-display text-xs font-semibold tracking-[0.14em] text-aasu-red">
                      Priority {activePriority.number}
                    </span>
                    <h3 className="mt-0.5 font-display text-xl font-bold leading-snug text-aasu-white sm:text-2xl">
                      {activePriority.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-200 sm:text-[15px]">
                  {activePriority.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                  <AppLink
                    href={activePriority.futureRoute}
                    className="inline-flex items-center gap-2 font-display text-sm font-semibold text-aasu-white transition-colors hover:text-aasu-red"
                  >
                    <span>Explore {activePriority.title}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-aasu-red"
                      aria-hidden="true"
                    />
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

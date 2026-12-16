import { useCallback, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui'
import { HERO_SLIDES } from '@/data/homepage'
import { AASU_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const AUTO_ADVANCE_MS = 7000

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  // Set by the pause button; unlike hover/focus pausing, it stays until the user presses play.
  const [stopped, setStopped] = useState(false)

  const slideCount = HERO_SLIDES.length
  const activeSlide = HERO_SLIDES[currentIndex] ?? HERO_SLIDES[0]

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slideCount)
  }, [slideCount])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount)
  }, [slideCount])

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="All-Africa Students Union Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative flex items-end overflow-hidden bg-[#101114] text-aasu-white lg:min-h-[90vh]"
    >
      {/* Dynamic Slide Background Photography */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: AASU_EASE }}
          className="absolute inset-x-0 top-0 h-[52svh] lg:inset-0 lg:h-auto"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.imageAlt}
            className="h-full w-full object-cover object-top"
            fetchPriority={currentIndex === 0 ? 'high' : 'auto'}
          />
          {/* Below lg the photo sits in the top half with the text underneath, so it only fades at its bottom edge.
              From lg the text overlays the photo, which adds a side fade. */}
          <div
            className="absolute inset-0 hidden bg-gradient-to-r from-[#101114]/92 via-[#101114]/65 to-[#101114]/25 lg:block"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#101114] via-[#101114]/20 via-30% to-transparent to-60% lg:via-50% lg:to-[#101114]/35"
            aria-hidden="true"
          />
        </motion.div>
      </AnimatePresence>

      {/* Foreground Editorial Content */}
      <Container className="relative z-10 pb-12 pt-[47svh] sm:pb-16 lg:pb-20 lg:pt-36">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
              transition={{ duration: 0.45, ease: AASU_EASE }}
              className="max-w-3xl"
            >
              {activeSlide.variant === 'news' ? (
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-neutral-300">
                  <span className="rounded-full bg-aasu-red px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-aasu-white">
                    {activeSlide.contextLabel}
                  </span>
                  <span>Latest News · {activeSlide.date}</span>
                </p>
              ) : (
                <p className="text-xs font-medium tracking-[0.14em] text-neutral-300">
                  {activeSlide.contextLabel}
                </p>
              )}

              <h1
                className={cn(
                  'mt-4 font-display font-bold tracking-tight text-aasu-white',
                  activeSlide.variant === 'news'
                    ? 'line-clamp-4 text-[28px] leading-[1.15] sm:line-clamp-none sm:text-4xl lg:text-5xl'
                    : 'text-[40px] leading-[1.04] sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem]',
                )}
              >
                {activeSlide.headline}
              </h1>

              <p
                className={cn(
                  'mt-4 max-w-2xl text-base leading-relaxed text-neutral-200 sm:mt-5 sm:text-lg',
                  activeSlide.variant === 'news' && 'line-clamp-2 sm:line-clamp-none',
                )}
              >
                {activeSlide.subheading}
              </p>
              {activeSlide.body && (
                <p className="mt-3 hidden max-w-2xl text-sm leading-relaxed text-neutral-300 sm:block sm:text-base">
                  {activeSlide.body}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-8">
                <Button
                  href={activeSlide.primaryCta.href}
                  variant="primary"
                  size="lg"
                >
                  <span>{activeSlide.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={activeSlide.secondaryCta.href}
                  variant="outlineLight"
                  size="lg"
                  className={activeSlide.variant === 'news' ? 'hidden sm:inline-flex' : undefined}
                >
                  {activeSlide.secondaryCta.label}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Controls & Progress Indicators */}
          <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end">
            <div className="flex items-center">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === currentIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="group flex h-10 items-center px-1 cursor-pointer"
                  >
                    <span
                      className={cn(
                        'relative h-1.5 overflow-hidden rounded-full transition-all duration-300',
                        isActive
                          ? 'w-10 bg-white/30'
                          : 'w-4 bg-white/40 group-hover:bg-white/70',
                      )}
                    >
                      {/* The fill is the slideshow timer: when it completes the next slide shows.
                          It restarts per slide (key), freezes while paused, and is off under reduced motion. */}
                      {isActive && (
                        <span
                          key={currentIndex}
                          className="absolute inset-0 origin-left rounded-full bg-aasu-red"
                          onAnimationEnd={slideCount > 1 ? nextSlide : undefined}
                          style={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  animation: `hero-progress ${AUTO_ADVANCE_MS}ms linear forwards`,
                                  animationPlayState: paused || stopped ? 'paused' : 'running',
                                }
                          }
                        />
                      )}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-2">
              {!prefersReducedMotion && slideCount > 1 && (
                <button
                  type="button"
                  onClick={() => setStopped((s) => !s)}
                  aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
                  aria-pressed={stopped}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#101114]/40 text-aasu-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#101114] cursor-pointer"
                >
                  {stopped ? (
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#101114]/40 text-aasu-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#101114] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#101114]/40 text-aasu-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white hover:text-[#101114] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

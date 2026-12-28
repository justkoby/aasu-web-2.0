import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CalendarDays, Globe2, GraduationCap, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { AnimatedStatCounter } from '@/components/membership/AnimatedStatCounter'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { Button, Reveal, SectionHeading } from '@/components/ui'
import { CONTINENTAL_STATS, GLANCE_SEQUENCE } from '@/data/homepage'
import { AASU_EASE } from '@/lib/motion'

const SEQUENCE_INTERVAL_MS = 6000

const STAT_ICONS: Record<string, LucideIcon> = {
  'African Countries': Globe2,
  'National & Sub-national Member Unions': Users,
  'Students Represented': GraduationCap,
  'Year Established': CalendarDays,
}

export function AtAGlanceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { amount: 0.25 })
  const prefersReducedMotion = useReducedMotion()
  const [photoIndex, setPhotoIndex] = useState(0)

  useEffect(() => {
    if (!isInView || prefersReducedMotion || GLANCE_SEQUENCE.length <= 1) {
      return
    }
    const timer = window.setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % GLANCE_SEQUENCE.length)
    }, SEQUENCE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [isInView, prefersReducedMotion])

  const activePhoto = GLANCE_SEQUENCE[photoIndex] ?? GLANCE_SEQUENCE[0]

  return (
    <section
      ref={sectionRef}
      id="at-a-glance"
      aria-labelledby="at-a-glance-heading"
      className="border-b border-border-subtle bg-surface py-16 lg:py-22"
    >
      <Container>
        {/* Top Tier: Heading + 4-Column Horizontal Stat Strip */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              id="at-a-glance-heading"
              title="One Union. Across Africa."
            />
            <p className="text-[11px] text-ink-muted sm:text-right">
              * Figures subject to final institutional verification.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {CONTINENTAL_STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.label]
              const match = /^(\d+)(.*)$/.exec(stat.value)
              const cardContent = (
                <>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    {Icon ? (
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-aasu-red/10 text-aasu-red transition-colors group-hover:bg-aasu-red group-hover:text-aasu-white">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    ) : (
                      <span />
                    )}
                    {stat.href && (
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aasu-red"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div>
                    <dd className="font-display text-3xl font-bold tracking-tight text-ink tabular-nums transition-colors group-hover:text-aasu-red sm:text-4xl">
                      {match ? (
                        <>
                          <span className="sr-only">{stat.value}</span>
                          <span aria-hidden="true">
                            <AnimatedStatCounter value={Number(match[1])} suffix={match[2]} />
                          </span>
                        </>
                      ) : (
                        <span>{stat.value}</span>
                      )}
                      {stat.needsConfirmation && (
                        <span
                          className="ml-0.5 align-super text-xs font-semibold text-aasu-red"
                          title="Pending final institutional verification"
                        >
                          *
                        </span>
                      )}
                    </dd>
                    <dt className="mt-1 text-xs font-medium text-ink-secondary sm:text-sm">
                      {stat.label}
                    </dt>
                  </div>
                </>
              )

              return stat.href ? (
                <AppLink
                  key={stat.label}
                  href={stat.href}
                  className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-alt p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-aasu-red/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aasu-red"
                >
                  {cardContent}
                </AppLink>
              ) : (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-alt p-5"
                >
                  {cardContent}
                </div>
              )
            })}
          </dl>
        </Reveal>

        {/* Bottom Tier: Balanced 2-Column Narrative + 3-Image Storytelling Sequence */}
        <div className="mt-10 grid items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.04} className="lg:col-span-6">
            <h3 className="font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-[1.75rem]">
              More Than Five Decades of African Student Solidarity.
            </h3>
            <div className="mt-4 space-y-3.5 text-base leading-relaxed text-ink-secondary">
              <p>
                Founded in 1972 in Kumasi, Ghana, the All-Africa Students Union
                emerged at a time when African students were deeply involved in
                the struggles for liberation, justice and continental unity.
              </p>
              <p>
                Today, AASU is the continental representative organisation of
                African students, bringing together national and sub-national
                student unions across Africa. As an autonomous, democratic and
                student-led institution, the Union advocates for students&apos;
                rights, engages in education policy and promotes student
                participation in the political, social and economic development
                of Africa.
              </p>
              <p>
                Our history is rooted in the belief that students have an
                important place in shaping the societies in which they live.
                That conviction continues to guide our work.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/about/who-we-are" variant="dark" size="md">
                <span>Get to Know AASU</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/about/history-legacy" variant="outline" size="md">
                Our History &amp; Legacy
              </Button>
            </div>
          </Reveal>

          {/* Right: Curated 3-Image Storytelling Crossfade Sequence */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-3xl border border-border-subtle bg-[#101114]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101114]">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.85,
                      ease: AASU_EASE,
                    }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                </AnimatePresence>
              </div>

              <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[#101114]/92 via-[#101114]/60 to-transparent px-5 pb-3.5 pt-16 text-xs text-neutral-200">
                <div>
                  <span className="font-medium text-aasu-white">
                    {activePhoto.caption}
                  </span>
                  <span className="mx-2 text-white/50" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-neutral-300">{activePhoto.period}</span>
                </div>

                {/* Subtle sequence indicator dots */}
                <div
                  className="flex items-center gap-1.5"
                  aria-label="Story sequence position"
                >
                  {GLANCE_SEQUENCE.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`View photo ${idx + 1}: ${item.caption}`}
                      aria-current={idx === photoIndex ? 'true' : undefined}
                      className="group flex h-10 min-w-8 items-center justify-center cursor-pointer"
                    >
                      <span
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === photoIndex
                            ? 'w-5 bg-aasu-red'
                            : 'w-1.5 bg-white/45 group-hover:bg-white/80'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

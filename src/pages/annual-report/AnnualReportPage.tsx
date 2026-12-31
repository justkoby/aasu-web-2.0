import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronDown, Download, Handshake, Megaphone, MessagesSquare, Sprout, Users } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AnimatedStatCounter } from '@/components/membership/AnimatedStatCounter'
import { Button, Reveal, SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import {
  AT_A_GLANCE,
  CONCLUSION,
  EXECUTIVE_ENGAGEMENTS,
  EXECUTIVE_SUMMARY,
  FOREWORD,
  REPORT_COVER,
  REPORT_DOWNLOADS,
  REPORT_HIGHLIGHTS,
  REPORT_OBJECTIVES,
  REPORT_PARTNERSHIPS,
  REPORT_PATH,
  REPORT_PDF,
  REPORT_UNITS,
  engagementsFor,
  reportImage,
  type ReportStat,
} from '@/data/annualReport'
import { usePageMeta } from '@/hooks/usePageMeta'
import { AASU_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const NAV = [
  ['foreword', 'Foreword'],
  ['highlights', 'Highlights'],
  ['about', 'About AASU'],
  ['objectives', 'Objectives'],
  ['units', 'Working units'],
  ['executive', 'Executive engagements'],
  ['partnerships', 'Partnerships'],
  ['conclusion', 'Looking ahead'],
  ['downloads', 'Downloads'],
]

const QUOTE =
  'Students must be recognised not simply as recipients of educational reforms, but as partners in their design, implementation and accountability.'

const OBJECTIVE_ICONS = [Megaphone, MessagesSquare, Users, Sprout, Handshake]

function Stat({ stat, className }: { stat: ReportStat; className?: string }) {
  return (
    <span className={cn('block font-display font-semibold tracking-tight tabular-nums', className)}>
      {stat.prefix}
      <AnimatedStatCounter value={stat.value} suffix={stat.suffix} grouped />
    </span>
  )
}

function ReadMore({ label, paragraphs }: { label: string; paragraphs: string[] }) {
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-3 font-display text-sm font-semibold [&::-webkit-details-marker]:hidden">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-aasu-red text-white">
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </span>
        {label}
      </summary>
      <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed opacity-90">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </details>
  )
}

function QuoteWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.3, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

/** Quote whose words light up as it scrolls into view. */
function ScrollQuote() {
  const ref = useRef<HTMLQuoteElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = QUOTE.split(' ')
  return (
    <blockquote ref={ref} className="font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.6rem] lg:leading-[1.2]">
      {reduced
        ? QUOTE
        : words.map((w, i) => (
            <QuoteWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
    </blockquote>
  )
}

function Hero() {
  const reduced = useReducedMotion()
  const mask = 'url(/images/brand/africa-map.svg) center / contain no-repeat'
  return (
    <section className="overflow-hidden bg-[#f6dfdd] pb-12 pt-28 dark:bg-surface lg:pb-16 lg:pt-32">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: AASU_EASE }}
          className="order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none"
        >
          <img
            src={reportImage('cover-photo')}
            alt="Pupils and AASU team members holding donated books at the Tadzewu library, seen through the shape of Africa"
            className="mx-auto aspect-[958/1014] max-h-[74vh] object-cover object-[50%_72%]"
            style={{ mask, WebkitMask: mask }}
            fetchPriority="high"
          />
        </motion.div>
        <div className="order-1 lg:order-2">
          <p className="font-display text-[5.5rem] font-extrabold leading-[0.85] tracking-tight text-aasu-red sm:text-[8rem]">
            <span className="text-transparent [-webkit-text-stroke:2px_var(--color-aasu-red)]">20</span>26
          </p>
          <p className="mt-3 font-display text-2xl font-medium text-ink sm:text-3xl">
            Annual <strong className="font-bold">Report</strong>
          </p>
          <h1 className="mt-8 max-w-xl font-display text-3xl font-bold leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
            Students Leading CESA 2026–2035
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-secondary">
            Sustainable, resilient and innovative education for Africa’s future.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={REPORT_PDF} size="lg">
              <Download className="h-4 w-4" aria-hidden="true" /> Download report (PDF, 8 MB)
            </Button>
            <a href="#units" className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3.5 font-display text-sm font-semibold text-ink hover:border-ink sm:text-base">
              Explore the year
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Highlights() {
  const [active, setActive] = useState(0)
  const { stats, note } = REPORT_HIGHLIGHTS[active]
  const [lead, ...rest] = stats
  return (
    <section id="highlights" className="scroll-mt-28 bg-[#fbeceb] py-16 text-[#121212] lg:py-24 dark:bg-[#2a1716] dark:text-white">
      <Container>
        <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-[2.5rem]">2026 highlights</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
          <div className="flex gap-6 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-0">
            {REPORT_HIGHLIGHTS.map((h, i) => (
              <button
                key={h.label}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  'shrink-0 cursor-pointer border-b-2 py-3.5 text-left font-display text-sm font-semibold transition-colors sm:text-base',
                  i === active ? 'border-aasu-red text-aasu-red-dark dark:text-white' : 'border-transparent opacity-75 hover:opacity-100',
                )}
              >
                {h.label}
              </button>
            ))}
          </div>
          <div key={active}>
            <div className="flex flex-col gap-3 border-b border-current/15 pb-8 sm:flex-row sm:items-end sm:gap-6">
              <Stat stat={lead} className="text-6xl text-aasu-red-dark sm:text-7xl lg:text-8xl dark:text-[#ff8f88]" />
              <p className="max-w-60 text-base sm:pb-2">{lead.label}</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8">
              {rest.map((s) => (
                <div key={s.label}>
                  <Stat stat={s} className="text-3xl text-aasu-red-dark sm:text-5xl dark:text-[#ff8f88]" />
                  <p className="mt-2 max-w-72 text-sm leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
            {note && <p className="mt-8 text-sm opacity-80">{note}</p>}
          </div>
        </div>
      </Container>
    </section>
  )
}

function Units() {
  const [active, setActive] = useState(0)
  return (
    <section id="units" className="scroll-mt-28 bg-surface pt-16 lg:pt-24">
      <Container>
        <SectionHeading
          title="Seven units, one student movement"
          description="AASU’s programmes run through seven working units that combine continental policy engagement with practical work in schools and communities."
        />
      </Container>
      <div className="mt-10 flex flex-col lg:h-[620px] lg:flex-row">
        {REPORT_UNITS.map((unit, i) => {
          const open = i === active
          return (
            <article
              key={unit.slug}
              style={{ backgroundColor: unit.color }}
              className={cn(
                'relative flex min-w-0 flex-col overflow-hidden text-white transition-[flex-grow] duration-500 lg:flex-row lg:basis-[76px]',
                open ? 'lg:grow' : 'lg:grow-0',
              )}
            >
              <h3 className="shrink-0 lg:w-[76px]">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`unit-panel-${unit.number}`}
                  onClick={() => setActive(i)}
                  className="flex h-full w-full cursor-pointer items-center gap-4 border-white/20 px-4 py-5 text-left font-display text-base font-semibold hover:bg-white/10 focus-visible:outline-white! focus-visible:-outline-offset-4! sm:px-6 lg:flex-col lg:border-l lg:px-0 lg:py-7"
                >
                  <span className="text-lg opacity-80">{unit.number}</span>
                  <span className="lg:rotate-180 lg:whitespace-nowrap lg:text-[15px] lg:[writing-mode:vertical-rl] lg:[text-orientation:sideways]">{unit.title}</span>
                </button>
              </h3>
              <div id={`unit-panel-${unit.number}`} hidden={!open} className="min-w-0 flex-1">
                <div className="grid h-full lg:min-w-[560px] lg:grid-cols-[1.25fr_1fr]">
                  <div className="flex flex-col px-4 pb-8 pt-2 sm:px-6 lg:px-8 lg:py-10">
                    <p className="font-display text-3xl font-semibold leading-[1.1] xl:text-4xl">{unit.headline}</p>
                    <dl className="mt-8 space-y-5">
                      {unit.stats.map((s) => (
                        <div key={s.label} className="flex flex-col-reverse">
                          <dt className="mt-1 text-sm text-white/90">{s.label}</dt>
                          <dd><Stat stat={s} className="text-4xl" /></dd>
                        </div>
                      ))}
                    </dl>
                    <AppLink
                      href={`${REPORT_PATH}/${unit.slug}`}
                      className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-white px-5 py-3 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! lg:mt-auto"
                    >
                      {engagementsFor(unit).length === 1 ? 'Read the activity' : `Read all ${engagementsFor(unit).length} activities`}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </AppLink>
                  </div>
                  <img src={reportImage(unit.image)} alt="" loading="lazy" className="h-72 w-full object-cover sm:h-96 lg:h-[620px]" />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ExecutiveEngagements() {
  const track = useRef<HTMLUListElement>(null)
  const move = (dir: number) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <section id="executive" className="scroll-mt-28 bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading
          title="Executive engagements"
          description="AASU executives advanced the Union’s representative mandate through diplomatic engagement, policy advocacy, institutional partnerships and regional student leadership."
          action={
            <div className="flex gap-2">
              {([[-1, 'Previous engagements', ArrowLeft], [1, 'Next engagements', ArrowRight]] as const).map(([dir, label, Icon]) => (
                <button key={label} type="button" aria-label={label} onClick={() => move(dir)} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-border-subtle text-ink hover:border-ink">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </button>
              ))}
            </div>
          }
        />
        <ul ref={track} tabIndex={0} aria-label="Executive engagements, scrollable" className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none]">
          {EXECUTIVE_ENGAGEMENTS.map((e) => (
            <li key={e.title} className="w-[82%] shrink-0 snap-start sm:w-[340px]">
              {e.image && <img src={reportImage(e.image)} alt="" loading="lazy" className="aspect-[3/2] w-full rounded-2xl bg-surface-alt object-cover object-top" />}
              <p className="mt-4 text-sm text-ink-secondary">
                <span className="font-semibold text-aasu-red dark:text-[#ff8f88]">{e.date}</span>, {e.place}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-ink">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{e.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function AnnualReportPage() {
  usePageMeta(
    'Annual Report 2026',
    'AASU’s 2026 Annual Report: how seven programme units advanced student voice, skills, climate action and inclusion in the first year of CESA 2026–2035.',
  )

  return (
    <>
      <Hero />

      <nav aria-label="Report sections" className="sticky top-16 z-30 border-y border-border-subtle bg-surface/95 backdrop-blur-md">
        <Container className="flex gap-6 overflow-x-auto [scrollbar-width:none]">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 py-3.5 font-display text-sm font-medium text-ink-secondary hover:text-aasu-red focus-visible:-outline-offset-2!">
              {label}
            </a>
          ))}
        </Container>
      </nav>

      {/* Foreword */}
      <section id="foreword" className="scroll-mt-28 bg-[#6b0c13] text-white">
        <Container className="grid gap-10 py-14 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24">
          <figure>
            <img src={reportImage('secretary-general')} alt="Divine Edem Kwadzodeh, Secretary-General of AASU" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover object-top" />
            <figcaption className="mt-4">
              <span className="block font-display text-lg font-semibold">Divine Edem Kwadzodeh</span>
              <span className="text-sm text-white/80">Secretary-General, All-Africa Students Union</span>
            </figcaption>
          </figure>
          <div className="flex flex-col justify-center">
            <h2 className="mb-6 font-display text-lg font-medium text-white/85">Foreword from the Secretary-General</h2>
            <ScrollQuote />
            <p className="mb-8 mt-8 max-w-prose text-base leading-relaxed text-white/90">{FOREWORD[0]}</p>
            <ReadMore label="Read the full foreword" paragraphs={FOREWORD.slice(1)} />
          </div>
        </Container>
      </section>

      <Highlights />

      {/* About & at a glance */}
      <section id="about" className="scroll-mt-28 bg-surface lg:grid lg:grid-cols-2">
        <div className="px-4 py-16 sm:px-6 lg:py-24 lg:pl-8 lg:pr-16 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <SectionHeading title="The continental voice of Africa’s students" />
          <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed text-ink-secondary">
            <p>
              The All-Africa Students Union is the continental umbrella organisation representing students from basic
              education to higher learning institutions across Africa and the diaspora. It is autonomous, democratic and
              student-led.
            </p>
            <p>
              The Union delivers its mandate through four complementary approaches: advocacy, capacity development,
              networking and partnerships.
            </p>
          </div>
          <div className="mt-8 text-ink">
            <ReadMore label="Read the executive summary" paragraphs={EXECUTIVE_SUMMARY} />
          </div>
        </div>
        <div className="bg-aasu-red-dark px-4 py-16 text-white sm:px-6 lg:px-16 lg:py-24">
          <h3 className="font-display text-xl font-semibold">AASU at a glance</h3>
          <dl className="mt-6 divide-y divide-white/25">
            {AT_A_GLANCE.map((s) => (
              <div key={s.label} className="flex flex-col-reverse py-5">
                <dt className="mt-1 text-sm">{s.label}</dt>
                <dd><Stat stat={s} className="text-4xl sm:text-5xl" /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Inauguration */}
      <section className="relative isolate overflow-hidden bg-[#101114] text-white">
        <img src={reportImage('inauguration')} alt="AASU’s incoming Executive Committee on stage at the inauguration ceremony in Accra" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_35%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/55 to-black/10" aria-hidden="true" />
        <Container className="pb-12 pt-72 lg:pb-16 lg:pt-[26rem]">
          <Reveal className="max-w-3xl">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">A new Executive Committee for 2026–2029</h2>
            <p className="mt-4 text-base leading-relaxed text-white/90">
              On 30 January 2026, AASU held its Handing-Over, Inauguration and Honours Ceremony at the Ministry of
              Foreign Affairs in Accra, under the patronage of President John Dramani Mahama. More than 500 participants
              attended as the administration led by President Osisiogu Osikenyi Enyinnaya and Secretary-General Divine
              Edem Kwadzodeh assumed responsibility for the Union’s mandate.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Objectives */}
      <section id="objectives" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <SectionHeading title="What we set out to do" description="Five strategic objectives guided the Union’s work under the 2026 theme." />
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {REPORT_OBJECTIVES.map(({ title, text }, i) => {
              const Icon = OBJECTIVE_ICONS[i]
              return (
                <li key={title}>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-aasu-red text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{text}</p>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      <Units />
      <ExecutiveEngagements />

      {/* Partnerships & Member Unions */}
      <section id="partnerships" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <SectionHeading title="Partnerships" description="In 2026 the Union deepened dialogue with education stakeholders and developed cooperation frameworks in academic freedom and climate literacy." />
          <ul className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
            {REPORT_PARTNERSHIPS.map((p) => (
              <li key={p.name} className="grid gap-3 py-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-ink">{p.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-aasu-red dark:text-[#ff8f88]">{p.status}</p>
                </div>
                <p className="max-w-prose text-base leading-relaxed text-ink-secondary">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-8 rounded-3xl bg-[#101114] p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Listening to our Member Unions</h3>
              <p className="mt-4 leading-relaxed text-white/85">
                On 9 September 2026, a virtual engagement brought together representatives from all five African
                sub-regions as part of a new quarterly consultation platform. It closed with ten agreed action points,
                and a commitment to interpretation and meeting reports in English, French and Portuguese.
              </p>
            </div>
            <div>
              <h4 className="font-display font-semibold">What Member Unions raised</h4>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {['Victimisation of student leaders', 'Restrictions on student union activities', 'Rising educational and living costs', 'Inadequate educational infrastructure', 'Graduate unemployment', 'Limited student participation in governance'].map((t) => (
                  <li key={t} className="border-t border-white/20 py-3 text-sm">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Conclusion */}
      <section id="conclusion" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img src={reportImage('library')} alt="The community library commissioned at Tadzewu during the AASU Inspire Tour" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">Judged by whether students have a greater say</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-secondary">
              {CONCLUSION.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Downloads */}
      <section id="downloads" className="scroll-mt-28 bg-[#fbeceb] py-16 text-[#121212] lg:py-24 dark:bg-[#2a1716] dark:text-white">
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px_2fr] lg:gap-14">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Download centre</h2>
          <AppLink href={REPORT_PDF} className="group block max-w-[280px]">
            <img src={REPORT_COVER} alt="Cover of the AASU 2026 Annual Report" loading="lazy" className="w-full shadow-xl" />
            <span className="mt-5 flex items-center justify-between gap-4 font-display font-bold">
              Annual Report 2026
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-aasu-red text-white group-hover:bg-aasu-red-dark"><Download className="h-4 w-4" aria-hidden="true" /></span>
            </span>
          </AppLink>
          <ul className="grid content-start gap-x-10 sm:grid-cols-2">
            {REPORT_DOWNLOADS.map((d) => (
              <li key={d.href} className="border-b border-current/15">
                <AppLink href={d.href} className="flex items-center justify-between gap-4 py-4 text-sm font-medium hover:underline">
                  {d.title}
                  <Download className="h-4 w-4 shrink-0 text-aasu-red dark:text-[#ff8f88]" aria-hidden="true" />
                </AppLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}

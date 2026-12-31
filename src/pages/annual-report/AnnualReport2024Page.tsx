import { useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Download, Drum, Globe, GraduationCap, HeartHandshake, Leaf, Lightbulb, Megaphone, Plane, Share2, Users, Vote } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import {
  EXECUTIVE_SUMMARY,
  FOREWORD,
  GLOBAL_ENGAGEMENTS,
  GLOBAL_PATH,
  LANDMARKS,
  REPORT_2024,
  REPORT_DOWNLOADS,
  STATEMENTS,
  WORKING_GROUPS,
  YEAR_IN_NUMBERS,
} from '@/data/annualReport2024'
import { usePageMeta } from '@/hooks/usePageMeta'
import { cn } from '@/lib/utils'
import { CardCarousel, ReadMore, SectionNav, Stat } from './shared'

const { path, pdf, engagements, image } = REPORT_2024

const NAV = [
  ['foreword', 'Foreword'],
  ['summary', 'Executive summary'],
  ['numbers', 'The year in numbers'],
  ['landmarks', 'Landmark moments'],
  ['groups', 'Working groups'],
  ['voice', 'Our voice'],
  ['global', 'Global stage'],
  ['statements', 'Statements'],
  ['downloads', 'Downloads'],
]

// In the order of WORKING_GROUPS
const GROUP_ICONS = [GraduationCap, Leaf, HeartHandshake, Lightbulb, Vote, Drum, Plane]

const VOICE = [
  { icon: Megaphone, title: '30 press releases', text: '14 on advocacy, 10 in solidarity and 6 celebrating milestones, including responses to the crises in Sudan and Kenya.' },
  { icon: Share2, title: '847,867 people reached', text: 'Combined reach on Facebook, Instagram and Twitter/X, up 71.68% on the year before.' },
  { icon: Users, title: '14,945 followers', text: 'Across the three platforms, up 6.95%, with Instagram growing fastest.' },
  { icon: Globe, title: '75 member unions', text: 'National and sub-regional student unions at the close of 2024, representing 170 million students in Africa and the diaspora.' },
]

/** Circular photo inside a thin ring, the shape this report is built around. */
function RingPhoto({ name, alt = '', className, position }: { name: string; alt?: string; className?: string; position?: string }) {
  return (
    <div className={cn('aspect-square rounded-full border border-current/30 p-[5%]', className)}>
      <img src={image(name)} alt={alt} loading="lazy" className="h-full w-full rounded-full object-cover" style={{ objectPosition: position }} />
    </div>
  )
}

function Hero() {
  return (
    <section className="overflow-hidden bg-surface pb-12 pt-28 lg:pb-16 lg:pt-32">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="relative order-2 mx-auto aspect-square w-full max-w-[600px] text-aasu-red lg:order-1">
          <div className="absolute -inset-[14%] rounded-full border border-current/15" aria-hidden="true" />
          <div className="absolute inset-[4%] rounded-full border border-current/40" aria-hidden="true" />
          <img src={image('cover')} alt="" className="absolute left-[14%] top-[13%] w-[44%] rounded-full object-cover" style={{ aspectRatio: 1, objectPosition: '50% 45%' }} />
          <img src={image('green-pupils')} alt="Pupils holding tree-planting placards" className="absolute right-[10%] top-[22%] w-[40%] rounded-full object-cover" style={{ aspectRatio: 1, objectPosition: '50% 30%' }} />
          <img src={image('pupils')} alt="Two pupils smiling in class" fetchPriority="high" className="absolute bottom-[10%] left-[24%] w-[54%] rounded-full border-8 border-surface object-cover" style={{ aspectRatio: 1, objectPosition: '50% 55%' }} />
          {WORKING_GROUPS.map((g, i) => {
            const Icon = GROUP_ICONS[i]
            const angle = ((i / WORKING_GROUPS.length) * 360 - 90) * (Math.PI / 180)
            return (
              <AppLink
                key={g.slug}
                href={`${path}/${g.slug}`}
                aria-label={g.title}
                title={g.title}
                className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-surface text-white transition-transform hover:scale-110 sm:h-14 sm:w-14"
                style={{ left: `${50 + 46 * Math.cos(angle)}%`, top: `${50 + 46 * Math.sin(angle)}%`, backgroundColor: g.color }}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </AppLink>
            )
          })}
        </div>
        <div className="relative order-1 lg:order-2">
          <p className="font-display text-xl font-medium text-ink sm:text-2xl">Annual Report <strong className="font-bold">2024</strong></p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] text-aasu-red-dark sm:text-5xl lg:text-6xl dark:text-[#ff8f88]">Partnerships to Transform Education in Africa</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-secondary">
            Spotlight on students’ agency to drive the Continental Education Strategy for Africa (CESA).
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={pdf} size="lg">
              <Download className="h-4 w-4" aria-hidden="true" /> Download report (PDF, 15 MB)
            </Button>
            <a href="#groups" className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3.5 font-display text-sm font-semibold text-ink hover:border-ink sm:text-base">
              Explore the year
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Message({ id, photo, alt, position, className, children }: { id: string; photo: string; alt: string; position?: string; className: string; children: ReactNode }) {
  return (
    <section id={id} className={cn('scroll-mt-28 overflow-hidden py-14 lg:py-20', className)}>
      <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
        <RingPhoto name={photo} alt={alt} position={position} className="w-64 md:w-full" />
        <div>{children}</div>
      </Container>
    </section>
  )
}

function Landmarks() {
  const [active, setActive] = useState(0)
  const item = LANDMARKS[active]
  const step = (dir: number) => setActive((active + dir + LANDMARKS.length) % LANDMARKS.length)
  return (
    <section id="landmarks" className="scroll-mt-28 bg-[#fbdcd9] py-16 text-[#121212] lg:py-24 dark:bg-[#3a1a18] dark:text-white">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Landmark moments</h2>
          <div className="flex items-center gap-3">
            <span className="mr-2 text-sm tabular-nums">{active + 1} of {LANDMARKS.length}</span>
            {([[-1, 'Previous moment', ArrowLeft], [1, 'Next moment', ArrowRight]] as const).map(([dir, label, Icon]) => (
              <button key={label} type="button" aria-label={label} onClick={() => step(dir)} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-aasu-red-dark text-white hover:bg-aasu-red">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="mt-10 grid items-center gap-10 md:min-h-[400px] md:grid-cols-[minmax(0,400px)_1fr] lg:gap-20">
          <RingPhoto name={item.image} className="w-72 md:w-full" />
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight sm:text-4xl">{item.title}</h3>
            <p className="mb-8 mt-5 max-w-prose text-lg leading-relaxed">{item.text}</p>
            {item.href ? (
              <AppLink href={`${path}/${item.href}`} className="inline-flex items-center gap-3 rounded-full bg-aasu-red-dark px-5 py-3 font-display text-sm font-semibold text-white hover:bg-aasu-red">
                Read more <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
            ) : (
              <ReadMore key={item.title} label="Read more" paragraphs={item.more ?? []} />
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export function AnnualReport2024Page() {
  usePageMeta(
    'Annual Report 2024',
    'AASU’s 2024 Annual Report: partnerships to transform education in Africa, with the work of seven working groups and 19 global policy engagements.',
  )

  return (
    <>
      <Hero />
      <SectionNav items={NAV} />

      <Message id="foreword" photo="secretary-general" alt="Peter Kwasi Kodjie, Secretary General of AASU in 2024" position="50% 12%" className="bg-surface-alt text-aasu-red dark:text-[#ff8f88]">
        <h2 className="font-display text-lg font-medium text-ink-secondary">Foreword from the Secretary General</h2>
        <blockquote className="mt-4 max-w-3xl font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
          It is with immense pride and purpose that we champion the rights, aspirations, and potential of Africa’s youth.
        </blockquote>
        <p className="mt-6 font-display text-lg font-semibold text-ink">Peter Kwasi Kodjie</p>
        <p className="mb-8 text-sm text-ink-secondary">Secretary General, All-Africa Students Union</p>
        <div className="text-ink">
          <ReadMore label="Read the foreword" paragraphs={FOREWORD} />
        </div>
      </Message>

      <Message id="summary" photo="group-education" alt="A pupil writing in class" position="50% 40%" className="bg-[#2a1238] text-white">
        <h2 className="font-display text-2xl font-bold leading-tight sm:text-4xl">Executive summary</h2>
        <p className="mb-8 mt-5 max-w-prose text-lg leading-relaxed text-white/90">
          In the African Union’s Year of Education, AASU championed student rights, empowered young people and advanced
          policy on education, democracy, gender equality, climate action, migration and youth mobility.
        </p>
        <ReadMore label="Read the executive summary" paragraphs={EXECUTIVE_SUMMARY} />
      </Message>

      {/* Year in numbers */}
      <section id="numbers" className="relative scroll-mt-28 overflow-hidden bg-aasu-red-dark py-16 text-white lg:py-24">
        <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/15" aria-hidden="true" />
        <div className="absolute -left-20 -top-20 h-[24rem] w-[24rem] rounded-full border border-white/15" aria-hidden="true" />
        <Container className="relative">
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold leading-tight sm:text-4xl">The year in numbers</h2>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
            {YEAR_IN_NUMBERS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end border-b border-white/40 pb-5 text-center">
                <dt className="mt-2 text-sm leading-snug">{s.label}</dt>
                <dd><Stat stat={s} className="text-3xl sm:text-4xl" /></dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Landmarks />

      {/* Working groups */}
      <section id="groups" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container>
          <CardCarousel title="Working groups" label="working groups" description="Seven working groups turned AASU’s mandate into 36 activities during 2024.">
            {WORKING_GROUPS.map((g, i) => {
              const Icon = GROUP_ICONS[i]
              const count = engagements.filter((e) => e.num.startsWith(`${g.number}.`)).length
              return (
                <li key={g.slug} style={{ '--c': g.color } as CSSProperties} className="grid w-[88%] shrink-0 snap-start items-center gap-8 bg-[color-mix(in_srgb,var(--c)_10%,white)] p-6 text-[#121212] sm:p-10 lg:w-[82%] lg:grid-cols-[1fr_minmax(0,380px)] lg:gap-12 dark:bg-[color-mix(in_srgb,var(--c)_45%,#101114)] dark:text-white">
                  <div className="order-2 flex h-full flex-col justify-center lg:order-1">
                    <h3 className="font-display text-lg font-medium">{g.title}</h3>
                    <p className="mt-2 font-display text-2xl font-bold leading-tight text-(--c) sm:text-3xl dark:text-white">{g.headline}</p>
                    <p className="mt-4 max-w-prose text-base leading-relaxed">{g.intro}</p>
                    <AppLink href={`${path}/${g.slug}`} className="mt-8 inline-flex items-center gap-3 self-start rounded-full bg-(--c) px-5 py-3 font-display text-sm font-semibold text-white hover:opacity-85 dark:bg-white dark:text-[#121212]">
                      Read all {count} activities <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </AppLink>
                  </div>
                  <div className="relative order-1 w-60 text-(--c) lg:order-2 lg:w-full dark:text-white">
                    <RingPhoto name={g.image} position="50% 35%" />
                    <span className="absolute left-[6%] top-[6%] grid h-12 w-12 place-items-center rounded-full bg-(--c) text-white" aria-hidden="true">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                </li>
              )
            })}
          </CardCarousel>
        </Container>
      </section>

      {/* Our voice */}
      <section id="voice" className="scroll-mt-28 bg-[#6b0c13] py-16 text-white lg:py-24">
        <Container>
          <h2 className="text-center font-display text-3xl font-bold leading-tight sm:text-4xl">Making the student voice heard</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-x-20">
            {VOICE.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-5 sm:gap-7">
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border-2 border-dotted border-white/80 sm:h-28 sm:w-28" aria-hidden="true">
                  <Icon className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{title}</h3>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-white/90">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Global stage */}
      <section id="global" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container>
          <CardCarousel title="Influencing policy on a global stage" label="engagements" description="Nineteen conferences, reviews and dialogues where AASU spoke for African students.">
            {GLOBAL_ENGAGEMENTS.map((e) => (
              <li key={e.num} className="flex w-[250px] shrink-0 snap-start flex-col border-b-2 border-aasu-red bg-surface-alt p-5 sm:w-[290px] sm:p-6">
                <RingPhoto name={e.images[0][0]} className="w-32 text-aasu-red" />
                <h3 className="mb-6 mt-6 font-display text-lg font-bold leading-snug text-ink">{e.title}</h3>
                <AppLink href={`${GLOBAL_PATH}#activity-${e.num.replace('.', '-')}`} aria-label={`Read more: ${e.title}`} className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-aasu-red-dark px-4 py-2.5 font-display text-sm font-semibold text-white hover:bg-aasu-red">
                  Read more
                </AppLink>
              </li>
            ))}
          </CardCarousel>
        </Container>
      </section>

      {/* Statements */}
      <section id="statements" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <SectionHeading title="Statements of the year" description="Public statements on solidarity, advocacy and milestones across the continent." />
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {STATEMENTS.map((s) => (
              <li key={s.tag} className="border-t border-border-subtle py-5">
                <p className="text-sm text-ink-secondary"><span className="font-semibold text-aasu-red dark:text-[#ff8f88]">{s.date}</span> ({s.tag})</p>
                <h3 className="mt-1 font-display font-semibold leading-snug text-ink">{s.title}</h3>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Downloads */}
      <section id="downloads" className="scroll-mt-28 bg-[#fbeceb] py-16 text-[#121212] lg:py-24 dark:bg-[#2a1716] dark:text-white">
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px_1fr] lg:gap-14">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Download centre</h2>
          <AppLink href={pdf} className="group block max-w-[280px]">
            <img src="/images/publications/cover-annual-report-2024.webp" alt="Cover of the AASU 2024 Annual Report" loading="lazy" className="w-full shadow-xl" />
            <span className="mt-5 flex items-center justify-between gap-4 font-display font-bold">
              Annual Report 2024
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-aasu-red text-white group-hover:bg-aasu-red-dark"><Download className="h-4 w-4" aria-hidden="true" /></span>
            </span>
          </AppLink>
          <ul className="content-start">
            {REPORT_DOWNLOADS.map((d) => {
              const Icon = d.href.endsWith('.pdf') ? Download : ArrowRight
              return (
                <li key={d.href} className="border-b border-current/15">
                  <AppLink href={d.href} className="flex items-center justify-between gap-4 py-4 text-sm font-medium hover:underline">
                    {d.title}
                    <Icon className="h-4 w-4 shrink-0 text-aasu-red dark:text-[#ff8f88]" aria-hidden="true" />
                  </AppLink>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>
    </>
  )
}

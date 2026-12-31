import { useState } from 'react'
import { ArrowLeft, ArrowRight, Download } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal, SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import {
  AT_A_GLANCE,
  COMMITMENTS,
  CONGRESS,
  CONGRESS_STEPS,
  EXECUTIVE_SUMMARY,
  EXTERNAL_ENGAGEMENTS,
  EXTERNAL_PHOTOS,
  FOREWORD,
  REPORT_2025,
  REPORT_DOWNLOADS,
  STATEMENTS,
  TRIBUTE,
} from '@/data/annualReport2025'
import { usePageMeta } from '@/hooks/usePageMeta'
import { CardCarousel, ReadMore, ScrollQuote, SectionNav, Stat } from './shared'

const { path, pdf, units, engagements, image } = REPORT_2025

const NAV = [
  ['remembering', 'Remembering President Jarsey'],
  ['foreword', 'Foreword'],
  ['commitments', 'Commitments'],
  ['glance', 'At a glance'],
  ['groups', 'Working groups'],
  ['congress', '14th Elective Congress'],
  ['statements', 'Statements'],
  ['external', 'External engagements'],
  ['downloads', 'Downloads'],
]

function Commitments() {
  const [active, setActive] = useState(0)
  const item = COMMITMENTS[active]
  const step = (dir: number) => setActive((active + dir + COMMITMENTS.length) % COMMITMENTS.length)
  return (
    <section id="commitments" className="scroll-mt-28 bg-gradient-to-br from-[#6b0c13] via-[#a5161c] to-[#cb3631] py-16 text-white lg:py-24">
      <Container>
        <div aria-live="polite">
          <h2 className="font-display text-3xl font-medium leading-tight text-white/85 sm:text-4xl">
            {item.lead} <strong className="block text-5xl font-bold text-white sm:text-7xl">{item.strong}</strong>
          </h2>
          <div className="mt-10 grid items-center gap-8 rounded-3xl border border-white/50 p-5 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:p-10">
            <div className="order-2 lg:order-1">
              <p className="max-w-prose text-lg leading-relaxed">{item.text}</p>
              <AppLink href={`${path}/${item.unit}`} className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white!">
                See this work <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
            </div>
            <figure className="order-1 lg:order-2">
              <img src={image(item.image)} alt="" className="aspect-[3/2] w-full rounded-2xl object-cover" loading="lazy" />
              <figcaption className="mt-3 text-sm text-white/85">{item.caption}</figcaption>
            </figure>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <span className="mr-2 text-sm tabular-nums">{active + 1} of {COMMITMENTS.length}</span>
          {([[-1, 'Previous commitment', ArrowLeft], [1, 'Next commitment', ArrowRight]] as const).map(([dir, label, Icon]) => (
            <button key={label} type="button" aria-label={label} onClick={() => step(dir)} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white text-aasu-red-dark hover:bg-white/85 focus-visible:outline-white!">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function AnnualReport2025Page() {
  usePageMeta(
    'Annual Report 2025',
    'AASU’s 2025 Annual Report: how six working groups put students at the heart of CESA 2.0 implementation, and a tribute to the late President Varney Alieu Jarsey.',
  )

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[#101114] text-white">
        <img src={image('cover')} alt="Students and AASU volunteers holding climate and sanitation placards" className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_50%]" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/55 to-black/25" aria-hidden="true" />
        <Container className="pb-14 pt-40 lg:pb-20">
          <p className="font-display text-xl font-medium sm:text-2xl">Annual Report <strong className="font-bold">2025</strong></p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl">Driving Transformative Education</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">Students at the heart of CESA 2.0 implementation.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={pdf} size="lg">
              <Download className="h-4 w-4" aria-hidden="true" /> Download report (PDF, 9 MB)
            </Button>
            <a href="#groups" className="inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 font-display text-sm font-semibold hover:bg-white/10 focus-visible:outline-white! sm:text-base">
              Explore the year
            </a>
          </div>
        </Container>
      </section>

      <SectionNav items={NAV} />

      {/* Tribute */}
      <section id="remembering" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-3xl border border-border-subtle lg:grid-cols-[5fr_7fr]">
            <div className="grid place-items-center bg-[#101114] p-8 lg:p-12">
              <img src={image('president-jarsey')} alt="Framed portrait of the late President Varney Alieu Jarsey" loading="lazy" className="w-full max-w-sm" />
            </div>
            <div className="bg-surface-alt p-6 text-ink sm:p-10 lg:p-14">
              <h2 className="font-display text-lg font-medium text-ink-secondary">Remembering our President</h2>
              <p className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">Varney Alieu Jarsey</p>
              <div className="mb-8 mt-6 max-w-prose space-y-4 text-base leading-relaxed text-ink-secondary">
                {TRIBUTE.slice(0, 2).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ReadMore label="Read the full tribute" paragraphs={TRIBUTE.slice(2)} />
            </div>
          </div>
        </Container>
      </section>

      {/* Foreword */}
      <section id="foreword" className="scroll-mt-28 bg-[#2a1238] text-white lg:grid lg:grid-cols-[5fr_7fr]">
        <figure className="relative h-[28rem] lg:h-auto">
          <img src={image('secretary-general')} alt="Peter Kwasi Kodjie speaking into a microphone" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[60%_15%]" />
        </figure>
        <div className="px-4 py-14 sm:px-6 lg:py-24 lg:pl-16 lg:pr-8 xl:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <h2 className="mb-6 font-display text-lg font-medium text-white/85">Foreword from the Secretary General</h2>
          <ScrollQuote quote="Our work in 2025 demonstrates a critical shift in positioning students not merely as beneficiaries, but as co-creators of policy and active agents of change." />
          <p className="mt-8 font-display text-lg font-semibold">Peter Kwasi Kodjie</p>
          <p className="mb-8 text-sm text-white/80">Secretary General, All-Africa Students Union</p>
          <ReadMore label="Read the foreword" paragraphs={FOREWORD} />
        </div>
      </section>

      <Commitments />

      {/* At a glance */}
      <section id="glance" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">The year at a glance</h2>
            <div className="text-ink">
              <p className="mb-6 max-w-prose text-base leading-relaxed text-ink-secondary">
                AASU worked through governments, international organisations and student bodies to mobilise youth-led
                solutions on digital inclusion, gender equity and skills.
              </p>
              <ReadMore label="Read the executive summary" paragraphs={EXECUTIVE_SUMMARY} />
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {AT_A_GLANCE.map((s) => (
              <div key={s.label} className="flex min-h-44 flex-col justify-between gap-6 rounded-2xl border border-aasu-red/35 p-4 sm:p-6">
                <dt className="text-sm font-medium leading-snug text-ink">{s.label}</dt>
                <dd><Stat stat={s} className="text-2xl text-aasu-red-dark sm:text-4xl dark:text-[#ff8f88]" /></dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Working groups */}
      <section id="groups" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <CardCarousel title="Working groups" label="working groups" description="Six working groups carried the 2025 programme, from research and policy to school outreach.">
            {units.map((u) => {
              const count = engagements.filter((e) => e.num.startsWith(`${u.number}.`)).length
              return (
                <li key={u.slug} style={{ backgroundColor: u.color }} className="grid w-[88%] shrink-0 snap-start overflow-hidden rounded-3xl text-white lg:w-[92%] lg:grid-cols-[2fr_3fr]">
                  <img src={image(u.image)} alt="" loading="lazy" className="h-64 w-full object-cover object-[50%_30%] lg:h-full lg:max-h-[600px]" />
                  <div className="flex flex-col p-6 sm:p-8 lg:min-h-[540px] lg:p-12">
                    <h3 className="font-display text-lg font-medium">{u.title}</h3>
                    <p className="mt-3 max-w-xl font-display text-2xl font-bold leading-tight sm:text-4xl">{u.headline}</p>
                    <dl className="my-8 grid gap-5 sm:grid-cols-3 sm:gap-6">
                      {u.stats.map((s) => (
                        <div key={s.label} className="flex flex-col-reverse justify-end border-t border-white/30 pt-4">
                          <dt className="mt-1 text-sm leading-snug text-white/90">{s.label}</dt>
                          <dd><Stat stat={s} className="text-3xl" /></dd>
                        </div>
                      ))}
                    </dl>
                    <AppLink href={`${path}/${u.slug}`} className="mt-auto inline-flex items-center gap-3 self-start rounded-full bg-white px-5 py-3 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white!">
                      {count === 1 ? 'Read the activity' : `Read all ${count} activities`}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </AppLink>
                  </div>
                </li>
              )
            })}
          </CardCarousel>
        </Container>
      </section>

      {/* Congress */}
      <section id="congress" className="scroll-mt-28 bg-[#6b0c13] py-16 text-white lg:py-24">
        <Container>
          <h2 className="max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">14th Elective Congress: a new leadership, elected online</h2>
          <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
            {CONGRESS_STEPS.map((s) => (
              <li key={s.date} className="border-t-2 border-white/60 pt-5">
                <p className="font-display text-2xl font-semibold">{s.date}</p>
                <h3 className="mt-3 font-display font-semibold">{s.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/90">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <ReadMore label="How the elections were run" paragraphs={CONGRESS} />
          </div>
        </Container>
      </section>

      {/* Statements */}
      <section id="statements" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <div className="self-start lg:sticky lg:top-36">
            <SectionHeading title="A proactive voice for African students" description="Public statements and news coverage from 2025, celebrating leadership, advocating for education and marking moments of loss." />
          </div>
          <ul className="divide-y divide-border-subtle border-y border-border-subtle">
            {STATEMENTS.map((s) => (
              <li key={s.title} className="grid gap-1 py-5 sm:grid-cols-[130px_1fr] sm:gap-6">
                <p className="text-sm font-semibold text-aasu-red dark:text-[#ff8f88]">{s.date}</p>
                <div>
                  <h3 className="font-display font-semibold leading-snug text-ink">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-secondary">{s.tag}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* External engagements */}
      <section id="external" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <SectionHeading title="AASU around the world" description="Officers and staff carried the student voice to workshops, summits and policy dialogues in Africa and beyond." />
          <div className="mt-10 grid grid-cols-2 gap-2 overflow-hidden rounded-3xl lg:grid-cols-4">
            {EXTERNAL_PHOTOS.map((p) => (
              <img key={p.image} src={image(p.image)} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            ))}
          </div>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {EXTERNAL_ENGAGEMENTS.map((e) => (
              <li key={e.title}>
                <p className="text-sm font-semibold text-aasu-red dark:text-[#ff8f88]">{e.where}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-ink">{e.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{e.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Pure Earth MoU */}
      <section className="bg-surface py-16 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <img src={image('mou')} alt="Representatives of Pure Earth Ghana and AASU holding the signed Memorandum of Understanding" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover object-top" />
          <Reveal>
            <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">A new partnership for a toxic-free future</h2>
            <p className="mt-6 max-w-prose text-base leading-relaxed text-ink-secondary">
              On 9 September 2025, AASU and Pure Earth Ghana signed a Memorandum of Understanding on environmental health,
              toxic pollution prevention and youth-led sustainability. It followed a two-week digital campaign that raised
              public awareness of lead pollution and the dangers of toxic exposure.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Downloads */}
      <section id="downloads" className="scroll-mt-28 bg-[#fbeceb] py-16 text-[#121212] lg:py-24 dark:bg-[#2a1716] dark:text-white">
        <Container className="grid gap-10 lg:grid-cols-[1fr_280px_2fr] lg:gap-14">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Download centre</h2>
          <AppLink href={pdf} className="group block max-w-[280px]">
            <img src="/images/publications/cover-annual-report-2025.webp" alt="Cover of the AASU 2025 Annual Report" loading="lazy" className="w-full shadow-xl" />
            <span className="mt-5 flex items-center justify-between gap-4 font-display font-bold">
              Annual Report 2025
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-aasu-red text-white group-hover:bg-aasu-red-dark"><Download className="h-4 w-4" aria-hidden="true" /></span>
            </span>
          </AppLink>
          <ul className="grid content-start gap-x-10 sm:grid-cols-2">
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

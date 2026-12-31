import { useState, type CSSProperties } from 'react'
import { ArrowRight, ChevronDown, Download, MapPin, RotateCcw } from 'lucide-react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { Button, SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import {
  activityId,
  CLOSING_MESSAGE,
  KEY_DATES,
  PRIORITIES_2027,
  PROGRAMME_PATH,
  PROGRAMME_PDF,
  PROGRAMME_THEME,
  PROGRAMME_UNITS,
  THEME_TEXT,
  type ProgrammeActivity,
} from '@/data/annualProgramme2027'
import { usePageMeta } from '@/hooks'
import { cn } from '@/lib/utils'
import { CardCarousel, SectionNav } from './annual-report/shared'

const NAV = [
  ['theme', 'The 2027 theme'],
  ['dates', 'Key dates'],
  ['activities', 'All activities'],
  ['partner', 'Partner with us'],
]

const QUARTERS = [
  ['Q1', 'January to March'],
  ['Q2', 'April to June'],
  ['Q3', 'July to September'],
  ['Q4', 'October to December'],
]
const ACTIVITIES = PROGRAMME_UNITS.flatMap((u) => u.activities)
const PLACES = [...new Set(ACTIVITIES.flatMap((a) => a.places))].sort()

const SELECT = 'mt-1.5 min-h-12 w-full rounded-xl border border-border-subtle bg-surface px-3.5 text-base text-ink focus:border-ink focus:outline-none'

function Activity({ item, linked, quarter }: { item: ProgrammeActivity; linked: boolean; quarter: number }) {
  const facts = [
    ['Format', item.format],
    ['Host', item.host],
    ['Lead', item.lead],
    ['Potential partners', item.partners ?? 'To be confirmed'],
    ['Resources needed', item.needs ?? 'To be confirmed'],
    ['Global and African goals', [item.sdgs && `SDG ${item.sdgs}`, item.agenda && `Agenda 2063 and AU: ${item.agenda}`].filter(Boolean).join('. ')],
  ]
  return (
    <details id={activityId(item.num)} open={linked} className="group scroll-mt-32 border-b border-border-subtle">
      <summary className="flex cursor-pointer list-none items-start gap-4 py-6 sm:gap-6 [&::-webkit-details-marker]:hidden">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-(--c) font-display text-sm font-bold tabular-nums text-white">{item.num}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold leading-snug text-ink group-hover:underline sm:text-xl">{item.title}</span>
          <span className="mt-2 flex items-start gap-2 text-sm text-ink-secondary">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {item.places.join(', ')}
          </span>
          {quarter >= 0 && <span className="mt-2 block text-sm text-ink">{item.plan[quarter].join('. ')}</span>}
        </span>
        <span className="hidden shrink-0 gap-1 pt-2 sm:flex" aria-hidden="true">
          {QUARTERS.map(([q], i) => (
            <span key={q} className={cn('rounded-md px-2 py-1 text-xs font-semibold', item.plan[i].length ? 'bg-(--c) text-white' : 'bg-surface-alt text-ink-muted')}>{q}</span>
          ))}
        </span>
        <ChevronDown className="mt-2 h-5 w-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pb-8 sm:pl-16">
        <p className="max-w-prose text-base leading-relaxed text-ink">{item.aim}</p>
        <ol className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border-subtle bg-border-subtle sm:grid-cols-2 xl:grid-cols-4">
          {QUARTERS.map(([q, months], i) => (
            <li key={q} className="bg-surface-card p-4">
              <p className="font-display text-sm font-bold text-ink">{q} <span className="font-normal text-ink-secondary">{months}</span></p>
              {item.plan[i].length ? (
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink-secondary">
                  {item.plan[i].map((step) => <li key={step}>{step}</li>)}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ink-muted">Nothing planned</p>
              )}
            </li>
          ))}
        </ol>
        <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {facts.map(([label, text]) => text && (
            <div key={label}>
              <dt className="font-display text-sm font-bold text-ink">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-secondary">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-display text-sm font-semibold">
          <AppLink href="/contact/partner" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-(--c) px-5 text-white hover:opacity-85">
            Support this activity <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
          <a href={`${PROGRAMME_PDF}#page=${item.page}`} target="_blank" rel="noopener noreferrer" className="text-ink-secondary hover:text-ink hover:underline">See PDF, page {item.page}</a>
        </div>
      </div>
    </details>
  )
}

function Activities() {
  const [params, setParams] = useSearchParams()
  const { hash } = useLocation()
  const unit = params.get('priority') ?? ''
  const place = params.get('where') ?? ''
  const quarter = QUARTERS.findIndex(([q]) => q === params.get('when'))
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const groups = PROGRAMME_UNITS.filter((u) => !unit || u.slug === unit)
    .map((u) => ({ ...u, activities: u.activities.filter((a) => (!place || a.places.includes(place)) && (quarter < 0 || a.plan[quarter].length > 0)) }))
    .filter((u) => u.activities.length)
  const count = groups.reduce((n, u) => n + u.activities.length, 0)

  return (
    <section id="activities" className="scroll-mt-28 bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading title="All 35 activities" description="Filter by priority area, time of year or location, then open an activity for its plan, partners and needs." />
        <div className="mt-8 grid gap-4 rounded-2xl bg-surface-alt p-5 sm:p-6 md:grid-cols-3">
          <label className="font-display text-sm font-semibold text-ink">
            Priority area
            <select value={unit} onChange={(e) => set('priority', e.target.value)} className={SELECT}>
              <option value="">All seven areas</option>
              {PROGRAMME_UNITS.map((u) => <option key={u.slug} value={u.slug}>{u.title}</option>)}
            </select>
          </label>
          <label className="font-display text-sm font-semibold text-ink">
            When
            <select value={quarter < 0 ? '' : QUARTERS[quarter][0]} onChange={(e) => set('when', e.target.value)} className={SELECT}>
              <option value="">All year</option>
              {QUARTERS.map(([q, months]) => <option key={q} value={q}>{months}</option>)}
            </select>
          </label>
          <label className="font-display text-sm font-semibold text-ink">
            Where
            <select value={place} onChange={(e) => set('where', e.target.value)} className={SELECT}>
              <option value="">Anywhere</option>
              {PLACES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-5 flex min-h-11 flex-wrap items-center gap-x-6 gap-y-2">
          <p role="status" className="text-base text-ink">{count === 0 ? 'No activities match. Try fewer filters.' : `Showing ${count} of ${ACTIVITIES.length} activities`}</p>
          {(unit || place || quarter >= 0) && (
            <button type="button" onClick={() => setParams({}, { replace: true, preventScrollReset: true })} className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-display text-sm font-semibold text-ink underline underline-offset-4 hover:text-aasu-red">
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>

        {groups.map((u) => (
          <section key={u.slug} style={{ '--c': u.color } as CSSProperties} className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-xl bg-(--c) px-5 py-4 text-white sm:px-6">
              <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">{u.title}</h3>
              <AppLink href={`/what-we-do/strategic-priorities/${u.slug}`} className="text-sm font-medium underline underline-offset-4 focus-visible:outline-white!">About this priority</AppLink>
            </div>
            {u.activities.map((a) => <Activity key={a.num} item={a} linked={hash === `#${activityId(a.num)}`} quarter={quarter} />)}
          </section>
        ))}
      </Container>
    </section>
  )
}

function Theme() {
  const [active, setActive] = useState(0)
  return (
    <section id="theme" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">Why this theme, why now</h2>
          <div className="mt-8 border-t border-border-subtle">
            {THEME_TEXT.map((t, i) => (
              <div key={t.title} className="border-b border-border-subtle">
                <h3>
                  <button type="button" aria-expanded={i === active} onClick={() => setActive(i === active ? -1 : i)} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-3 text-left font-display text-lg font-semibold text-ink hover:text-aasu-red">
                    {t.title}
                    <ChevronDown className={cn('h-5 w-5 shrink-0 transition-transform', i === active && 'rotate-180')} aria-hidden="true" />
                  </button>
                </h3>
                <div hidden={i !== active} className="max-w-prose space-y-4 pb-6 text-base leading-relaxed text-ink-secondary">
                  {t.text.map((p) => <p key={p}>{p}</p>)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="self-start rounded-3xl bg-[#6b0c13] p-7 text-white sm:p-10">
          <h2 className="font-display text-2xl font-bold">2027 strategic priorities</h2>
          <ol className="mt-6 space-y-5">
            {PRIORITIES_2027.map((p, i) => (
              <li key={p} className="flex gap-4 text-base leading-relaxed">
                <span className="font-display text-xl font-bold leading-snug text-[#ffb3ad]">{i + 1}</span> {p}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}

export function AnnualProgramme2027Page() {
  usePageMeta('Annual Programme 2027', 'AASU’s plan for its 55th anniversary year: 35 activities across seven priority areas, with dates, locations and ways to partner.')

  return (
    <>
      <section className="overflow-hidden bg-[#3e0301] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <h1 className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">Annual Programme 2027</h1>
            <p className="mt-6 max-w-xl font-display text-xl font-medium leading-snug sm:text-2xl">{PROGRAMME_THEME}</p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">AASU turns 55 in 2027. This is our plan for the year: 35 activities across seven priority areas.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#activities" className="inline-flex items-center rounded-full bg-white px-6 py-3.5 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! sm:text-base">Explore the activities</a>
              <Button href={PROGRAMME_PDF} size="lg">
                <Download className="h-4 w-4" aria-hidden="true" /> Download the PDF
              </Button>
            </div>
          </div>
          <img src="/images/web/annual-programme-2027.webp" alt="AASU members speaking, training and cleaning a beach, arranged in a circle around the AASU emblem" width={1000} height={1000} fetchPriority="high" className="mx-auto w-full max-w-[560px] rounded-full" />
        </Container>
      </section>
      <SectionNav items={NAV} />
      <Theme />

      <section id="dates" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container>
          <CardCarousel title="Key dates" label="dates" description="Dates and hosts are planned and may change. Choose one to see the full activity.">
            {KEY_DATES.map((d) => (
              <li key={`${d.date}${d.title}`} className="w-[250px] shrink-0 snap-start sm:w-[290px]">
                <AppLink
                  href={`${PROGRAMME_PATH}#${activityId(d.num)}`}
                  style={{ '--c': PROGRAMME_UNITS.find((u) => u.activities.some((a) => a.num === d.num))?.color } as CSSProperties}
                  className="group flex h-full min-h-60 flex-col rounded-2xl bg-(--c) p-6 text-white focus-visible:-outline-offset-4! focus-visible:outline-white!"
                >
                  <span className="font-display text-2xl font-bold">{d.date}</span>
                  <span className="mt-4 font-display text-lg font-semibold leading-snug group-hover:underline">{d.title}</span>
                  <span className="mt-auto flex items-start gap-2 pt-5 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {d.place}</span>
                </AppLink>
              </li>
            ))}
          </CardCarousel>
        </Container>
      </section>

      <Activities />

      <section id="partner" className="scroll-mt-28 bg-[#6b0c13] py-16 text-white lg:py-24">
        <Container className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl">{CLOSING_MESSAGE}</h2>
            <p className="mt-5 max-w-prose text-lg leading-relaxed text-white/90">Each activity lists the partners and resources it needs. If your organisation can host, fund or contribute expertise, we would like to hear from you.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <AppLink href="/contact/partner" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white!">
              Partner with AASU <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
            <AppLink href="/annual-report/2026" className="inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 font-display text-sm font-semibold hover:border-white focus-visible:outline-white!">See what we did in 2026</AppLink>
          </div>
        </Container>
      </section>
    </>
  )
}

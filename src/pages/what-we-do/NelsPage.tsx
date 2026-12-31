import { useRef } from 'react'
import { ArrowUpRight, ChevronDown, Download } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import { PhotoDrift } from '@/components/ui/PhotoDrift'
import { NELS_DISCLAIMER, NELS_EMAIL, NELS_FAQ, NELS_JOURNEY, NELS_PARTNERS, NELS_PHOTOS, NELS_SITE, NELS_SUMMARY, NELS_TERMS, NELS_VOICES } from '@/data/nels'
import { usePageMeta } from '@/hooks'
import { cn } from '@/lib/utils'
import { CardCarousel, SectionNav, Stat } from '../annual-report/shared'

const NAV = [
  ['voices', 'Watch'],
  ['topics', 'Topics'],
  ['recognition', 'What you earn'],
  ['journey', 'The story so far'],
  ['questions', 'Questions'],
]

const STATS = [
  { value: 350, suffix: '+', label: 'participants in 2026' },
  { value: 24, label: 'live online sessions in 2026' },
  { value: 12, label: 'institutions in the consortium' },
]

function Voices() {
  const row = useRef<HTMLUListElement>(null)
  // Starting one video stops the others
  const onPlay = (current: HTMLVideoElement) =>
    row.current?.querySelectorAll('video').forEach((v) => v !== current && v.pause())
  return (
    <section id="voices" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
      <Container>
        <SectionHeading title="Hear from the people behind it" />
        <ul ref={row} className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-5 lg:px-0">
          {NELS_VOICES.map((v) => (
            <li key={v.src} className="w-[68%] shrink-0 snap-start sm:w-60 lg:w-auto">
              <video controls playsInline preload="none" poster={v.poster} aria-label={`${v.title}, ${v.who}`} onPlay={(e) => onPlay(e.currentTarget)} className="aspect-[9/16] w-full rounded-2xl bg-[#101114] object-cover">
                <source src={v.src} type="video/mp4" />
              </video>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">{v.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{v.who}, {v.role} ({v.length})</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function Topics() {
  const [params, setParams] = useSearchParams()
  const term = NELS_TERMS.find((t) => t.slug === params.get('term')) ?? NELS_TERMS[0]
  return (
    <section id="topics" className="scroll-mt-28 bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading title="Five topics each term" description="Every session is live, lasts two and a half hours and mixes expert input with group work." />
        <div role="group" aria-label="Term" className="mt-8 flex flex-wrap gap-2.5">
          {NELS_TERMS.map((t) => (
            <button
              key={t.slug}
              type="button"
              aria-pressed={t === term}
              onClick={() => setParams({ term: t.slug }, { replace: true, preventScrollReset: true })}
              className={cn('min-h-12 cursor-pointer rounded-full border px-5 font-display text-sm font-semibold transition-colors sm:text-base', t === term ? 'border-[#25245e] bg-[#25245e] text-white dark:border-white dark:bg-white dark:text-[#121212]' : 'border-border-subtle text-ink hover:border-ink')}
            >
              {t.label}
            </button>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {term.topics.map((t, i) => (
            <li key={t.title} className={cn('flex min-h-52 flex-col justify-between gap-8 rounded-3xl p-6 lg:col-span-2 lg:nth-[n+4]:col-span-3', ['bg-[#25245e] text-white', 'bg-[#cb3631] text-white', 'bg-[#ffd23f] text-[#121212]', 'bg-[#ffd23f] text-[#121212]', 'bg-[#25245e] text-white'][i])}>
              <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{t.title}</h3>
              <p className="max-w-md text-base leading-relaxed">{t.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function NelsPage() {
  usePageMeta('Next Level Skills for Student Leaders (NELS)', NELS_SUMMARY)

  return (
    <>
      <section className="overflow-hidden bg-[#25245e] pb-12 pt-28 text-white lg:pt-36">
        <Container className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-14">
          <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">Next Level Skills for Student Leaders</h1>
          <div>
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl">{NELS_SUMMARY}</p>
            <div className="mt-6 flex flex-wrap gap-3 font-display text-sm font-semibold sm:text-base">
              <a href={NELS_SITE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[#121212] hover:bg-white/85 focus-visible:outline-white!">Dates and registration <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
              <a href="#voices" className="inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 hover:border-white focus-visible:outline-white!">Watch</a>
            </div>
          </div>
        </Container>
        <PhotoDrift axis="x" groups={[NELS_PHOTOS.slice(0, 5), NELS_PHOTOS.slice(5)]} className="mt-12" />
        <Container>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="font-display text-lg font-medium text-white/90">{s.label}</dt>
                <dd><Stat stat={s} className="text-6xl font-extrabold! sm:text-7xl" /></dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <SectionNav items={NAV} />

      <Voices />
      <Topics />

      <section id="recognition" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <img src="/images/nels/photo-14.webp" alt="Group photo of NELS partners in front of the AASU banner" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <SectionHeading title="What you earn" />
            <dl className="mt-6 divide-y divide-border-subtle">
              <div className="py-6">
                <dt className="font-display text-2xl font-bold text-ink">A digital badge</dt>
                <dd className="mt-2 text-lg text-ink-secondary">for each single session you join.</dd>
              </div>
              <div className="py-6">
                <dt className="font-display text-2xl font-bold text-ink">A 3 ECTS micro-credential</dt>
                <dd className="mt-2 text-lg text-ink-secondary">for the full course: the welcome session, all five training sessions and the required work. Issued by the University of Applied Sciences Upper Austria.</dd>
              </div>
            </dl>
            <AppLink href="/documents/aasu-nels-syllabus-2025.pdf" external className="mt-2 inline-flex min-h-11 items-center gap-2 font-display text-base font-semibold text-ink underline underline-offset-4 hover:text-aasu-red">
              <Download className="h-4 w-4" aria-hidden="true" /> Syllabus (PDF)
            </AppLink>
          </div>
        </Container>
      </section>

      <section id="journey" className="scroll-mt-28 bg-[#cb3631] py-16 text-white lg:py-24 [&_button:hover]:border-white! [&_button]:border-white/60 [&_button]:text-white [&_h2+p]:text-white [&_h2]:text-white">
        <Container>
          <CardCarousel title="The story so far" label="milestone" description="Three cycles in, with more ahead.">
            {NELS_JOURNEY.map((j) => (
              <li key={j.when} className="flex w-[260px] shrink-0 snap-start flex-col rounded-3xl bg-white p-6 text-[#121212] sm:w-[310px]">
                <p className="font-display text-base font-semibold text-[#a52b27]">{j.when}</p>
                <h3 className="mt-8 font-display text-2xl font-bold leading-tight">{j.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-700">{j.text}</p>
              </li>
            ))}
          </CardCarousel>
        </Container>
      </section>

      <section id="questions" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading title="Questions" className="self-start">
            <p>Anything else? Email <a href={`mailto:${NELS_EMAIL}`} className="break-all text-ink underline underline-offset-4 hover:text-aasu-red">{NELS_EMAIL}</a></p>
          </SectionHeading>
          <div className="border-t border-border-subtle">
            {NELS_FAQ.map((f) => (
              <details key={f.q} className="group border-b border-border-subtle">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-semibold text-ink hover:underline sm:text-xl [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="max-w-prose pb-6 text-base leading-relaxed text-ink-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="nels-partners" className="bg-surface-alt py-16">
        <Container>
          <h2 id="nels-partners" className="font-display text-2xl font-bold text-ink sm:text-3xl">Made by universities and student unions on two continents</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {NELS_PARTNERS.map((p) => (
              <li key={p.name} className="grid min-h-28 place-items-center rounded-2xl bg-white p-4 text-center font-display text-sm font-semibold leading-snug text-[#121212]">
                {p.logo ? <img src={`/images/partners/${p.logo}.webp`} alt={p.name} loading="lazy" className="max-h-16 max-w-full object-contain" /> : p.name}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-ink-secondary">{NELS_DISCLAIMER}</p>
        </Container>
      </section>
    </>
  )
}

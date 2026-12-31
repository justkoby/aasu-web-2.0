import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Download, ExternalLink } from 'lucide-react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import {
  CASE_BOOK_PDF,
  FOCUS_AREAS,
  GREEN_SKILLS,
  ROADMAP,
  TOOLKIT_CASES,
  TOOLKIT_FOREWORDS,
  TOOLKIT_INTRO,
  TOOLKIT_PDF,
  TOOLKIT_ROLES,
  TOOLKIT_TITLE,
  type Guideline,
  type ToolkitBlock,
} from '@/data/greeningToolkit'
import { usePageMeta } from '@/hooks'
import { cn } from '@/lib/utils'
import { CardCarousel, SectionNav } from '../annual-report/shared'

const NAV = [
  ['green-skills', 'What are green skills?'],
  ['guidance', 'Guidance for you'],
  ['cases', 'Case studies'],
  ['focus', 'Focus areas'],
  ['roadmap', 'Roadmap'],
]

const GREEN = 'text-[#0f6b34] dark:text-[#6fd08c]'
const STORE = 'aasu-greening-roadmap'
const TASKS = ROADMAP.flatMap((s) => s.tasks.map((t) => t.title))

function PdfLink({ page, file = TOOLKIT_PDF, label = 'PDF' }: { page: number; file?: string; label?: string }) {
  return (
    <a href={`${file}#page=${page}`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-ink-secondary hover:text-ink hover:underline">
      See {label}, page {page}
    </a>
  )
}

function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary marker:text-[#0f6b34] dark:marker:text-[#6fd08c]', className)}>
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  )
}

function Block({ block }: { block: ToolkitBlock }) {
  return (
    <>
      {block.intro && <p className="mt-2 text-base leading-relaxed text-ink-secondary">{block.intro}</p>}
      <Bullets items={block.items} className="mt-3" />
      {block.outro && <p className="mt-3 text-base leading-relaxed text-ink-secondary">{block.outro}</p>}
    </>
  )
}

function GuidelineItem({ item, number, open }: { item: Guideline; number: number; open: boolean }) {
  return (
    <details open={open} className="group border-b border-border-subtle">
      <summary className="flex cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0f6b34] font-display text-sm font-bold text-white">{number}</span>
        <span className="flex-1 font-display text-lg font-bold leading-snug text-ink group-hover:underline sm:text-xl">{item.title}</span>
        <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pb-8 sm:pl-14">
        {item.what && <p className="max-w-prose font-display text-lg font-medium leading-snug text-ink">{item.what}</p>}
        <div className="mt-5 grid gap-8 lg:grid-cols-2">
          <div>
            <h4 className="font-display text-base font-bold text-ink">What to do</h4>
            <Bullets items={item.actions} className="mt-3" />
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-ink">Why it matters</h4>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">{item.why}</p>
          </div>
        </div>
        {item.challenges && item.solutions && (
          <div className="mt-7 grid gap-6 rounded-2xl bg-[#e8f3ec] p-5 sm:p-6 lg:grid-cols-2 dark:bg-surface-alt">
            <div>
              <h4 className="font-display text-base font-bold text-ink">Challenges you may face</h4>
              <Bullets items={item.challenges} className="mt-3" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-ink">Ways around them</h4>
              <Bullets items={item.solutions} className="mt-3" />
            </div>
          </div>
        )}
        <p className="mt-5"><PdfLink page={item.page} /></p>
      </div>
    </details>
  )
}

function Guidance() {
  const [params, setParams] = useSearchParams()
  const role = TOOLKIT_ROLES.find((r) => r.slug === params.get('role')) ?? TOOLKIT_ROLES[0]
  const linked = Number(params.get('guideline')) || 1
  return (
    <section id="guidance" className="scroll-mt-28 bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading title="Choose your role" description="The toolkit has separate guidance for each group. Pick yours to see what to do, why it matters and how to get past common obstacles." />
        <div role="group" aria-label="Your role" className="mt-8 flex flex-wrap gap-2.5">
          {TOOLKIT_ROLES.map((r) => (
            <button
              key={r.slug}
              type="button"
              aria-pressed={r === role}
              onClick={() => setParams({ ...Object.fromEntries(params), role: r.slug, guideline: '1' }, { replace: true, preventScrollReset: true })}
              className={cn(
                'min-h-12 cursor-pointer rounded-full border px-5 font-display text-sm font-semibold transition-colors sm:text-base',
                r === role ? 'border-[#0f6b34] bg-[#0f6b34] text-white' : 'border-border-subtle bg-surface text-ink hover:border-ink',
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="mt-10 max-w-3xl">
          <h3 className={cn('font-display text-2xl font-bold sm:text-3xl', GREEN)}>{role.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-ink-secondary">{role.intro}</p>
        </div>
        <div className="mt-6 border-t border-border-subtle">
          {role.guidelines.map((g, i) => <GuidelineItem key={g.title} item={g} number={i + 1} open={i + 1 === linked} />)}
        </div>
      </Container>
    </section>
  )
}

function FocusAreas() {
  const [params, setParams] = useSearchParams()
  const active = Math.max(0, FOCUS_AREAS.findIndex((_, i) => String(i + 1) === params.get('focus')))
  const area = FOCUS_AREAS[active]
  return (
    <section id="focus" className="scroll-mt-28 bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading title="Three focus areas" description="Strategies and tools drawn from the six case studies." />
        <div className="mt-10 grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div role="group" aria-label="Focus area" className="flex flex-col gap-2 self-start lg:sticky lg:top-36">
            {FOCUS_AREAS.map((f, i) => (
              <button
                key={f.title}
                type="button"
                aria-pressed={i === active}
                onClick={() => setParams({ ...Object.fromEntries(params), focus: String(i + 1) }, { replace: true, preventScrollReset: true })}
                className={cn(
                  'min-h-14 cursor-pointer rounded-2xl px-5 py-4 text-left font-display text-base font-semibold leading-snug transition-colors',
                  i === active ? 'bg-[#0b4a2b] text-white' : 'bg-surface-alt text-ink hover:bg-border-subtle',
                )}
              >
                {f.title}
              </button>
            ))}
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">{area.title}</h3>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-secondary">{area.purpose}</p>
            <div className="mt-8 grid gap-x-10 gap-y-9 xl:grid-cols-2">
              {area.blocks.map((b) => (
                <div key={b.title}>
                  <h4 className="font-display text-lg font-bold text-ink">{b.title}</h4>
                  <Block block={b} />
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl bg-[#e8f3ec] p-6 dark:bg-surface-alt">
              <h4 className="font-display text-lg font-bold text-ink">What it changes</h4>
              <Bullets items={area.impact} className="mt-3" />
            </div>
            <p className="mt-5"><PdfLink page={area.page} /></p>
          </div>
        </div>
      </Container>
    </section>
  )
}

function readDone(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? '[]')
    return Array.isArray(saved) ? TASKS.filter((t) => saved.includes(t)) : []
  } catch {
    return []
  }
}

function Roadmap() {
  const { hash } = useLocation()
  const [done, setDone] = useState(readDone)
  const save = (next: string[]) => {
    setDone(next)
    try {
      localStorage.setItem(STORE, JSON.stringify(next))
    } catch {
      // Storage blocked: the ticks last until the page closes
    }
  }
  return (
    <section id="roadmap" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
      <Container>
        <SectionHeading
          title="Your implementation roadmap"
          description="Six steps you can adapt to your own scale and context: a light version over a few weeks, or a deeper national process over several months. Tick off tasks as you go; your progress is saved on this device."
        />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <progress value={done.length} max={TASKS.length} aria-label="Roadmap progress" className="h-3 w-full max-w-md appearance-none overflow-hidden rounded-full bg-border-subtle [&::-moz-progress-bar]:bg-[#1a9a50] [&::-webkit-progress-bar]:bg-border-subtle [&::-webkit-progress-value]:bg-[#1a9a50] [&::-webkit-progress-value]:transition-all" />
          <p role="status" className="text-base tabular-nums text-ink">{done.length} of {TASKS.length} tasks done</p>
          {done.length > 0 && (
            <button type="button" onClick={() => save([])} className="min-h-11 cursor-pointer font-display text-sm font-semibold text-ink underline underline-offset-4">Start again</button>
          )}
        </div>
        <ol className="mt-10 space-y-5">
          {ROADMAP.map((step, i) => (
            <li key={step.title} id={`step-${i + 1}`} className="grid scroll-mt-36 gap-x-10 gap-y-5 rounded-3xl bg-surface-card p-5 sm:p-8 lg:grid-cols-[280px_1fr]">
              <div>
                <p className={cn('font-display text-base font-bold', GREEN)}>Step {i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-ink">{step.title}</h3>
                <p className="mt-3"><PdfLink page={step.page} /></p>
              </div>
              <ul className="divide-y divide-border-subtle">
                {step.tasks.map((task) => {
                  const ticked = done.includes(task.title)
                  return (
                    <li key={task.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <label className="relative -m-1.5 grid h-11 w-11 shrink-0 cursor-pointer place-items-center">
                        <input
                          type="checkbox"
                          checked={ticked}
                          onChange={() => save(ticked ? done.filter((t) => t !== task.title) : [...done, task.title])}
                          aria-label={`Done: ${task.title}`}
                          className="peer h-7 w-7 cursor-pointer appearance-none rounded-lg border-2 border-ink-muted checked:border-[#0f6b34] checked:bg-[#0f6b34]"
                        />
                        <Check className="pointer-events-none absolute h-4 w-4 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} aria-hidden="true" />
                      </label>
                      <details open={hash === `#step-${i + 1}`} className="group min-w-0 flex-1">
                        <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold leading-snug text-ink hover:underline [&::-webkit-details-marker]:hidden">
                          <span className={cn(ticked && 'text-ink-muted')}>{task.title}</span>
                          <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <div className="max-w-prose pb-2 pt-1"><Block block={task} /></div>
                      </details>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export function GreeningToolkitPage() {
  usePageMeta(TOOLKIT_TITLE, 'Practical guidance for students, schools, policymakers and community leaders on green skills in Africa, with six case studies and an implementation roadmap.')

  return (
    <>
      <section className="overflow-hidden bg-[#0b3d24] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h1 className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{TOOLKIT_TITLE}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">Practical guidance for students, schools, policymakers and community leaders who want to bring green skills into education, policy and community life.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#guidance" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! sm:text-base">
                Find guidance for you <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={TOOLKIT_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3.5 font-display text-sm font-semibold hover:border-white focus-visible:outline-white! sm:text-base">
                <Download className="h-4 w-4" aria-hidden="true" /> Download the PDF
              </a>
            </div>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/80">Developed by AASU and the African Continental Qualifications Framework (ACQF-II) under the pilot project “Greening Skills and Qualifications in Africa – Users’ Engagement”.</p>
          </div>
          <img src="/images/web/greening-skills-toolkit.webp" alt="Aerial view of a rainforest with a turquoise lake in the shape of Africa" width={1000} height={1124} fetchPriority="high" className="mx-auto aspect-[4/3] w-full max-w-[560px] rounded-3xl object-cover lg:aspect-[8/9]" />
        </Container>
      </section>
      <SectionNav items={NAV} />

      <section id="green-skills" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">What are green skills?</h2>
              <p className="mt-6 font-display text-xl font-medium leading-relaxed text-ink sm:text-2xl">{GREEN_SKILLS.definition}</p>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-ink">And green qualifications?</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">{GREEN_SKILLS.qualifications}</p>
            </div>
          </div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border-subtle bg-border-subtle md:grid-cols-3">
            {GREEN_SKILLS.types.map((t) => (
              <div key={t.title} className="bg-surface-card p-6 sm:p-7">
                <dt className={cn('font-display text-xl font-bold', GREEN)}>{t.title}</dt>
                <dd className="mt-3 text-base leading-relaxed text-ink-secondary">{t.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 border-t border-border-subtle">
            {[{ label: 'Why this toolkit was made', paragraphs: TOOLKIT_INTRO }, ...TOOLKIT_FOREWORDS].map((f) => (
              <details key={f.label} className="group border-b border-border-subtle">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-lg font-semibold text-ink hover:underline [&::-webkit-details-marker]:hidden">
                  {f.label}
                  <ChevronDown className="h-5 w-5 shrink-0 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="max-w-prose space-y-4 pb-6 text-base leading-relaxed text-ink-secondary">
                  {f.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <Guidance />

      <section id="cases" className="scroll-mt-28 bg-[#0b3d24] py-16 text-white lg:py-24 [&_h2]:text-white [&_button]:border-white/60 [&_button]:text-white [&_button:hover]:border-white! [&_button:hover]:text-white! [&_h2+p]:text-white/85">
        <Container>
          <CardCarousel title="Six case studies" label="case study" description="Working examples from across the continent, documented in full in the Book of Good Practices.">
            {TOOLKIT_CASES.map((c) => (
              <li key={c.country} className="flex w-[280px] shrink-0 snap-start flex-col rounded-3xl bg-[#14573a] p-6 sm:w-[360px] sm:p-7">
                <p className="font-display text-3xl font-bold">{c.country}</p>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{c.name}</h3>
                <p className="mb-6 mt-3 text-base leading-relaxed text-white/90">{c.text}</p>
                <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 font-display text-sm font-semibold">
                  <a href={`${CASE_BOOK_PDF}#page=${c.page}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 focus-visible:outline-white!" aria-label={`Read the ${c.country} case in the Book of Good Practices`}>Read the case</a>
                  {c.href && (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4 focus-visible:outline-white!" aria-label={`Website of ${c.name}`}>
                      Website <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </p>
              </li>
            ))}
          </CardCarousel>
        </Container>
      </section>

      <FocusAreas />
      <Roadmap />

      <section className="bg-[#0b3d24] py-16 text-white lg:py-20">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight sm:text-4xl">Take the toolkit with you</h2>
          <div className="flex flex-wrap gap-3 font-display text-sm font-semibold">
            <a href={TOOLKIT_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[#121212] hover:bg-white/85 focus-visible:outline-white!"><Download className="h-4 w-4" aria-hidden="true" /> Toolkit PDF</a>
            <a href={CASE_BOOK_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3.5 hover:border-white focus-visible:outline-white!"><Download className="h-4 w-4" aria-hidden="true" /> Book of Good Practices</a>
            <AppLink href="/knowledge-hub/resources" className="inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 hover:border-white focus-visible:outline-white!">More toolkits</AppLink>
          </div>
        </Container>
      </section>
    </>
  )
}

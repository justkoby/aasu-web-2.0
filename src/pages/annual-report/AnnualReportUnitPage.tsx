import { Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, FileText, Play } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import type { AnnualReport, ReportEngagement, ReportUnit } from '@/data/annualReport'
import { VOICES, VOICES_PATH } from '@/data/studentVoices'
import { usePageMeta } from '@/hooks/usePageMeta'

const engagementId = (num: string) => `activity-${num.replace('.', '-')}`

function Activity({ item, color, report, unit }: { item: ReportEngagement; color: string; report: AnnualReport; unit: ReportUnit }) {
  const videos = VOICES.filter((v) => v.report === `${report.path}/${unit.slug}#${engagementId(item.num)}`)
  return (
    <article id={engagementId(item.num)} className="scroll-mt-24 border-t border-border-subtle py-12 first:border-t-0 first:pt-0 lg:py-16">
      <h2 className="flex items-start gap-4 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
        <span className="mt-0.5 shrink-0 rounded-full px-3 py-1 text-base text-white" style={{ backgroundColor: color }}>{item.num}</span>
        {item.title}
      </h2>

      {/* Justified photo rows: each photo's width follows its aspect ratio */}
      {item.images.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-2 overflow-hidden rounded-2xl">
          {item.images.map(([name, w, h], i) => (
            <img
              key={name}
              src={report.image(name)}
              width={w}
              height={h}
              alt={`${item.title}, photo ${i + 1} of ${item.images.length}`}
              loading="lazy"
              className="h-auto min-w-0 max-w-full"
              // Capped at 1.4x native width so small report photos are not blown up
              style={{ flex: `${w / h} 1 ${(w / h) * 170}px`, maxWidth: `min(100%, ${Math.round(w * 1.4)}px)` }}
            />
          ))}
        </div>
      )}

      <div className="mt-7 max-w-prose space-y-4 text-base leading-relaxed text-ink-secondary">
        {item.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {videos.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {videos.map((v) => (
            <li key={v.slug}>
              <AppLink href={`${VOICES_PATH}?watch=${v.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-subtle px-4 font-display text-sm font-semibold text-ink hover:border-ink">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Watch: {v.name}
              </AppLink>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-8 empty:hidden grid gap-6 rounded-2xl bg-surface-alt p-6 sm:p-8 md:grid-cols-2">
        {([
          [item.reachLabel, item.reach],
          ['Programme evidence discussed', item.evidence],
          [item.lessons ? 'Key outcomes' : 'Outcomes and lessons', item.outcomes],
          ['Lessons', item.lessons],
          ['Next steps', item.nextSteps],
          [item.people?.label, item.people?.text],
          ['Partners', item.partnersImage ? undefined : item.partners],
        ] as [string | undefined, string | string[] | undefined][]).map(([label, text]) =>
          text ? (
            <div key={label}>
              <dt className="font-display font-bold text-ink">{label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {Array.isArray(text) ? (
                  <ul className="list-disc space-y-2 pl-4">
                    {text.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                ) : (
                  text
                )}
              </dd>
            </div>
          ) : null,
        )}
        {item.partnersImage && (
          <div className="md:col-span-2">
            <dt className="font-display font-bold text-ink">Partners and stakeholders</dt>
            {item.partners && <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.partners}</dd>}
            <dd className="mt-4 rounded-xl bg-white p-4">
              <img
                src={report.image(item.partnersImage[0])}
                width={item.partnersImage[1]}
                height={item.partnersImage[2]}
                alt=""
                loading="lazy"
                className="h-auto max-w-full"
                style={{ width: item.partnersImage[1] * 0.6 }}
              />
            </dd>
          </div>
        )}
      </dl>

      <a href={`${report.pdf}#page=${item.page}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink hover:underline">
        <FileText className="h-4 w-4" aria-hidden="true" /> See this in the PDF, page {item.page}
      </a>
    </article>
  )
}

function UnitReport({ unit, report }: { unit: ReportUnit; report: AnnualReport }) {
  usePageMeta(`${unit.title}, Annual Report ${report.year}`, unit.intro)
  const items = report.engagements.filter((e) => e.num.startsWith(`${unit.number}.`))
  const index = report.units.indexOf(unit)
  const prev = report.units[index - 1]
  const next = report.units[index + 1]

  return (
    <>
      <section className="text-white" style={{ backgroundColor: unit.color }}>
        <div className="lg:grid lg:grid-cols-[1.3fr_1fr]">
          <div className="px-4 pb-12 pt-28 sm:px-6 lg:pb-16 lg:pl-8 lg:pr-14 lg:pt-36 xl:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-white/85">
              <AppLink href={report.path} className="hover:underline">Annual Report {report.year}</AppLink>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page">{unit.title}</span>
            </nav>
            <h1 className="mt-8 max-w-2xl font-display text-4xl font-bold leading-[1.06] sm:text-5xl">{unit.title}</h1>
            <p className="mt-6 max-w-prose text-base leading-relaxed text-white/90">{unit.intro}</p>
            <dl className="mt-10 grid gap-6 border-t border-white/25 pt-8 sm:grid-cols-3">
              {unit.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm leading-snug text-white/90">{s.label}</dt>
                  <dd className="font-display text-4xl font-semibold">{s.prefix}{s.value.toLocaleString('en')}{s.suffix}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative h-80 sm:h-[28rem] lg:h-auto">
            <img src={report.image(unit.image)} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
          </div>
        </div>
      </section>

      <section className="bg-surface py-12 lg:py-20">
        <Container className={items.length > 1 ? 'grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16' : undefined}>
          {items.length > 1 && (
            <nav aria-label="Activities in this section" className="self-start lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <ol className="divide-y divide-border-subtle border-y border-border-subtle">
                {items.map((e) => (
                  <li key={e.num}>
                    <a href={`#${engagementId(e.num)}`} className="flex gap-3 py-2.5 text-sm leading-snug text-ink-secondary hover:text-ink">
                      <span className="w-8 shrink-0 font-semibold text-ink">{e.num}</span>
                      {e.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="min-w-0">
            {items.map((e) => (
              <Activity key={e.num} unit={unit} item={e} color={unit.color} report={report} />
            ))}
          </div>
        </Container>
      </section>

      <nav aria-label="Other sections of the report" className="grid text-white sm:grid-cols-2">
        {[prev, next].map((u, i) =>
          u ? (
            <AppLink key={u.slug} href={`${report.path}/${u.slug}`} style={{ backgroundColor: u.color }} className={`flex items-center gap-5 px-6 py-10 hover:brightness-110 lg:px-12 ${i ? 'justify-end text-right sm:col-start-2' : ''}`}>
              {i === 0 && <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />}
              <span>
                <span className="block text-sm text-white/85">{i ? 'Next' : 'Previous'} {report.unitNoun}</span>
                <span className="mt-1 block font-display text-lg font-semibold">{u.title}</span>
              </span>
              {i === 1 && <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />}
            </AppLink>
          ) : null,
        )}
      </nav>
    </>
  )
}

export function AnnualReportUnitPage({ report }: { report: AnnualReport }) {
  const { unit: slug } = useParams()
  const unit = report.units.find((u) => u.slug === slug)
  return unit ? <UnitReport key={unit.slug} unit={unit} report={report} /> : <Navigate to={report.path} replace />
}

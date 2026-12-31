import { ArrowUpRight, BookOpen, Download } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { Button, Reveal } from '@/components/ui'
import { PUBLICATIONS } from '@/data/publications'

const FEATURED_DOCS = PUBLICATIONS.filter(
  (p) => p.featured && p.approvalStatus === 'published' && p.coverImage,
).slice(0, 3)

export function KnowledgeHubSection() {
  return (
    <section
      id="knowledge-hub"
      aria-labelledby="knowledge-hub-heading"
      className="border-b border-border-subtle bg-surface py-16 lg:py-22"
    >
      <Container>
        {/* Balanced 2-Column Editorial Header (Flush Top & Same Height) */}
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="knowledge-hub-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                Ideas, Evidence and Perspectives for Africa&apos;s Future.
              </h2>
              <p className="font-display text-base font-semibold text-ink">
                Research papers, policy briefs, reports, toolkits and
                institutional publications.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-5 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                AASU contributes to research and policy discussions on
                education, students&apos; rights and the wider challenges
                shaping Africa&apos;s development, bringing together evidence
                and student perspectives to inform dialogue, advocacy and
                decision-making.
              </p>
              <Button href="/knowledge-hub" variant="outline" size="sm">
                <span>Explore the Knowledge Hub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Compact, Cover-Led 3-Card Publication Shelf */}
        <div className="swipe-row mt-10 grid gap-6 md:grid-cols-3">
          {FEATURED_DOCS.map((pub, idx) => (
            <Reveal key={pub.id} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface-card transition-all duration-200 hover:-translate-y-1 hover:border-ink/25 hover:shadow-lg">
                {/* Framed Original Publication Cover */}
                <AppLink
                  href={pub.interactiveUrl ?? `/knowledge-hub/publications/${pub.slug}`}
                  className="relative flex aspect-[4/3] items-end justify-center overflow-hidden bg-surface-alt px-6 pt-6"
                >
                  <span className="absolute right-4 top-4 z-10 rounded-full border border-border-subtle bg-surface-card/90 px-2.5 py-0.5 font-display text-[11px] font-bold text-ink backdrop-blur-xs">
                    {pub.year}
                  </span>
                  <img
                    src={pub.coverImage}
                    alt={`Cover of ${pub.title} (${pub.year})`}
                    className="h-full w-auto max-w-[74%] rounded-t-xl border border-b-0 border-border-subtle object-cover object-top shadow-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </AppLink>

                {/* Compact Metadata & Actions */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold uppercase tracking-[0.12em] text-aasu-red">
                        {pub.subcategory}
                      </span>
                      {pub.fileSize && (
                        <span className="text-ink-muted">
                          PDF · {pub.fileSize}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-ink">
                      <AppLink
                        href={pub.interactiveUrl ?? `/knowledge-hub/publications/${pub.slug}`}
                        className="transition-colors hover:text-aasu-red"
                      >
                        {pub.title}
                      </AppLink>
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-border-subtle pt-3.5 text-xs font-semibold">
                    <AppLink
                      href={pub.interactiveUrl ?? `/knowledge-hub/publications/${pub.slug}`}
                      className="inline-flex items-center gap-1.5 font-display text-ink transition-colors hover:text-aasu-red"
                    >
                      <BookOpen
                        className="h-3.5 w-3.5 text-aasu-red"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{pub.interactiveUrl ? 'Interactive version' : 'Read Publication'}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-aasu-red"
                        aria-hidden="true"
                      />
                    </AppLink>

                    {pub.pdfUrl && (
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Download PDF: ${pub.title}`}
                        className="inline-flex items-center gap-1 rounded-full border border-border-subtle px-2.5 py-1 font-display text-[11px] font-medium text-ink-secondary transition-colors hover:border-aasu-red hover:text-aasu-red"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

import { ArrowUpRight, FileText, Newspaper } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Button, Reveal } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import { FEATURED_NEWS, OFFICIAL_STATEMENTS, RECENT_NEWS } from '@/data/homepage'

export function LatestFromAasuSection() {
  const latestStatement = OFFICIAL_STATEMENTS[0]

  return (
    <section
      id="latest"
      aria-labelledby="latest-heading"
      className="border-b border-border-subtle bg-surface-alt py-16 lg:py-22"
    >
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <h2
                id="latest-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                The Latest from Africa&apos;s Student Movement.
              </h2>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 lg:col-span-6">
              <p className="text-base leading-relaxed text-ink-secondary">
                Follow AASU&apos;s latest institutional engagements, policy
                contributions, official statements and activities across the
                continent and internationally.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Button href="/news" variant="dark" size="sm">
                  <span>All News</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/news/press-releases" variant="outline" size="sm">
                  <span>Press Releases &amp; Statements</span>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          {/* Featured News */}
          <Reveal className="lg:col-span-7">
            <AppLink
              href={FEATURED_NEWS.href}
              className="group block overflow-hidden rounded-3xl border border-border-subtle bg-surface-card transition-shadow duration-200 hover:shadow-md"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#101114]">
                <img
                  src={FEATURED_NEWS.image}
                  alt={FEATURED_NEWS.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-aasu-red px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-aasu-white">
                  <Newspaper className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Featured News
                </span>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                  <span className="font-semibold uppercase tracking-[0.12em] text-aasu-red">
                    {FEATURED_NEWS.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time>{FEATURED_NEWS.date}</time>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-aasu-red sm:text-2xl">
                  {FEATURED_NEWS.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                  {FEATURED_NEWS.excerpt}
                </p>
              </div>
            </AppLink>
          </Reveal>

          <div className="flex flex-col gap-5 self-start lg:col-span-5">
            {/* More from AASU */}
            <Reveal>
              <div className="rounded-3xl border border-border-subtle bg-surface-card p-6">
                <h3 className="border-b border-border-subtle pb-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
                  More from AASU
                </h3>
                <div className="mt-4 divide-y divide-border-subtle">
                  {RECENT_NEWS.slice(0, 3).map((article) => (
                    <AppLink
                      key={article.id}
                      href={article.href}
                      className="group flex items-start gap-4 py-3.5 first:pt-0 last:pb-0"
                    >
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        className="h-16 w-20 shrink-0 rounded-xl object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                          <span className="font-semibold uppercase tracking-[0.1em] text-aasu-red">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <time>{article.date}</time>
                        </div>
                        <p className="mt-1 font-display text-sm font-bold leading-snug text-ink transition-colors group-hover:text-aasu-red">
                          {article.title}
                        </p>
                      </div>
                    </AppLink>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Official Statements */}
            {latestStatement && (
              <Reveal delay={0.06}>
                <AppLink
                  id="statements"
                  href={latestStatement.href}
                  className="group block rounded-3xl border border-white/10 bg-[#121212] p-6 text-aasu-white transition-shadow hover:shadow-lg dark:bg-[#181A1F]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.16em] text-aasu-red">
                      <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      Official Statements
                    </span>
                    <span className="text-[#B7BBC3]">
                      {latestStatement.refNumber}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-aasu-white group-hover:text-neutral-200">
                    {latestStatement.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B7BBC3]">
                    {latestStatement.date} · {latestStatement.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-aasu-white">
                    Read the statement
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </AppLink>
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

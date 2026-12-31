import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { MediaLightbox } from '@/components/news/MediaLightbox'
import { ReelRow } from '@/components/news/ReelRow'
import { SectionHeading } from '@/components/ui'
import { AppLink } from '@/components/ui/AppLink'
import { PhotoDrift } from '@/components/ui/PhotoDrift'
import { YLC_REELS } from '@/data/newsMedia'
import { YLC_FUNNEL, YLC_INSTAGRAM, YLC_NEXT, YLC_PARTNERS, YLC_PHOTOS, YLC_SUMMARY, YLC_TRACKS, YLC_WEEKS } from '@/data/ylc'
import { usePageMeta } from '@/hooks'
import { cn } from '@/lib/utils'
import { CardCarousel, SectionNav, Stat } from '../annual-report/shared'

const NAV = [
  ['watch', 'Watch'],
  ['tracks', 'Tracks'],
  ['weeks', 'Seven weeks'],
  ['photos', 'Photos'],
  ['next', '2027'],
]

/** Portrait-friendly photos for the moving wall, in three columns. */
export const YLC_WALL = [[2, 11, 4, 7], [3, 9, 12, 15], [8, 13, 6, 14]].map((col) =>
  col.map((i) => ({ src: YLC_PHOTOS[i].thumbSrc, alt: YLC_PHOTOS[i].alt })),
)

function Tracks() {
  const [params, setParams] = useSearchParams()
  const track = YLC_TRACKS.find((t) => t.slug === params.get('track')) ?? YLC_TRACKS[0]
  const photo = YLC_PHOTOS[track.photo]
  return (
    <section id="tracks" className="scroll-mt-28 bg-surface py-16 lg:py-24">
      <Container>
        <SectionHeading title="Pick your track" />
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <div role="group" aria-label="Track" className="flex flex-col gap-3">
              {YLC_TRACKS.map((t) => (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={t === track}
                  onClick={() => setParams({ track: t.slug }, { replace: true, preventScrollReset: true })}
                  className={cn(
                    'cursor-pointer rounded-3xl px-6 py-5 text-left font-display transition-colors',
                    t === track ? 'bg-[#2a1d6e] text-white' : 'bg-surface-alt text-ink hover:bg-border-subtle',
                  )}
                >
                  <span className="block text-3xl font-extrabold sm:text-4xl">{t.short}</span>
                  <span className="mt-1 block text-base font-medium opacity-90">{t.title}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl bg-surface-alt">
            <img src={photo.fullSrc} alt={photo.alt} className="aspect-[16/10] w-full object-cover object-[50%_30%]" />
            <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
              {[['You’ll explore', track.explore], ['Where it can lead', track.careers]].map(([title, items]) => (
                <div key={title as string}>
                  <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                  <ul className="mt-3 space-y-2 text-base text-ink-secondary">
                    {(items as string[]).map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export function YlcPage() {
  usePageMeta('Youth Leadership Cohort (YLC)', YLC_SUMMARY)
  const [photo, setPhoto] = useState<number | null>(null)
  const reel = useSearchParams()[0].get('reel') // search results link to a single reel

  return (
    <>
      <section className="overflow-hidden bg-[#2a1d6e] text-white">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col justify-center pt-28 lg:py-36">
            <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">Youth Leadership Cohort</h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90 sm:text-xl">{YLC_SUMMARY}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#watch" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-display text-sm font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! sm:text-base">
                Watch the cohort <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#next" className="inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 font-display text-sm font-semibold hover:border-white focus-visible:outline-white! sm:text-base">Join in 2027</a>
            </div>
          </div>
          <PhotoDrift groups={YLC_WALL} className="h-[420px] sm:h-[520px] lg:h-[min(820px,100svh)]" />
        </Container>
      </section>
      <SectionNav items={NAV} />

      <section aria-label="The 2026 cohort in numbers" className="bg-[#ffd23f] py-12 text-[#1b1240] lg:py-16">
        <Container>
          <dl className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            {YLC_FUNNEL.map((s, i) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="font-display text-lg font-semibold sm:text-xl">{s.label}{i === 2 && ' in October 2026'}</dt>
                <dd><Stat stat={s} className="text-6xl font-extrabold! sm:text-7xl lg:text-8xl" /></dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section id="watch" className="scroll-mt-28 bg-surface-alt py-16 lg:py-24">
        <Container>
          <SectionHeading
            title="See it for yourself"
            action={
              <a href={YLC_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-display text-base font-semibold text-ink underline underline-offset-4 hover:text-aasu-red">
                @theyouthleadershipcohort <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            }
          />
          <div className="mt-8"><ReelRow key={reel} reels={YLC_REELS} open={reel} /></div>
        </Container>
      </section>

      <Tracks />

      <section id="weeks" className="scroll-mt-28 bg-[#cb3631] py-16 text-white lg:py-24 [&_button:hover]:border-white! [&_button]:border-white/60 [&_button]:text-white [&_h2+p]:text-white [&_h2]:text-white">
        <Container>
          <CardCarousel title="Seven weeks" label="week" description="From first handshake to General Assembly.">
            {YLC_WEEKS.map((w, i) => (
              <li key={w.title} className="flex w-[240px] shrink-0 snap-start flex-col rounded-3xl bg-white p-6 text-[#121212] sm:w-[280px]">
                <span className="font-display text-7xl font-extrabold leading-none text-[#cb3631]"><span className="sr-only">Week </span>{i + 1}</span>
                <h3 className="mt-10 font-display text-2xl font-bold">{w.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-700">{w.text}</p>
              </li>
            ))}
          </CardCarousel>
        </Container>
      </section>

      <section id="photos" className="scroll-mt-28 bg-surface py-16 lg:py-24">
        <Container>
          <SectionHeading title="Assembly and graduation" description="Accra, 24 October 2026" />
          <ul className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[190px] sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {YLC_PHOTOS.slice(0, 14).map((p, i) => (
              <li key={p.id} className={cn(i === 0 ? 'col-span-2 row-span-2 lg:col-span-4' : [3, 8, 12].includes(i) ? 'row-span-2 lg:col-span-2' : 'lg:col-span-2')}>
                <button type="button" onClick={() => setPhoto(i)} aria-label={`Open photo: ${p.alt}`} className="group block h-full w-full cursor-pointer overflow-hidden rounded-2xl">
                  <img src={i === 0 ? p.fullSrc : p.thumbSrc} alt="" loading="lazy" className="h-full w-full object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105" />
                </button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="next" className="scroll-mt-28 bg-[#2a1d6e] py-16 text-white lg:py-24">
        <Container>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">Be in the next cohort</h2>
          <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {YLC_NEXT.map((n) => (
              <li key={n.what} className="rounded-3xl bg-white/10 p-6">
                <p className="font-display text-2xl font-bold">{n.what}</p>
                <p className="mt-2 text-base text-white/85">{n.when}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-prose text-base text-white/85">Planned dates; the venue is still to be confirmed.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-display text-sm font-semibold sm:text-base">
            <a href={YLC_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[#121212] hover:bg-white/85 focus-visible:outline-white!">Follow for the opening date <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            <AppLink href="/annual-report/2026/capacity-building-employability#activity-4-3" className="inline-flex items-center rounded-full border border-white/60 px-6 py-3.5 hover:border-white focus-visible:outline-white!">Read the 2026 report</AppLink>
          </div>
          <p className="mt-12 max-w-4xl border-t border-white/25 pt-6 text-base leading-relaxed text-white/85">
            <strong className="font-semibold text-white">Run by AASU with</strong> {YLC_PARTNERS.join(' · ')}
          </p>
        </Container>
      </section>

      {photo !== null && <MediaLightbox assets={YLC_PHOTOS} activeIndex={photo} onClose={() => setPhoto(null)} onNavigate={setPhoto} />}
    </>
  )
}

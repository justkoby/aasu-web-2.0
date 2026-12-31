import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { PhotoDrift } from '@/components/ui/PhotoDrift'
import { YLC_PATH, YLC_PHOTOS } from '@/data/ylc'

const ROWS = [[0, 2, 3, 6, 8, 10], [1, 4, 7, 14, 13, 5]].map((row) =>
  row.map((i) => ({ src: YLC_PHOTOS[i].thumbSrc, alt: YLC_PHOTOS[i].alt })),
)

/** The Youth Leadership Cohort on the homepage: mostly moving photos, few words. */
export function YlcSection() {
  return (
    <section id="ylc" aria-labelledby="ylc-heading" className="overflow-hidden bg-[#2a1d6e] py-16 text-white lg:py-22">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="ylc-heading" className="max-w-4xl font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Over 2,800 applied. About 300 graduated. Meet the cohort.
        </h2>
        <AppLink href={YLC_PATH} className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white px-6 py-3.5 font-display text-base font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! lg:self-auto">
          Youth Leadership Cohort <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </AppLink>
      </Container>
      <PhotoDrift axis="x" groups={ROWS} className="mt-10 lg:mt-14" />
    </section>
  )
}

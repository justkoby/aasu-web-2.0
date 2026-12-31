import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { END_OF_YEAR_2026 } from '@/data/newsMedia'

/** Seasonal: leaves the homepage by itself after 15 January 2027. The message stays under Speeches & Addresses. */
const SHOW_UNTIL = Date.UTC(2027, 0, 16)

export function EndOfYearSection() {
  if (Date.now() >= SHOW_UNTIL) return null
  return (
    <section aria-labelledby="end-of-year-heading" className="overflow-hidden bg-[#2c0a0e] text-white">
      <Container className="grid items-center gap-10 py-16 sm:grid-cols-[1.6fr_1fr] lg:py-20">
        <div>
          <h2 id="end-of-year-heading" className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-7xl">
            “This Union exists because of you.”
          </h2>
          <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">The Secretary General’s End of Year Message. Read it, or hear it in his own voice.</p>
          <AppLink href={`/news/speeches/${END_OF_YEAR_2026}`} className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-display text-base font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white!">
            Open the message <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </div>
        <img src="/images/end-of-year-2026/sg-portrait.webp" alt="Divine Edem Kwadzodeh, Secretary General" loading="lazy" className="mx-auto aspect-[4/5] w-full max-w-[17rem] rotate-3 border-8 border-[#faf7f2] object-cover object-top shadow-2xl" />
      </Container>
    </section>
  )
}

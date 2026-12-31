import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AppLink } from '@/components/ui/AppLink'
import { VoiceWall } from '@/components/voices/VoiceWall'
import { VOICES, VOICES_PATH } from '@/data/studentVoices'

const FEATURED = VOICES.filter((v) => v.featured)

/** Four student voices on the homepage. */
export function VoicesSection() {
  return (
    <section id="voices" aria-labelledby="voices-heading" className="bg-[#cb3631] py-16 text-white lg:py-22">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="voices-heading" className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Hear it from us</h2>
          <AppLink href={VOICES_PATH} className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-white px-6 py-3.5 font-display text-base font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! sm:self-auto">
            All student voices <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </AppLink>
        </div>
        <VoiceWall voices={FEATURED} className="mt-10" />
      </Container>
    </section>
  )
}

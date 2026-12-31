import { ArrowDown } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Container } from '@/components/layout/Container'
import { VoiceWall } from '@/components/voices/VoiceWall'
import { SHARE_STORY_MAILTO, VOICE_THEMES, VOICES, VOICES_SUMMARY } from '@/data/studentVoices'
import { usePageMeta } from '@/hooks'
import { cn } from '@/lib/utils'

export function StudentVoicesPage() {
  usePageMeta('Student Voices', VOICES_SUMMARY)
  const [params, setParams] = useSearchParams()
  const theme = VOICE_THEMES.find((t) => t.slug === params.get('theme'))
  const open = params.get('watch')
  const voices = theme ? VOICES.filter((v) => v.theme === theme.slug) : VOICES

  return (
    <>
      <section className="bg-[#cb3631] pb-14 pt-28 text-white lg:pb-20 lg:pt-36">
        <Container>
          <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">Hear it from us</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed sm:text-xl">{VOICES_SUMMARY}</p>
          <div role="group" aria-label="Filter by theme" className="mt-8 flex flex-wrap gap-2.5">
            {[{ slug: '', label: 'All' }, ...VOICE_THEMES].map((t) => {
              const active = t.slug === (theme?.slug ?? '')
              return (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setParams(t.slug ? { theme: t.slug } : {}, { replace: true, preventScrollReset: true })}
                  className={cn('min-h-11 cursor-pointer rounded-full border px-5 font-display text-sm font-semibold transition-colors focus-visible:outline-white! sm:text-base', active ? 'border-white bg-white text-[#121212]' : 'border-white/70 hover:border-white hover:bg-white/10')}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
          <VoiceWall key={open} voices={voices} open={open} className="mt-8">
            <li>
              <a href="#share" className="flex aspect-[3/4] flex-col justify-between rounded-2xl bg-[#ffd23f] p-3.5 text-[#121212] hover:bg-[#ffdb66] focus-visible:outline-white! sm:rounded-3xl sm:p-5">
                <ArrowDown className="h-6 w-6 self-end" aria-hidden="true" />
                <span className="font-display text-2xl font-extrabold leading-none tracking-tight sm:text-4xl">Your story here</span>
              </a>
            </li>
          </VoiceWall>
        </Container>
      </section>

      <section id="share" className="scroll-mt-20 bg-[#ffd23f] py-16 text-[#121212] lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">What’s happening on your campus?</h2>
          <div>
            <p className="text-lg leading-relaxed">Send us a video, a photo, a poem or a few lines. Please ask anyone who appears in it first, and a parent or guardian if they are under 18.</p>
            <a href={SHARE_STORY_MAILTO} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[#121212] px-7 font-display text-base font-semibold text-white hover:bg-black/80">Email us your story</a>
            <p className="mt-3 text-sm">Or write to info@aasuonline.org</p>
          </div>
        </Container>
      </section>
    </>
  )
}

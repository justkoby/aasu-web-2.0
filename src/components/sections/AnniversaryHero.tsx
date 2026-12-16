import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Pause, Play } from 'lucide-react'
import { Button } from '@/components/ui'
import { AASU_EASE } from '@/lib/motion'

// AASU 55th anniversary hero. The intro film plays once, then hands over to a short ambient loop that
// starts on the intro's exact last frame, so the logo stays on screen with gentle motion.
// The source project lives in /aasu-55-motion (outside this app).
const BASE = '/videos/anniversary'
const CTA_AT_SECONDS = 16 // shows the CTA once the white logo has formed

const usePortrait = () => {
  const query = '(orientation: portrait)'
  const [portrait, setPortrait] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setPortrait(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return portrait
}

export function AnniversaryHero() {
  const reduceMotion = useReducedMotion()
  const variant = usePortrait() ? 'mobile' : 'desktop'
  const introRef = useRef<HTMLVideoElement>(null)
  const ambientRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<'intro' | 'ambient'>('intro')
  const [showCta, setShowCta] = useState(false)
  const [paused, setPaused] = useState(false)

  // a change of orientation swaps the sources; start over
  useEffect(() => {
    setPhase('intro')
    setShowCta(false)
    setPaused(false)
  }, [variant])

  const toggle = () => {
    const v = phase === 'intro' ? introRef.current : ambientRef.current
    if (!v) return
    if (v.paused) {
      void v.play()
      setPaused(false)
    } else {
      v.pause()
      setPaused(true)
    }
  }

  const onIntroEnded = () => {
    setShowCta(true)
    setPhase('ambient')
    void ambientRef.current?.play()
  }

  const src = (name: string) => [
    <source key="webm" src={`${BASE}/aasu55-hero-${name}-${variant}.webm`} type="video/webm" />,
    <source key="mp4" src={`${BASE}/aasu55-hero-${name}-${variant}.mp4`} type="video/mp4" />,
  ]

  return (
    <section
      id="top"
      aria-label="All-Africa Students Union at 55"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#c92a24] text-aasu-white"
    >
      <h1 className="sr-only">All-Africa Students Union, 55th Anniversary, 1972 to 2027</h1>

      {reduceMotion ? (
        <img
          src={`${BASE}/aasu55-poster-logo-${variant}.webp`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div key={variant} className="absolute inset-0" aria-hidden="true">
          <video
            ref={ambientRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="auto"
            poster={`${BASE}/aasu55-poster-logo-${variant}.webp`}
          >
            {src('ambient')}
          </video>
          <video
            ref={introRef}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ visibility: phase === 'intro' ? 'visible' : 'hidden' }}
            muted
            autoPlay
            playsInline
            preload="auto"
            poster={`${BASE}/aasu55-poster-${variant}.webp`}
            onTimeUpdate={(e) => {
              if (e.currentTarget.currentTime >= CTA_AT_SECONDS) setShowCta(true)
            }}
            onEnded={onIntroEnded}
          >
            {src('intro')}
          </video>
        </div>
      )}

      {/* CTA sits in the bottom band the film keeps clear of the logo */}
      <motion.div
        initial={false}
        animate={{ opacity: reduceMotion || showCta ? 1 : 0, y: reduceMotion || showCta ? 0 : 14 }}
        transition={{ duration: 0.9, ease: AASU_EASE }}
        className="absolute inset-x-0 bottom-[9svh] flex justify-center sm:bottom-[7svh]"
        style={{ pointerEvents: reduceMotion || showCta ? 'auto' : 'none' }}
      >
        <Button
          href="/about/history-legacy"
          variant="outlineLight"
          size="lg"
          className="border-aasu-white/70 backdrop-blur-sm"
          tabIndex={reduceMotion || showCta ? 0 : -1}
        >
          <span>Discover AASU at 55</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </motion.div>

      <a
        href="#main-after-hero"
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-aasu-white/70 transition-colors hover:text-aasu-white sm:block"
        aria-label="Scroll to content"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
      </a>

      {!reduceMotion && (
        <button
          type="button"
          onClick={toggle}
          className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-aasu-white/40 bg-black/15 text-aasu-white backdrop-blur-sm transition-colors hover:bg-black/30 sm:bottom-6 sm:right-6 cursor-pointer"
          aria-label={paused ? 'Play anniversary film' : 'Pause anniversary film'}
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
      <span id="main-after-hero" className="absolute bottom-0" aria-hidden="true" />
    </section>
  )
}

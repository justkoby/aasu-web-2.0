import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Pause, Play, X } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { ShareBar } from '@/components/news/ShareBar'
import { AppLink } from '@/components/ui/AppLink'
import africa from '@/data/africaPaths.json'
import speech from '@/data/endOfYear2026.json'
import { END_OF_YEAR_2026, getSpeechBySlug } from '@/data/newsMedia'
import { usePageMeta } from '@/hooks'
import { AASU_EASE } from '@/lib/motion'
import { cn } from '@/lib/utils'

const AUDIO = '/audio/end-of-year-message-2026.mp3'
const LENGTH = 319 // seconds; the file itself only loads when someone presses play
const img = (n: string) => `/images/end-of-year-2026/${n}.webp`
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

/** First line of the speech in each chapter, for the player's label and "Listen from here". */
const CHAPTERS = [
  { title: 'Greeting', from: 0 },
  { title: 'A Year of Transition', from: 2 },
  { title: 'The Heart of Our Work', from: 7 },
  { title: 'A Decade for Education', from: 10 },
  { title: 'Students as Partners', from: 14 },
  { title: 'With Gratitude', from: 22 },
  { title: 'Fifty-Five Years', from: 28 },
  { title: 'Looking Ahead', from: 31 },
  { title: 'A New Year', from: 33 },
]

const THEMES = [
  ['Education reform', 'edu-au', 'Panel at the Innovating Education in Africa 2026 conference'],
  ['Skills development', 'ylc-mic', 'A Youth Leadership Cohort delegate speaking'],
  ['Climate action', 'cl-plant', 'Students planting a tree'],
  ['Student mobility', 'mob-gdn', 'AASU with international mobility partners'],
  ['Democratic governance', 'sg-au', 'The Secretary General seated at an African Union session'],
  ['Gender equity', 'gen-girls', 'Schoolgirls smiling'],
  ['The future of work', 'work-tvet', 'Students at a technical and vocational skills fair'],
]

/** The Secretary General's own words. Each word carries its time in the recording so it can light up as he says it. */
function Say({ line, hot, className }: { line: number; hot?: string; className?: string }) {
  const { text, starts } = speech[line]
  const words = text.split(' ')
  const hotWords = hot?.split(' ') ?? []
  const at = hot ? words.findIndex((_, i) => hotWords.every((h, k) => words[i + k] === h)) : -1
  return (
    <p data-line={line} className={cn('max-w-3xl text-balance font-display text-2xl font-semibold leading-snug sm:text-3xl lg:text-4xl lg:leading-[1.22]', className)}>
      {words.map((w, i) => (
        <span key={i}>
          <span data-t={starts[i]} className={cn('eoy-word', at >= 0 && i >= at && i < at + hotWords.length && 'text-(--hot)')}>{w}</span>{' '}
        </span>
      ))}
    </p>
  )
}

/** A photo print tossed onto the page, as in the film. */
function Print({ name, alt, tilt, delay = 0, className, bw }: { name: string; alt: string; tilt: number; delay?: number; className?: string; bw?: boolean }) {
  return (
    <motion.img
      src={img(name)}
      alt={alt}
      loading="lazy"
      decoding="async"
      initial={{ opacity: 0, y: 90, rotate: tilt * 4 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: AASU_EASE }}
      className={cn('border-[6px] border-[#faf7f2] bg-[#faf7f2] object-cover shadow-2xl sm:border-8', bw && 'grayscale', className)}
    />
  )
}

/** Full-width photo that slowly settles as you scroll, with words over it. */
function Scene({ name, alt, bw, position = '50% 40%', children }: { name: string; alt: string; bw?: boolean; position?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1])
  return (
    <div ref={ref} className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-[#100b0c] text-white [--hot:#ffd9a0]">
      <motion.img
        src={img(name)}
        srcSet={`${img(`${name}-800`)} 800w, ${img(name)} 1600w`}
        sizes="100vw"
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ scale: still ? 1 : scale, objectPosition: position }}
        className={cn('absolute inset-0 -z-20 h-full w-full object-cover', bw && 'grayscale')}
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#100b0c]/95 via-[#100b0c]/60 to-[#100b0c]/15" />
      <Container className="space-y-6 py-14 lg:py-20">{children}</Container>
    </div>
  )
}

function Chapter({ n, onListen, className, children }: { n: number; onListen: (line: number) => void; className: string; children: ReactNode }) {
  const { title, from } = CHAPTERS[n]
  return (
    <section aria-labelledby={`chapter-${n}`} className={cn('overflow-hidden', className)}>
      <Container className="flex flex-wrap items-center justify-between gap-4 pt-16 lg:pt-24">
        <h2 id={`chapter-${n}`} className="font-display text-lg font-semibold sm:text-xl">
          <span className="mr-3 opacity-80">{n}</span>{title}
        </h2>
        <button type="button" onClick={() => onListen(from)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-current px-4 font-display text-sm font-semibold hover:bg-current/10 focus-visible:outline-current!">
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Listen from here
        </button>
      </Container>
      {children}
    </section>
  )
}

function Themes() {
  const [active, setActive] = useState(0)
  return (
    <div className="mt-14 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div role="group" aria-label="Areas of work in 2026" className="order-2 flex flex-wrap gap-2 lg:order-1 lg:flex-col lg:items-start lg:gap-0">
        {THEMES.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={cn(
              'min-h-11 cursor-pointer rounded-full border border-white/40 px-4 font-display text-base font-semibold transition-all duration-300 focus-visible:outline-white! lg:border-0 lg:px-0 lg:text-5xl lg:font-extrabold lg:leading-[1.3]',
              i === active ? 'bg-white text-[#2c0a0e] lg:translate-x-4 lg:bg-transparent lg:text-white' : 'text-white lg:text-white/60',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="relative order-1 aspect-[4/3] -rotate-2 overflow-hidden border-8 border-[#faf7f2] bg-[#faf7f2] shadow-2xl lg:order-2">
        {THEMES.map(([label, name, alt], i) => (
          <img key={label} src={img(name)} alt={i === active ? alt : ''} aria-hidden={i !== active} loading="lazy" decoding="async" className={cn('absolute inset-0 h-full w-full object-cover object-[50%_35%] transition-[opacity,scale] duration-500', i === active ? 'scale-100 opacity-100' : 'scale-110 opacity-0')} />
        ))}
      </div>
    </div>
  )
}

/** 2026 to 2035: the line draws itself as you scroll. */
function Decade() {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.35'] })
  return (
    <div ref={ref} role="img" aria-label="Timeline from 2026 to 2035" className="mt-14 flex items-center gap-4 font-display font-extrabold sm:gap-8">
      <span className="text-3xl sm:text-6xl lg:text-7xl">2026</span>
      <span className="relative flex h-4 flex-1 items-center justify-between">
        <motion.span style={{ scaleX: still ? 1 : scrollYProgress }} className="absolute inset-x-0 h-1 origin-left bg-[#cb3631]" />
        {Array.from({ length: 10 }, (_, i) => (
          <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 1 }} transition={{ delay: 0.15 + i * 0.09, type: 'spring', bounce: 0.5 }} className="relative h-2.5 w-2.5 rounded-full bg-[#cb3631] sm:h-4 sm:w-4" />
        ))}
      </span>
      <span className="text-3xl text-[#b32a26] sm:text-6xl lg:text-7xl">2035</span>
    </div>
  )
}

/** Every country lights up in turn when the map comes into view. */
function AfricaMap() {
  const ref = useRef<SVGSVGElement>(null)
  const lit = useInView(ref, { once: true, amount: 0.35 })
  return (
    <svg ref={ref} viewBox="0 0 958 1015" role="img" aria-label="Map of Africa" className="mx-auto w-full max-w-md lg:max-w-none">
      {africa.map((d, i) => (
        <path key={i} d={d} stroke="#143a26" strokeWidth="2.5" fill={lit ? '#f3eee6' : '#2b5a41'} style={{ transition: 'fill .5s', transitionDelay: `${((i * 37) % africa.length) * 28}ms` }} />
      ))}
    </svg>
  )
}

export default function EndOfYear2026Page() {
  const record = getSpeechBySlug(END_OF_YEAR_2026)!
  usePageMeta(record.title, record.summary)

  const root = useRef<HTMLDivElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const follow = useRef(true)
  const still = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [following, setFollowing] = useState(true)
  const [time, setTime] = useState(0)
  const [failed, setFailed] = useState(false)

  const setFollow = (on: boolean) => {
    follow.current = on
    setFollowing(on)
  }
  const play = (from?: number) => {
    const a = audio.current
    if (!a) return
    if (from !== undefined) a.currentTime = Math.max(0, from - 0.15)
    setOpen(true)
    setFailed(false)
    setFollow(true)
    a.play().catch((e: DOMException) => e.name !== 'AbortError' && setFailed(true))
  }
  const listenFrom = (line: number) => play(line ? speech[line].starts[0] : 0)

  // While he speaks: light up each word on time, and keep the sentence he is on in view.
  useEffect(() => {
    if (!playing || !root.current || !audio.current) return
    const words = [...root.current.querySelectorAll<HTMLElement>('[data-t]')]
    const times = words.map((w) => Number(w.dataset.t))
    let frame = 0
    let done = -1
    let line: Element | null = null
    const tick = () => {
      const now = audio.current?.currentTime ?? 0
      let n = times.findIndex((t) => t > now)
      if (n < 0) n = words.length
      if (n !== done) {
        words.forEach((w, i) => w.classList.toggle('is-said', i < n))
        done = n
      }
      const current = words[Math.max(0, n - 1)].closest('[data-line]')
      if (follow.current && current !== line) {
        current?.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' })
        line = current
      } else if (!follow.current) line = null
      frame = requestAnimationFrame(tick)
    }
    tick()
    // Scrolling by hand means "let me look around": stop moving the page until asked again.
    const stop = (e: Event) => {
      if (e instanceof KeyboardEvent && !['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) return
      if (e.target instanceof HTMLInputElement) return
      follow.current = false
      setFollowing(false)
    }
    const events = ['wheel', 'touchmove', 'keydown'] as const
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }))
    return () => {
      cancelAnimationFrame(frame)
      events.forEach((e) => window.removeEventListener(e, stop))
    }
  }, [playing, still])

  const chapter = CHAPTERS.filter((c) => speech[c.from].starts[0] <= time + 0.2).at(-1) ?? CHAPTERS[0]

  return (
    <div ref={root} data-playing={playing || undefined} className="eoy [--hot:#ff6a5e]">
      <audio
        ref={audio}
        src={AUDIO}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onError={() => setFailed(true)}
      />

      <section className="overflow-hidden bg-[#2c0a0e] text-white">
        <Container className="grid items-center gap-12 pb-20 pt-32 lg:min-h-svh lg:grid-cols-[1.15fr_1fr] lg:pb-16">
          <div>
            <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl">End of Year Message</h1>
            <p className="mt-5 font-display text-2xl sm:text-3xl">from the Secretary General</p>
            <p className="mt-6 inline-block bg-[#cb3631] px-4 py-1.5 font-display text-2xl font-bold">2026</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => play(0)} className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-white px-7 py-4 font-display text-base font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white! sm:text-lg">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" /> Listen to the message
              </button>
              <span className="font-display text-base text-white/85">{clock(LENGTH)}, in his own voice</span>
            </div>
          </div>
          <div className="relative mx-auto aspect-[5/6] w-full max-w-sm lg:max-w-md">
            <Print name="ylc-fun" alt="" tilt={-9} className="absolute left-[-6%] top-[4%] aspect-[4/3] w-[72%]" />
            <Print name="edu-kids" alt="" tilt={8} delay={0.15} className="absolute bottom-[2%] right-[-8%] aspect-[4/3] w-[70%]" />
            <Print name="sg-portrait" alt="Divine Edem Kwadzodeh, Secretary General of the All-Africa Students Union" tilt={2.5} delay={0.35} className="absolute left-[16%] top-[9%] h-[80%] w-[68%] object-top" />
          </div>
        </Container>
      </section>

      <Scene name="ylc-cheer" alt="Youth Leadership Cohort delegates cheering and raising country cards">
        <Say line={0} className="font-extrabold lg:text-6xl lg:leading-[1.08]" />
        <Say line={1} hot="walked this journey with us." className="text-xl sm:text-2xl lg:text-3xl" />
      </Scene>

      <Chapter n={1} onListen={listenFrom} className="bg-[#f3eee6] text-[#121212] [--hot:#b32a26]">
        <Container className="pb-16 lg:pb-24">
          <p aria-hidden="true" className="-mx-1 mt-4 flex justify-center font-display text-[33vw] font-extrabold leading-none tracking-[-0.06em] xl:text-[26rem]">
            {['ylc-smile', 'edu-kids', 'ylc-kente', 'ls-woman'].map((n, i) => (
              <motion.span key={n} initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.09, ease: AASU_EASE }} style={{ backgroundImage: `url(${img(n)})` }} className="bg-cover bg-center bg-clip-text px-[0.03em] text-transparent">
                {'2026'[i]}
              </motion.span>
            ))}
          </p>
          <Say line={2} hot="a year of transition." className="mx-auto mt-6 text-center text-4xl font-extrabold sm:text-5xl lg:text-6xl lg:leading-[1.08]" />
        </Container>
        <Scene name="inaug" position="50% 30%" alt="The new AASU leadership at the Inauguration and Honours Ceremony, 2026">
          <Say line={3} hot="new leadership" className="font-extrabold lg:max-w-5xl lg:text-5xl lg:leading-[1.1]" />
        </Scene>
        <Container className="grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div className="space-y-10">
            <Say line={4} hot="since 1972," />
            <Say line={5} className="text-xl sm:text-2xl lg:text-2xl" />
            <Say line={6} hot="renew the purpose" />
          </div>
          <div className="relative min-h-[26rem] lg:min-h-[38rem]">
            <Print bw name="h-rabat" alt="An earlier AASU summit in Rabat" tilt={-5} className="absolute left-0 top-0 aspect-[3/2] w-[78%]" />
            <Print bw name="h-group" alt="AASU members at an earlier training" tilt={4} delay={0.12} className="absolute right-0 top-[33%] aspect-[3/2] w-[74%]" />
            <Print bw name="h-delegates" alt="Delegates at an earlier AASU gathering" tilt={-3} delay={0.24} className="absolute bottom-0 left-[4%] aspect-[3/2] w-[74%]" />
          </div>
        </Container>
      </Chapter>

      <Chapter n={2} onListen={listenFrom} className="bg-[#2c0a0e] text-white">
        <Container className="pb-20 pt-12 lg:pb-28">
          <Say line={7} hot="heart of our work" className="max-w-5xl text-5xl font-extrabold leading-[1.02] sm:text-6xl sm:leading-[1.02] lg:text-8xl lg:leading-[1]" />
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Say line={8} className="lg:text-3xl" />
            <Say line={9} className="lg:text-3xl" />
          </div>
          <Themes />
        </Container>
      </Chapter>

      <Chapter n={3} onListen={listenFrom} className="bg-[#f3eee6] text-[#121212] [--hot:#b32a26]">
        <Container className="pb-20 pt-12 lg:pb-28">
          <Say line={10} className="text-xl sm:text-2xl lg:text-3xl" />
          <Say line={11} hot="Continental Education Strategy for Africa," className="mt-8 max-w-5xl font-extrabold sm:text-5xl lg:text-6xl lg:leading-[1.08]" />
          <Decade />
          <Say line={12} className="mt-14 lg:ml-auto" />
        </Container>
        <Scene name="ls-boys" alt="Students listening in a lecture hall">
          <Say line={13} hot="where are the students in this process?" className="max-w-5xl text-4xl font-extrabold sm:text-6xl sm:leading-[1.04] lg:text-7xl lg:leading-[1.02] [--hot:#fff]" />
        </Scene>
      </Chapter>

      <Chapter n={4} onListen={listenFrom} className="bg-[#9e181c] text-white [--hot:#ffd9a0]">
        <Container className="grid gap-14 pb-20 pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="space-y-10">
            <Say line={14} hot="cannot remain at the receiving end" className="font-extrabold sm:text-5xl lg:text-5xl lg:leading-[1.1]" />
            <Say line={15} hot="a meaningful role" />
          </div>
          <div className="relative min-h-[24rem] lg:min-h-[32rem]">
            <Print name="ylc-jamaica" alt="Delegates taking part in a Youth Leadership Cohort session" tilt={-5} className="absolute left-0 top-0 aspect-[3/2] w-[80%]" />
            <Print name="nels-mic" alt="A student leader presenting at a whiteboard" tilt={4} delay={0.12} className="absolute right-0 top-[30%] aspect-[3/2] w-[78%]" />
            <Print name="sg-repar" alt="The Secretary General listening during a policy dialogue" tilt={-2} delay={0.24} className="absolute bottom-0 left-[5%] aspect-[3/2] w-[76%]" />
          </div>
        </Container>
        <Container className="grid gap-10 pb-20 lg:grid-cols-2 lg:gap-16">
          <Say line={16} className="text-xl sm:text-2xl lg:text-3xl" />
          <Say line={17} className="text-xl sm:text-2xl lg:text-3xl" />
        </Container>
        <div className="bg-[#100b0c]">
          <Container className="py-16 lg:py-24">
            <Say line={18} hot="partners in Africa's development." className="max-w-4xl" />
            <motion.div initial="off" whileInView="on" viewport={{ once: true, amount: 0.2 }} className="mt-12 grid grid-cols-3 gap-2 sm:gap-5">
              {[['edu-write', 'Pupils writing together'], ['ylc-smile', 'A graduate of the Youth Leadership Cohort'], ['ylc-trio', 'Three Youth Leadership Cohort graduates']].map(([n, alt], i) => (
                <motion.div key={n} variants={{ off: { clipPath: 'inset(100% 0% 0% 0%)' }, on: { clipPath: 'inset(0% 0% 0% 0%)' } }} transition={{ duration: 0.9, delay: i * 0.12, ease: AASU_EASE }}>
                  <img src={img(n)} alt={alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover object-[50%_25%] lg:aspect-[4/5]" />
                </motion.div>
              ))}
            </motion.div>
          </Container>
        </div>
        <Scene bw name="edu-tent" alt="Pupils sitting close together under an open tent">
          <Say line={19} className="text-4xl font-extrabold sm:text-6xl lg:text-7xl lg:leading-[1.02]" />
          <Say line={20} className="text-xl sm:text-2xl lg:text-3xl" />
          <Say line={21} hot="uncertain" className="text-xl sm:text-2xl lg:text-3xl" />
        </Scene>
      </Chapter>

      <Chapter n={5} onListen={listenFrom} className="bg-[#143a26] text-white [--hot:#ffd23f]">
        <Container className="grid items-center gap-12 pb-20 pt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:pb-28">
          <Say line={22} hot="thank you for the trust" />
          <AfricaMap />
        </Container>
        <div className="bg-[#864e10]">
          <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
            <Print name="nels-shake2" alt="Partners greeting each other at a meeting" tilt={-3} className="aspect-[3/2] w-full" />
            <Say line={23} className="[--hot:#fff]" />
          </Container>
        </div>
        <Scene name="cl-beach2" alt="AASU volunteers at a beach clean-up">
          <Say line={24} hot="thank you for your service" />
          <Say line={25} className="text-xl sm:text-2xl lg:text-2xl" />
        </Scene>
        <div className="bg-[#2b1b47]">
          <Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-28">
            <div className="space-y-10">
              <Say line={26} hot="because of you." className="text-4xl font-extrabold sm:text-6xl sm:leading-[1.04] lg:text-7xl lg:leading-[1.02]" />
              <Say line={27} />
            </div>
            <Print name="gen-girls" alt="Schoolgirls smiling at the camera" tilt={3} className="mx-auto aspect-[4/5] w-full max-w-sm" />
          </Container>
        </div>
      </Chapter>

      <Chapter n={6} onListen={listenFrom} className="bg-[#9e181c] text-white">
        <Container className="pb-16 text-center">
          <p aria-hidden="true" className="flex justify-center overflow-hidden font-display text-[33vw] font-extrabold leading-none tracking-[-0.06em] xl:text-[26rem]">
            202
            <motion.span initial={{ y: '-50%' }} whileInView={{ y: '0%' }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.5, ease: AASU_EASE }} className="flex h-[2em] flex-col self-start [margin-bottom:-1em]">
              <span className="h-[1em]">7</span><span className="h-[1em]">6</span>
            </motion.span>
          </p>
          <Say line={28} className="mx-auto" />
        </Container>
        <div className="bg-[#f3eee6] text-[#121212] [--hot:#b32a26]">
          <Container className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
            <motion.img src="/images/end-of-year-2026/aasu-55.svg" alt="AASU 55th anniversary emblem, 1972 to 2027" loading="lazy" initial={{ scale: 0.7, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1, ease: AASU_EASE }} className="mx-auto w-full max-w-md" />
            <Say line={29} hot="55th anniversary." className="font-extrabold sm:text-5xl lg:text-6xl lg:leading-[1.05]" />
          </Container>
        </div>
        <div className="bg-[#2c0a0e]">
          <Container className="py-16 lg:py-24">
            <Say line={30} hot="solidarity, education, justice, and the advancement of students' rights." className="max-w-5xl" />
            <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              <Print bw name="h-signs" alt="Students holding campaign signs in earlier years" tilt={-3} className="aspect-[4/3] w-full" />
              <Print bw name="h-music" alt="A continental conference hall in earlier years" tilt={2} delay={0.08} className="aspect-[4/3] w-full lg:mt-10" />
              <Print bw name="h-climate" alt="Students at a march for climate action in earlier years" tilt={-2} delay={0.16} className="aspect-[4/3] w-full" />
              <Print bw name="h-chief" alt="AASU leaders with a traditional ruler in earlier years" tilt={3} delay={0.24} className="aspect-[4/3] w-full lg:mt-10" />
            </div>
          </Container>
        </div>
      </Chapter>

      <Chapter n={7} onListen={listenFrom} className="bg-[#864e10] text-white">
        <Container className="grid items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:pb-28">
          <Say line={31} className="lg:text-[2.1rem] [--hot:#fff]" />
          <Print name="ls-elders" alt="Two elders in traditional dress at an AASU event" tilt={3} className="aspect-[4/3] w-full" />
        </Container>
        <Scene name="ls-group" alt="AASU members together on the steps of a building" position="50% 30%">
          <Say line={32} hot="together." className="text-4xl font-extrabold sm:text-6xl sm:leading-[1.04] lg:text-7xl lg:leading-[1.02]" />
        </Scene>
      </Chapter>

      <section className="bg-[#2c0a0e] text-white">
        <Container className="space-y-12 py-20 lg:py-28">
          <Say line={33} hot="a peaceful festive season" className="max-w-4xl" />
          <Say line={34} hot="May 2027" className="max-w-4xl" />
          <Say line={35} className="max-w-5xl text-5xl font-extrabold leading-[1.02] sm:text-7xl sm:leading-[1] lg:text-8xl lg:leading-[0.98]" />
          <div>
            <p className="font-display text-xl font-bold sm:text-2xl">{record.speaker}</p>
            <p className="mt-1 text-base text-white/85">Secretary General, All-Africa Students Union</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {record.videoUrl && (
              <AppLink href={record.videoUrl} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 py-3 font-display text-base font-semibold text-[#121212] hover:bg-white/85 focus-visible:outline-white!">
                <Play className="h-4 w-4 fill-current" aria-hidden="true" /> Watch the film
              </AppLink>
            )}
            <AppLink href="/news/speeches" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/60 px-6 py-3 font-display text-base font-semibold hover:border-white focus-visible:outline-white!">
              All speeches <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </AppLink>
            <ShareBar title={record.title} />
          </div>
        </Container>
      </section>

      {open && (
        <div role="region" aria-label="Message player" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-3xl bg-[#121212] px-3 py-2.5 text-white shadow-2xl ring-1 ring-white/20 sm:bottom-5 sm:px-4">
          <div className="flex items-center gap-3">
            <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => (playing ? audio.current?.pause() : play())} className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-[#cb3631] hover:bg-[#b32a26] focus-visible:outline-white!">
              {playing ? <Pause className="h-5 w-5 fill-current" aria-hidden="true" /> : <Play className="h-5 w-5 fill-current" aria-hidden="true" />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="flex items-center justify-between gap-3 font-display text-sm font-semibold">
                <span className="truncate" role={failed ? 'alert' : undefined}>{failed ? 'The audio could not load. Please try again.' : chapter.title}</span>
                <span className="shrink-0 tabular-nums text-white/80">{clock(time)} / {clock(LENGTH)}</span>
              </p>
              <input
                type="range"
                min={0}
                max={LENGTH}
                step={1}
                value={time}
                aria-label="Position in the message"
                aria-valuetext={`${clock(time)}, ${chapter.title}`}
                onChange={(e) => {
                  const t = Number(e.target.value)
                  setTime(t)
                  if (audio.current) audio.current.currentTime = t
                }}
                className="h-6 w-full cursor-pointer accent-[#e63428]"
              />
            </div>
            <button type="button" aria-label="Close player" onClick={() => { audio.current?.pause(); setOpen(false) }} className="grid h-11 w-9 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-white!">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          {playing && !following && (
            <button type="button" onClick={() => setFollow(true)} className="absolute -top-13 left-1/2 min-h-11 -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-full bg-white px-5 font-display text-sm font-semibold text-[#121212] shadow-xl hover:bg-white/90">
              Follow his words
            </button>
          )}
        </div>
      )}
    </div>
  )
}


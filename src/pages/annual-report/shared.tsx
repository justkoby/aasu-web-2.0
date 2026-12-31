import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { AnimatedStatCounter } from '@/components/membership/AnimatedStatCounter'
import { SectionHeading } from '@/components/ui'
import type { ReportStat } from '@/data/annualReport'
import { cn } from '@/lib/utils'

export function Stat({ stat, className }: { stat: ReportStat; className?: string }) {
  return (
    <span className={cn('block font-display font-semibold tracking-tight tabular-nums', className)}>
      {stat.prefix}
      <AnimatedStatCounter value={stat.value} suffix={stat.suffix} grouped />
    </span>
  )
}

export function ReadMore({ label, paragraphs }: { label: string; paragraphs: string[] }) {
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-3 font-display text-sm font-semibold [&::-webkit-details-marker]:hidden">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-aasu-red text-white">
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </span>
        {label}
      </summary>
      <div className="mt-6 max-w-prose space-y-4 text-base leading-relaxed opacity-90">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </details>
  )
}

function QuoteWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.3, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

/** Quote whose words light up as it scrolls into view. */
export function ScrollQuote({ quote }: { quote: string }) {
  const ref = useRef<HTMLQuoteElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = quote.split(' ')
  return (
    <blockquote ref={ref} className="font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-[2.6rem] lg:leading-[1.2]">
      {reduced
        ? quote
        : words.map((w, i) => (
            <QuoteWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
          ))}
    </blockquote>
  )
}

/** Heading with previous/next buttons above a snapping row of cards. */
export function CardCarousel({ title, description, label, children }: { title: string; description: string; label: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null)
  const move = (dir: number) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <>
      <SectionHeading
        title={title}
        description={description}
        action={
          <div className="flex gap-2">
            {([[-1, `Previous ${label}`, ArrowLeft], [1, `Next ${label}`, ArrowRight]] as const).map(([dir, name, Icon]) => (
              <button key={name} type="button" aria-label={name} onClick={() => move(dir)} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-border-subtle text-ink hover:border-ink">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </button>
            ))}
          </div>
        }
      />
      <ul ref={track} tabIndex={0} aria-label={`${title}, scrollable`} className="relative mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none]">
        {children}
      </ul>
    </>
  )
}

/** Sticky in-page links under the hero. */
export function SectionNav({ items }: { items: string[][] }) {
  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-y border-border-subtle bg-surface/95 backdrop-blur-md">
      <Container className="flex gap-6 overflow-x-auto [scrollbar-width:none]">
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="shrink-0 py-3.5 font-display text-sm font-medium text-ink-secondary hover:text-aasu-red focus-visible:-outline-offset-2!">
            {label}
          </a>
        ))}
      </Container>
    </nav>
  )
}

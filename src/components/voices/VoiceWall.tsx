import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import { AppLink } from '@/components/ui/AppLink'
import { PlayerDialog } from '@/components/ui/PlayerDialog'
import type { Voice } from '@/data/studentVoices'
import { cn } from '@/lib/utils'

/** People speaking, as short silent loops. Choosing one opens the full video with sound and captions.
    `open` is the slug of a video to start with; `children` are extra list items after the videos. */
export function VoiceWall({ voices, open, className, children }: { voices: Voice[]; open?: string | null; className?: string; children?: ReactNode }) {
  const list = useRef<HTMLUListElement>(null)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [playing, setPlaying] = useState<Voice | null>(() => voices.find((v) => v.slug === open) ?? null)
  const still = paused || playing !== null

  // Loops load and run only while they are on screen
  useEffect(() => {
    const videos = list.current?.querySelectorAll('video') ?? []
    if (still) return videos.forEach((v) => v.pause())
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        const video = target as HTMLVideoElement
        if (isIntersecting) video.play().catch(() => {}) // the cover stays if the browser blocks autoplay
        else video.pause()
      }),
    )
    videos.forEach((v) => observer.observe(v))
    return () => observer.disconnect()
  }, [still, voices])

  return (
    <div className={className}>
      <ul ref={list} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {voices.map((v) => (
          <li key={v.slug}>
            <button
              type="button"
              onClick={() => setPlaying(v)}
              aria-label={`Watch ${v.name}: ${v.line}`}
              className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#101114] text-left text-white focus-visible:outline-white! sm:rounded-3xl"
            >
              <video src={v.loop} poster={v.poster} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden="true" />
              <span className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white text-[#121212] transition-transform group-hover:scale-110 sm:right-4 sm:top-4" aria-hidden="true">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                <span className="block font-display text-base font-bold leading-tight sm:text-xl">{v.line}</span>
                <span className="mt-1.5 block text-xs leading-snug text-white/90 sm:text-sm">{v.name}</span>
              </span>
            </button>
          </li>
        ))}
        {children}
      </ul>
      <button type="button" onClick={() => setPaused(!paused)} className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 font-display text-sm font-semibold hover:underline focus-visible:outline-white!">
        {paused ? <Play className="h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4 fill-current" aria-hidden="true" />}
        {paused ? 'Play the moving pictures' : 'Pause the moving pictures'}
      </button>

      {playing && (
        <PlayerDialog title={playing.name} onClose={() => setPlaying(null)} className={cn(playing.wide && 'w-[min(56rem,calc(100vw-2rem))]')}>
          <video controls autoPlay playsInline poster={playing.wide ? undefined : playing.poster} className="min-h-0 w-full flex-1 bg-black object-contain">
            <source src={playing.src} type="video/mp4" />
            <track kind="captions" src={playing.captions} srcLang="en" label="English" default />
            {playing.portuguese && <track kind="captions" src={playing.captions.replace('.vtt', '.pt.vtt')} srcLang="pt" label="Português" />}
          </video>
          <div className="shrink-0 px-5 py-4">
            <p className="font-display text-lg font-bold leading-snug">{playing.name}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-white/85">{playing.role}</p>
            {playing.report && (
              <AppLink href={playing.report} className="mt-2 inline-flex min-h-11 items-center font-display text-sm font-semibold underline underline-offset-4">Read about it in the annual report</AppLink>
            )}
          </div>
        </PlayerDialog>
      )}
    </div>
  )
}

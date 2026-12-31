import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import type { InstagramReel } from '@/data/newsMedia'

/** Swipeable row of reels that play here in Instagram's own player. Nothing loads from Instagram until one is opened.
    `open` is the id of a reel to start with. */
export function ReelRow({ reels, open }: { reels: InstagramReel[]; open?: string | null }) {
  const row = useRef<HTMLUListElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [playing, setPlaying] = useState<InstagramReel | null>(() => reels.find((r) => r.id === open) ?? null)

  useEffect(() => {
    if (!playing) return
    dialog.current?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [playing])

  const scroll = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <div className="relative">
      <ul
        ref={row}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {reels.map((reel) => (
          <li key={reel.id} className="w-[62%] shrink-0 snap-start sm:w-56 lg:w-[calc((100%-4rem)/5)]">
            <button
              type="button"
              onClick={() => setPlaying(reel)}
              aria-label={`Play reel: ${reel.title}`}
              className="group relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#101114] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aasu-red"
            >
              <img src={reel.thumbnail} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]" loading="lazy" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" aria-hidden="true" />
              <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-aasu-red text-white shadow-lg transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="line-clamp-3 block font-display text-base font-bold leading-snug text-white">{reel.title}</span>
                <span className="mt-1 block truncate text-xs text-white/80">@{reel.account}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {/* Mouse users can't swipe, so larger screens get arrows */}
      {([[-1, 'Previous reels', ChevronLeft, '-left-5'], [1, 'More reels', ChevronRight, '-right-5']] as const).map(([dir, name, Icon, side]) => (
        <button
          key={name}
          type="button"
          onClick={() => scroll(dir)}
          aria-label={name}
          className={`absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border-subtle bg-surface-card text-ink shadow-md transition-colors hover:text-aasu-red sm:grid ${side}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </button>
      ))}

      {playing && (
        <dialog
          ref={dialog}
          aria-label={playing.title}
          onClose={() => setPlaying(null)}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto w-[min(26rem,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-[#101114] p-0 text-white backdrop:bg-black/80"
        >
          <div className="flex h-[min(52rem,90svh)] flex-col">
            <div className="flex items-center justify-between gap-3 py-2 pl-5 pr-2">
              <a href={playing.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-display text-sm font-semibold hover:underline">
                Open on Instagram <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full hover:bg-white/15">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <iframe src={`${playing.url}embed/`} title={playing.title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="min-h-0 w-full flex-1 border-0 bg-white" />
          </div>
        </dialog>
      )}
    </div>
  )
}

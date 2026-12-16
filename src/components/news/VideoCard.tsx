import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import type { VideoMediaRecord } from '@/data/newsMedia'

// Shows a poster until clicked, so YouTube only loads for visitors who choose to watch.
export function VideoCard({ video }: { video: VideoMediaRecord }) {
  const [playing, setPlaying] = useState(false)

  return (
    <article className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-card">
      <div className="aspect-video bg-[#101114]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
          >
            <img
              src={video.posterImage}
              alt={video.posterAlt}
              className="h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <span className="absolute inline-flex items-center gap-2 rounded-full bg-aasu-red px-5 py-3 font-display text-xs font-semibold text-aasu-white shadow-xl">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Play Video</span>
            </span>
          </button>
        )}
      </div>

      <div className="p-6">
        <span className="font-display text-xs font-semibold text-aasu-red">
          {video.date} · {video.location}
        </span>
        <h3 className="mt-2 font-display text-lg font-bold text-ink">
          {video.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {video.description}
        </p>
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-ink hover:text-aasu-red"
        >
          <span>Open on YouTube</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-aasu-red" aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Photo {
  src: string
  alt: string
}

/** Photos drifting past in opposite directions: columns moving up and down, or rows moving sideways. */
export function PhotoDrift({ groups, axis = 'y', className }: { groups: Photo[][]; axis?: 'x' | 'y'; className?: string }) {
  const [paused, setPaused] = useState(false)
  const x = axis === 'x'
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className={cn('flex gap-3 sm:gap-4', x ? 'flex-col' : 'h-full')}>
        {groups.map((photos, g) => (
          <div key={g} className={cn(x ? 'flex' : 'min-w-0 flex-1')}>
            <div
              className={cn('flex', x ? 'photo-drift-x w-max' : 'photo-drift-y flex-col')}
              style={{ animationDirection: g % 2 ? 'reverse' : 'normal', animationPlayState: paused ? 'paused' : 'running', animationDuration: `${photos.length * 9 + g * 6}s` }}
            >
              {/* The second copy makes the loop seamless */}
              {[0, 1].map((copy) =>
                photos.map((p) => (
                  <img
                    key={`${copy}${p.src}`}
                    src={p.src}
                    alt={copy ? '' : p.alt}
                    aria-hidden={copy ? true : undefined}
                    className={cn('rounded-2xl object-cover', x ? 'mr-3 h-44 w-auto max-w-none sm:mr-4 sm:h-64' : 'mb-3 aspect-[4/5] w-full sm:mb-4')}
                  />
                )),
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play the moving photos' : 'Pause the moving photos'}
        className="absolute bottom-4 right-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/65 text-white hover:bg-black focus-visible:outline-white! motion-reduce:hidden"
      >
        {paused ? <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" /> : <Pause className="h-4 w-4 fill-current" aria-hidden="true" />}
      </button>
    </div>
  )
}

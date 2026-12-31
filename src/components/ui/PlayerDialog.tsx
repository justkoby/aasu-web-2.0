import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Full-screen backdrop with a video inside. Closes with Escape, the close button or a click outside. */
export function PlayerDialog({ title, header, onClose, className, children }: { title: string; header?: ReactNode; onClose: () => void; className?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className={cn('m-auto w-[min(26rem,calc(100vw-2rem))] overflow-hidden rounded-3xl bg-[#101114] p-0 text-white backdrop:bg-black/80', className)}
    >
      <div className="flex max-h-[90svh] flex-col">
        <div className="flex items-center justify-between gap-3 py-2 pl-5 pr-2">
          {header}
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="ml-auto grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

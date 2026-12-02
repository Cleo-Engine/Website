import { useEffect, useId, useRef } from 'react'
import { Maximize2, X } from 'lucide-react'
import type { Media } from '../content/media'
import { useReducedMotion } from '../lib/hooks'
import { cn } from '../lib/cn'

export type LightboxItem = { media: Media; caption?: string }

/**
 * One picture or clip at full size, in a modal dialog: for footage of Studio and the Creator, whose panels are too
 * small to read in a page-sized frame. Esc, the close button or a click outside the footage closes it, and focus
 * goes back to whatever opened it. A clip gets the browser's controls.
 */
export function Lightbox({ item, onClose }: { item: LightboxItem | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()
  const captionId = useId()

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (item && !d.open) d.showModal()
    if (!item && d.open) d.close()
  }, [item])

  const media = item?.media
  return (
    <dialog
      ref={dialog}
      className='lightbox'
      aria-label={media?.alt}
      aria-describedby={item?.caption ? captionId : undefined}
      onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}
    >
      {media && (
        <div className='flex flex-col gap-3'>
          <div className='flex items-start justify-between gap-4'>
            <p id={captionId} className='pt-1.5 text-sm leading-relaxed text-pretty text-fg/85'>{item.caption}</p>
            <button
              type='button'
              onClick={() => dialog.current?.close()}
              className='grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15'
              aria-label='Close'
            >
              <X size={18} />
            </button>
          </div>
          <div className='overflow-hidden rounded-xl border border-white/10 bg-panel shadow-2xl shadow-black/70'>
            {media.kind === 'video' ? (
              <video
                key={media.src}
                src={media.src}
                poster={media.poster}
                width={media.width}
                height={media.height}
                controls
                muted
                loop
                playsInline
                autoPlay={!reduced}
                className='mx-auto block h-auto max-h-[calc(100dvh-7rem)] w-auto max-w-full'
              />
            ) : (
              <img
                key={media.src}
                src={media.src}
                width={media.width}
                height={media.height}
                alt={media.alt}
                decoding='async'
                className='mx-auto block h-auto max-h-[calc(100dvh-7rem)] w-auto max-w-full'
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

/** The small round button on a frame that opens its footage in the lightbox. */
export function ExpandButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      type='button'
      onClick={onClick}
      aria-label='View full size'
      title='View full size'
      className={cn(
        'grid size-8 place-items-center rounded-full border border-white/15 bg-black/55 text-white/90 backdrop-blur transition hover:bg-black/75',
        className,
      )}
    >
      <Maximize2 size={14} aria-hidden />
    </button>
  )
}

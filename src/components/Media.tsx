import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import type { BackdropMedia, Media as MediaItem, VideoMedia } from '../content/media'
import { useInView, useReducedMotion, useSwipe } from '../lib/hooks'
import { cn } from '../lib/cn'
import { ExpandButton, Lightbox } from './Lightbox'

/**
 * A muted clip on loop, the way a GIF plays, but only while it is on screen (and `active`). Under
 * reduced motion it waits on its poster until the visitor presses play. Its pause button is there for
 * everyone: anything that moves for more than five seconds should be stoppable.
 */
export function LoopVideo({
  media,
  className,
  active = true,
  fit = 'cover',
}: {
  media: VideoMedia
  className?: string
  active?: boolean
  fit?: 'cover' | 'contain'
}) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: '200px' })
  const video = useRef<HTMLVideoElement>(null)
  const [choice, setChoice] = useState<'auto' | 'play' | 'pause'>('auto')
  const wanted = choice === 'play' || (choice === 'auto' && !reduced)
  const playing = inView && active && wanted

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (playing) v.play().catch(() => { /* autoplay refused: the poster stays */ })
    else v.pause()
  }, [playing])

  return (
    <div ref={ref} className={cn('group/video relative h-full w-full', className)}>
      <video
        ref={video}
        src={media.src}
        poster={media.poster}
        width={media.width}
        height={media.height}
        muted
        loop
        playsInline
        preload='none'
        aria-label={media.alt}
        className={cn('block h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain')}
      />
      <button
        type='button'
        onClick={() => setChoice(wanted ? 'pause' : 'play')}
        aria-label={wanted ? 'Pause clip' : 'Play clip'}
        className={cn(
          'absolute right-3 bottom-3 z-10 grid size-8 place-items-center rounded-full border border-white/15 bg-black/55 text-white/90 backdrop-blur transition',
          'hover:bg-black/75 focus-visible:opacity-100',
          wanted ? 'opacity-0 group-hover/video:opacity-100' : 'opacity-100',
        )}
      >
        {wanted ? <Pause size={14} /> : <Play size={14} className='translate-x-px' />}
      </button>
    </div>
  )
}

/**
 * A muted loop filling its box behind content, such as the hero's. It is decorative (hidden from screen readers),
 * plays only while on screen, and picks the first of its sources whose media query matches. `children` are drawn
 * over it (scrims, tints); the pause button sits on top of them, always visible, since nothing else can stop a
 * background. Under reduced motion it waits on its poster unless `playUnderReducedMotion`.
 */
export function BackdropVideo({
  backdrop,
  className,
  children,
  playUnderReducedMotion = false,
  buttonClassName,
}: {
  backdrop: BackdropMedia
  className?: string
  children?: ReactNode
  playUnderReducedMotion?: boolean
  buttonClassName?: string
}) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>()
  const video = useRef<HTMLVideoElement>(null)
  const [choice, setChoice] = useState<'auto' | 'play' | 'pause'>('auto')
  const wanted = choice === 'play' || (choice === 'auto' && (!reduced || playUnderReducedMotion))
  const playing = inView && wanted

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (playing) v.play().catch(() => { /* autoplay refused: the poster stays */ })
    else v.pause()
  }, [playing])

  return (
    <div ref={ref} className={cn('absolute inset-0', className)}>
      <video
        ref={video}
        poster={backdrop.poster}
        width={backdrop.width}
        height={backdrop.height}
        muted
        loop
        playsInline
        preload='auto'
        aria-hidden
        tabIndex={-1}
        className='absolute inset-0 h-full w-full object-cover'
      >
        {backdrop.sources.map(s => <source key={s.src} src={s.src} media={s.media} type='video/mp4' />)}
      </video>
      {children}
      <button
        type='button'
        onClick={() => setChoice(wanted ? 'pause' : 'play')}
        aria-label={wanted ? 'Pause the background video' : 'Play the background video'}
        title={wanted ? 'Pause the background video' : 'Play the background video'}
        className={cn(
          'absolute z-10 grid size-9 place-items-center rounded-full border border-white/15 bg-black/45 text-white/85 backdrop-blur transition hover:bg-black/70 hover:text-white',
          buttonClassName,
        )}
      >
        {wanted ? <Pause size={15} aria-hidden /> : <Play size={15} className='translate-x-px' aria-hidden />}
      </button>
    </div>
  )
}

/** A picture or a clip, filling its box. */
export function MediaView({
  media,
  className,
  active = true,
  priority = false,
  fit = 'cover',
}: {
  media: MediaItem
  className?: string
  active?: boolean
  priority?: boolean
  fit?: 'cover' | 'contain'
}) {
  if (media.kind === 'video') return <LoopVideo media={media} className={className} active={active} fit={fit} />
  return (
    <img
      src={media.src}
      width={media.width}
      height={media.height}
      alt={media.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding='async'
      className={cn('block h-full w-full', fit === 'cover' ? 'object-cover' : 'object-contain', className)}
    />
  )
}

/**
 * Previous and next buttons on a frame's sides. They show while the mouse is over the frame (its `group/frame`) or
 * while one has keyboard focus. Touch screens never show them: there a swipe on the frame does the same.
 */
export function FrameArrows({
  onPrev,
  onNext,
  prevLabel = 'Previous',
  nextLabel = 'Next',
}: {
  onPrev: () => void
  onNext: () => void
  prevLabel?: string
  nextLabel?: string
}) {
  const button =
    'absolute top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/55 ' +
    'text-white/90 backdrop-blur transition hover:scale-105 hover:bg-black/75 opacity-0 group-hover/frame:opacity-100 ' +
    'focus-visible:opacity-100 pointer-coarse:hidden'
  return (
    <>
      <button type='button' onClick={onPrev} aria-label={prevLabel} title={prevLabel} className={cn(button, 'left-3')}>
        <ChevronLeft size={20} aria-hidden />
      </button>
      <button type='button' onClick={onNext} aria-label={nextLabel} title={nextLabel} className={cn(button, 'right-3')}>
        <ChevronRight size={20} aria-hidden />
      </button>
    </>
  )
}

/**
 * Several pictures and clips in one frame, crossfading every `interval` ms while the frame is on screen.
 * Stills drift in slowly; only the clip on show plays. The dots, the arrows on the frame's sides (on hover) and a
 * swipe (on touch screens) pick one by hand. `expandable` adds a button that opens the one on show at full size,
 * and the reel waits until it is closed.
 */
export function MediaReel({
  items,
  interval = 6500,
  className,
  frameClassName,
  showCaption = true,
  priority = false,
  expandable = false,
}: {
  items: { media: MediaItem; caption: string; fit?: 'cover' | 'contain' }[]
  interval?: number
  className?: string
  frameClassName?: string
  showCaption?: boolean
  priority?: boolean
  expandable?: boolean
}) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 })
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const current = items[index]
  const several = items.length > 1
  const go = (step: number) => setIndex(i => (i + step + items.length) % items.length)
  const swipe = useSwipe(() => go(-1), () => go(1))

  useEffect(() => {
    if (!inView || reduced || hovered || expanded || items.length < 2) return
    const t = window.setTimeout(() => setIndex(i => (i + 1) % items.length), interval)
    return () => window.clearTimeout(t)
  }, [inView, reduced, hovered, expanded, index, interval, items.length])

  return (
    <figure ref={ref} className={cn('flex flex-col gap-3', className)}
            onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div
        className={cn(
          'group/frame relative overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-2xl shadow-black/50',
          several && 'touch-pan-y',
          frameClassName,
        )}
        {...(several ? swipe : {})}
      >
        {items.map((item, i) => {
          const on = i === index
          return (
            <div
              key={item.media.src}
              aria-hidden={!on}
              className={cn(
                'fade-slide absolute inset-0',
                on ? 'opacity-100' : 'pointer-events-none opacity-0',
                // Stills drift in as they take their turn; a lone still is shown whole, edges included.
                item.media.kind === 'image' && items.length > 1 && (on && !reduced ? 'scale-[1.045]' : 'scale-100'),
              )}
            >
              <MediaView media={item.media} active={on && !expanded} priority={priority && i === 0} fit={item.fit} />
            </div>
          )
        })}
        <div className='pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 ring-inset' />
        {expandable && <ExpandButton onClick={() => setExpanded(true)} className='absolute top-3 right-3 z-10' />}
        {several && <FrameArrows onPrev={() => go(-1)} onNext={() => go(1)} />}
      </div>
      {(showCaption || items.length > 1) && (
        <figcaption className='flex items-start justify-between gap-4 px-1'>
          {showCaption ? <p className='min-h-[2.5rem] text-sm leading-relaxed text-muted' aria-live='polite'>{current.caption}</p> : <span />}
          {items.length > 1 && (
            <div className='flex shrink-0 items-center gap-1.5 pt-1.5'>
              {items.map((item, i) => (
                <button
                  key={item.media.src}
                  type='button'
                  onClick={() => setIndex(i)}
                  aria-label={`Show: ${item.caption}`}
                  aria-current={i === index}
                  className={cn('h-1.5 rounded-full transition-all', i === index ? 'w-6 bg-glow' : 'w-1.5 bg-white/25 hover:bg-white/50')}
                />
              ))}
            </div>
          )}
        </figcaption>
      )}
      {expandable && <Lightbox item={expanded ? current : null} onClose={() => setExpanded(false)} />}
    </figure>
  )
}

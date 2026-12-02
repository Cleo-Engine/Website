import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { ExpandButton, Lightbox } from '../components/Lightbox'
import { FrameArrows, LoopVideo, MediaView } from '../components/Media'
import { Reveal, SectionHeading } from '../components/Reveal'
import { site } from '../content/site'
import { moreEditors, studioViews } from '../content/studio'
import { useInView, useReducedMotion, useSwipe } from '../lib/hooks'
import { newTab } from '../lib/links'
import { cn } from '../lib/cn'

/** How long each view stays before the tour moves on by itself. */
const ADVANCE_MS = 7000

/** Every tab: one per screenshot, then "…and much more", which shows a grid of the other editors in the frame. */
const tabList = [...studioViews, moreEditors]
const MORE = studioViews.length

/**
 * "Inside Studio": one editor at a time, picked from a tab list (vertical beside the frame on wide screens, a
 * scrolling strip above it on narrow ones), the arrows on the frame's sides or a swipe across it. Until the visitor picks one, the tour moves on by itself while it is on
 * screen; the bar under the current tab is the clock, so it pauses with it on hover or focus. Never under reduced
 * motion.
 */
export function StudioTour() {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const panelId = `${id}-panel`
  const tabId = (i: number) => `${id}-tab-${i}`
  const onMore = index === MORE
  const view = onMore ? undefined : studioViews[index]
  const touring = !picked && !reduced
  const running = touring && inView && !hovered && !focused && !expanded

  // On the narrow strip, keep the current tab in sight as the tour moves on.
  useEffect(() => {
    const strip = list.current
    const tab = tabs.current[index]
    if (!strip || !tab || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' })
  }, [index, reduced])

  const pick = (i: number, focus = false) => {
    setPicked(true)
    setIndex(i)
    if (focus) tabs.current[i]?.focus()
  }
  /** The arrows on the frame and a swipe across it step through the tabs, the same as picking one. */
  const step = (by: number) => pick((index + by + tabList.length) % tabList.length)
  const swipe = useSwipe(() => step(-1), () => step(1))

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = tabList.length
    const step: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }
    let next = -1
    if (e.key in step) next = (index + step[e.key] + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    if (next < 0) return
    e.preventDefault()
    pick(next, true)
  }

  return (
    <section id='studio' className='relative isolate overflow-hidden py-24 sm:py-32'>
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_35%,rgb(45_45_119/0.35),transparent_70%)]' aria-hidden />
      <SectionHeading
        eyebrow='Inside Studio'
        title={<>Every part of your game. <span className='text-gradient'>One workspace.</span></>}
        lead='Each part of a game has its own editor in Studio, and every one of them previews with the engine your players get. Here are seven of them, captured in the current build.'
        className='px-5'
      />

      <Reveal className='mx-auto mt-14 max-w-7xl px-5 sm:px-8'>
        {/* A mouse resting on the tour holds it (a touch has no "leave", so it would hold it for good). */}
        <div
          ref={ref}
          className='grid gap-6 lg:grid-cols-[16.5rem_1fr] lg:gap-10'
          onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true) }}
          onPointerLeave={e => { if (e.pointerType === 'mouse') setHovered(false) }}
        >
          <div
            ref={list}
            role='tablist'
            aria-label='Studio’s editors'
            onKeyDown={onKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
            className='relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0'
          >
            {tabList.map((v, i) => {
              const on = i === index
              return (
                <button
                  key={v.label}
                  ref={el => { tabs.current[i] = el }}
                  id={tabId(i)}
                  type='button'
                  role='tab'
                  aria-selected={on}
                  aria-controls={panelId}
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(i)}
                  className={cn(
                    'group relative flex shrink-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition lg:py-3',
                    on ? 'border-highlight/40 bg-highlight/10 text-white' : 'border-transparent text-muted hover:bg-white/5 hover:text-white',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-9 shrink-0 place-items-center rounded-lg border transition',
                      on ? 'border-highlight/40 bg-gradient-to-b from-highlight/35 to-edge/50 text-[#d3d3ff]' : 'border-white/10 bg-white/4 text-glow/80',
                    )}
                  >
                    <v.icon size={18} aria-hidden />
                  </span>
                  <span className='min-w-0'>
                    <span className='block text-[15px] font-medium whitespace-nowrap'>{v.label}</span>
                    <span className='hidden text-xs leading-snug text-dim lg:block'>{v.line}</span>
                  </span>
                  {on && touring && (
                    <span className='absolute inset-x-3 bottom-1 h-0.5 overflow-hidden rounded-full bg-white/10' aria-hidden>
                      <span
                        key={index}
                        className={cn('tour-progress block h-full rounded-full bg-highlight/80', !running && 'is-paused')}
                        style={{ '--tour-duration': `${ADVANCE_MS}ms` } as CSSProperties}
                        onAnimationEnd={() => setIndex(n => (n + 1) % tabList.length)}
                      />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div id={panelId} role='tabpanel' aria-labelledby={tabId(index)} className='min-w-0'>
            <div className='relative'>
              <div className='absolute inset-8 -z-10 rounded-[2.5rem] bg-highlight/20 blur-3xl' aria-hidden />
              {/* On narrow screens the editors' grid is taller than a screenshot, so the frame grows to hold it. */}
              <div
                className={cn(
                  'group/frame relative aspect-[1918/1030] touch-pan-y overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-2xl shadow-black/50',
                  onMore && 'max-lg:aspect-auto',
                )}
                {...swipe}
              >
                {studioViews.map((v, i) => {
                  const on = i === index
                  return (
                    <div key={v.id} aria-hidden={!on} className={cn('fade-slide absolute inset-0', on ? 'opacity-100' : 'pointer-events-none opacity-0')}>
                      <MediaView media={v.media} className='object-top' />
                      {v.inset && (
                        <div className='absolute right-3 bottom-3 aspect-video w-[44%] overflow-hidden rounded-xl border border-white/20 bg-ink shadow-2xl shadow-black/70 sm:right-4 sm:bottom-4 sm:w-[36%]'>
                          <LoopVideo media={v.inset.media} active={on && !expanded} />
                          <span className='pointer-events-none absolute top-2 left-2 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.18em] text-white/90 uppercase backdrop-blur'>
                            {v.inset.label}
                          </span>
                        </div>
                      )}
                    </div>
                  )
                })}
                <div
                  aria-hidden={!onMore}
                  className={cn(
                    'fade-slide inset-0 lg:absolute',
                    onMore ? 'relative opacity-100' : 'pointer-events-none absolute opacity-0',
                  )}
                >
                  <MoreGrid />
                </div>
                <div className='pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 ring-inset' />
                {view && <ExpandButton onClick={() => setExpanded(true)} className='absolute top-3 right-3 z-10' />}
                <FrameArrows onPrev={() => step(-1)} onNext={() => step(1)} prevLabel='Previous editor' nextLabel='Next editor' />
              </div>
            </div>

            <div key={index} className='tour-in mt-7 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10'>
              <div>
                <h3 className='font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl'>{(view ?? moreEditors).title}</h3>
                <p className='mt-3 leading-relaxed text-muted'>{(view ?? moreEditors).body}</p>
              </div>
              {view ? (
                <ul className='space-y-2.5 lg:pt-1'>
                  {view.points.map(point => (
                    <li key={point} className='flex gap-3 text-[15px] leading-snug text-fg/90'>
                      <Check size={18} className='mt-0.5 shrink-0 text-highlight' aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className='flex items-start lg:justify-end lg:pt-2'>
                  <a
                    {...newTab}
                    href={site.studioUrl}
                    className='group inline-flex h-12 items-center gap-2 rounded-full border border-highlight/40 bg-highlight/10 px-6 font-medium text-white transition hover:border-highlight/70 hover:bg-highlight/20'
                  >
                    {moreEditors.link.label}
                    <ArrowUpRight size={18} className='transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5' aria-hidden />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>

      <Lightbox item={expanded && view ? { media: view.media, caption: view.media.alt } : null} onClose={() => setExpanded(false)} />
    </section>
  )
}

/** "…and much more": the editors the tour has no screenshot of, as cards. */
function MoreGrid() {
  return (
    <div className='relative h-full'>
      <div className='bg-aurora absolute inset-0 opacity-70' aria-hidden />
      <div className='bg-grid absolute inset-0' aria-hidden />
      <ul className='relative grid h-full content-center gap-2.5 p-4 sm:grid-cols-2 lg:grid-cols-3 lg:p-5 xl:gap-3 xl:p-7'>
        {moreEditors.editors.map(e => (
          <li key={e.name} className='glass flex items-start gap-3 rounded-xl p-3 xl:p-3.5'>
            <span className='grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-gradient-to-b from-highlight/30 to-edge/40 text-[#d3d3ff]'>
              <e.icon size={17} aria-hidden />
            </span>
            <span className='min-w-0'>
              <span className='block text-sm font-medium text-white'>{e.name}</span>
              <span className='mt-0.5 block text-xs leading-snug text-muted'>{e.line}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

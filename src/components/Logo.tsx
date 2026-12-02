import { useEffect, useState, type CSSProperties } from 'react'
import { cn } from '../lib/cn'

const LOGO = '/brand/logo.webp'
const PIXELS = '/brand/logo-pixel.png'

/**
 * The Cleo logo with Studio's pixel scan: a band of the 30-column logo crosses the sharp one, once on
 * load (`scanOnMount`), each time the pointer comes over it, and every `scanEvery` ms if given. The scan is the
 * logo's signature, so it runs under reduced motion too (the owner's call, as for the hero's background): it is a
 * one-second sweep across a still logo, never a loop.
 */
export function CleoLogo({
  className,
  scanOnMount = false,
  scanEvery,
  halo = true,
  haloBlur,
  label = 'Cleo Engine',
}: {
  className?: string
  scanOnMount?: boolean
  scanEvery?: number
  halo?: boolean
  /** The halo's blur, scaled to the logo: about a tenth of its width. */
  haloBlur?: string
  /** What a screen reader hears; empty hides the logo from them (when a link around it is named). */
  label?: string
}) {
  const [scanning, setScanning] = useState(false)

  useEffect(() => {
    const timers: number[] = []
    if (scanOnMount) timers.push(window.setTimeout(() => setScanning(true), 450))
    if (scanEvery) timers.push(window.setInterval(() => setScanning(true), scanEvery))
    return () => timers.forEach(t => window.clearTimeout(t))
  }, [scanOnMount, scanEvery])

  const style = haloBlur ? ({ '--cleo-halo-blur': haloBlur } as CSSProperties) : undefined

  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn('cleo-logo', scanning && 'is-scanning', className)}
      style={style}
      onMouseEnter={() => setScanning(true)}
      onAnimationEnd={e => { if (e.animationName === 'cleo-sweep') setScanning(false) }}
    >
      {halo && <div className='cleo-halo' aria-hidden><i /></div>}
      <div className='cleo-band-glow' aria-hidden><i /></div>
      <img className='cleo-size' src={LOGO} width={968} height={877} alt='' draggable={false} />
      <div className='cleo-rest' aria-hidden><img src={LOGO} alt='' draggable={false} /></div>
      <div className='cleo-band' aria-hidden><img src={PIXELS} alt='' draggable={false} /></div>
    </div>
  )
}

/** The wordmark, as Studio's splash sets it: CLEO ENGINE, widely spaced. */
export function Wordmark({ className }: { className?: string }) {
  return <span className={cn('font-brand font-semibold tracking-[0.3em]', className)}>CLEO ENGINE</span>
}

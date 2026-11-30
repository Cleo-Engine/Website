import { useCallback, useId, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Download, Globe } from 'lucide-react'
import { site } from '../content/site'
import { newTab } from '../lib/links'
import { useDismiss } from '../lib/hooks'
import { cn } from '../lib/cn'

const choices = [
  {
    href: site.studioUrl,
    icon: Globe,
    title: 'Open Studio in your browser',
    body: 'Nothing to install. Best in Chrome or Edge, on WebGPU.',
    external: true,
  },
  {
    href: site.downloadsPath,
    icon: Download,
    title: 'Download the desktop app',
    body: 'Windows and Linux. Your project lives in a folder on disk.',
    external: false,
  },
] as const

/**
 * "Start building games": a button that opens the two ways in, Studio on the web or the desktop
 * downloads. A disclosure, not an ARIA menu: Tab moves through the two links, Escape closes.
 */
export function StartBuildingMenu({
  size = 'lg',
  align = 'center',
  label = 'Start building games',
  className,
}: {
  size?: 'sm' | 'lg'
  align?: 'center' | 'right' | 'left'
  label?: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const close = useCallback(() => setOpen(false), [])
  useDismiss(root, open, close)

  return (
    <div ref={root} className={cn('relative inline-block', className)}>
      <button
        type='button'
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(o => !o)}
        className={cn(
          'group relative inline-flex items-center gap-2 rounded-full font-medium text-white transition',
          'bg-gradient-to-r from-primary via-[#4a63e6] to-highlight shadow-[0_10px_40px_-10px_rgb(50_106_204/0.9)]',
          'hover:brightness-110 active:brightness-95',
          size === 'lg' ? 'h-13 px-7 text-base' : 'h-9 px-4 text-sm',
        )}
      >
        <span className='absolute inset-0 rounded-full ring-1 ring-white/25 ring-inset' aria-hidden />
        {label}
        <ChevronDown size={size === 'lg' ? 18 : 15} className={cn('transition-transform', open && 'rotate-180')} aria-hidden />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          'absolute top-full z-50 mt-3 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-white/10 bg-panel/95 p-2 text-left shadow-2xl shadow-black/60 backdrop-blur-xl',
          align === 'center' && 'left-1/2 -translate-x-1/2',
          align === 'right' && 'right-0',
          align === 'left' && 'left-0',
        )}
      >
        {choices.map(({ href, icon: Icon, title, body, external }) => (
          <a
            key={href}
            href={href}
            {...newTab}
            className='group/choice flex items-start gap-3 rounded-xl p-3 transition hover:bg-white/[0.06] focus-visible:bg-white/[0.06]'
          >
            <span className='grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-gradient-to-b from-primary/30 to-edge/30 text-glow'>
              <Icon size={19} aria-hidden />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='flex items-center gap-1.5 text-[15px] font-medium text-white'>
                {title}
                {external && <ArrowUpRight size={14} className='text-muted transition group-hover/choice:translate-x-0.5 group-hover/choice:-translate-y-0.5' aria-hidden />}
              </span>
              <span className='mt-0.5 block text-[13px] leading-snug text-muted'>{body}</span>
            </span>
          </a>
        ))}
        <div className='mx-3 mt-1 mb-1 border-t border-white/10 pt-2.5 pb-1 text-[13px] text-dim'>
          Making assets?{' '}
          <a {...newTab} href={site.creatorUrl} className='text-glow underline-offset-4 hover:underline'>Open Cleo Creator</a>
        </div>
      </div>
    </div>
  )
}

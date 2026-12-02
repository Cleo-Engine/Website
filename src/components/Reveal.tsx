import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../lib/hooks'
import { cn } from '../lib/cn'

/** Fades its content up the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
  id,
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: ElementType
  id?: string
}) {
  const [ref, inView] = useInView<HTMLElement>({ once: true, rootMargin: '0px 0px -10% 0px' })
  return (
    <Tag
      ref={ref}
      id={id}
      className={cn('reveal', inView && 'is-visible', className)}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}

/** A section's eyebrow, title and lead, centred. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}) {
  return (
    <Reveal className={cn('mx-auto max-w-3xl text-center', className)}>
      <p className='eyebrow'>{eyebrow}</p>
      <h2 className='mt-4 font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl'>{title}</h2>
      {lead && <p className='mt-5 text-lg leading-relaxed text-pretty text-muted'>{lead}</p>}
    </Reveal>
  )
}

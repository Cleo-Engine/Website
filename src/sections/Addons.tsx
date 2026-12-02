import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { ExpandButton, Lightbox } from '../components/Lightbox'
import { LoopVideo } from '../components/Media'
import { Reveal, SectionHeading } from '../components/Reveal'
import { addons, type Addon } from '../content/addons'
import { newTab } from '../lib/links'
import { cn } from '../lib/cn'

const accent: Record<Addon['id'], { chip: string; tick: string; glow: string; icon: string }> = {
  'poly-haven': {
    chip: 'border-white/25 bg-white/10 text-white',
    tick: 'text-glow',
    glow: 'bg-primary/25',
    icon: 'from-primary/40 to-edge/50 text-glow',
  },
  claude: {
    chip: 'border-highlight/40 bg-highlight/15 text-[#c3c3ff]',
    tick: 'text-highlight',
    glow: 'bg-highlight/20',
    icon: 'from-highlight/40 to-edge/50 text-[#d3d3ff]',
  },
}

/** The addons Studio comes with: one row each, its clip beside it. */
export function Addons() {
  return (
    <section id='addons' className='relative isolate overflow-hidden py-24 sm:py-32'>
      <div className='hairline absolute inset-x-0 top-0' aria-hidden />
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_0%,rgb(24_0_68/0.5),transparent_70%)]' aria-hidden />
      <SectionHeading
        eyebrow='Addons'
        title={<>Extend Studio, <span className='text-gradient'>one project at a time.</span></>}
        lead={<>Addons bring Studio new panels, asset libraries and services. Each project picks its own in <span className='text-fg'>Project ▸ Addons</span>, and the choice travels with the project.</>}
        className='px-5'
      />

      <div className='mx-auto mt-20 flex max-w-7xl flex-col gap-24 px-5 sm:gap-28 sm:px-8'>
        {addons.map((addon, i) => (
          <AddonRow key={addon.id} addon={addon} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function AddonRow({ addon, flip }: { addon: Addon; flip: boolean }) {
  const a = accent[addon.id]
  const [expanded, setExpanded] = useState(false)
  return (
    <article className={cn('grid items-center gap-10 lg:gap-14', flip ? 'lg:grid-cols-[1.35fr_1fr]' : 'lg:grid-cols-[1fr_1.35fr]')}>
      <Reveal className={cn(flip && 'lg:order-2')}>
        <div className='flex flex-wrap items-center gap-3'>
          <span className={cn('grid size-10 place-items-center rounded-xl border border-white/10 bg-gradient-to-b', a.icon)}>
            <addon.icon size={20} aria-hidden />
          </span>
          <span className={cn('rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.2em] uppercase', a.chip)}>{addon.chip}</span>
        </div>
        <h3 className='mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.1]'>{addon.name}</h3>
        <p className='mt-3 font-display text-xl text-fg'>{addon.headline}</p>
        <p className='mt-4 leading-relaxed text-muted'>{addon.body}</p>
        <ul className='mt-7 space-y-3'>
          {addon.points.map(point => (
            <li key={point} className='flex gap-3 text-[15px] leading-snug text-fg/90'>
              <Check size={18} className={cn('mt-0.5 shrink-0', a.tick)} aria-hidden />
              {point}
            </li>
          ))}
        </ul>
        <a
          {...(addon.link.external ? newTab : {})}
          href={addon.link.href}
          className='group mt-8 inline-flex items-center gap-1.5 font-medium text-glow'
        >
          {addon.link.label}
          {addon.link.external
            ? <ArrowUpRight size={17} className='transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5' aria-hidden />
            : <ArrowRight size={17} className='transition group-hover:translate-x-1' aria-hidden />}
        </a>
      </Reveal>

      <Reveal delay={120} as='figure' className={cn('relative flex flex-col gap-3', flip && 'lg:order-1')}>
        <div className={cn('absolute inset-6 -z-10 rounded-[2.5rem] blur-3xl', a.glow)} aria-hidden />
        <div className='relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-2xl shadow-black/50'>
          <LoopVideo media={addon.media} active={!expanded} />
          <div className='pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/10 ring-inset' />
          <ExpandButton onClick={() => setExpanded(true)} className='absolute top-3 right-3 z-10' />
        </div>
        <figcaption className='px-1 text-sm leading-relaxed text-muted'>{addon.caption}</figcaption>
        <Lightbox item={expanded ? { media: addon.media, caption: addon.caption } : null} onClose={() => setExpanded(false)} />
      </Reveal>
    </article>
  )
}

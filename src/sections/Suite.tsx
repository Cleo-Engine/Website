import { ArrowUpRight, Check } from 'lucide-react'
import { CleoLogo } from '../components/Logo'
import { MediaReel } from '../components/Media'
import { Reveal, SectionHeading } from '../components/Reveal'
import { site } from '../content/site'
import { newTab } from '../lib/links'
import { products, type Product } from '../content/suite'
import { cn } from '../lib/cn'

const accent: Record<Product['id'], { chip: string; tick: string; glow: string }> = {
  engine: { chip: 'border-primary/40 bg-primary/15 text-glow', tick: 'text-glow', glow: 'bg-primary/25' },
  studio: { chip: 'border-highlight/40 bg-highlight/15 text-[#c3c3ff]', tick: 'text-highlight', glow: 'bg-highlight/20' },
  creator: { chip: 'border-white/25 bg-white/10 text-white', tick: 'text-white', glow: 'bg-white/10' },
}

const linkHref = (href: string) =>
  href === 'studio' ? site.studioUrl : href === 'creator' ? site.creatorUrl : href === 'github' ? site.github.url : href

export function Suite() {
  return (
    <section id='suite' className='relative py-24 sm:py-32'>
      <SectionHeading
        eyebrow='The suite'
        title={<>One engine. Three tools. <span className='text-gradient'>Everything to ship.</span></>}
        lead='Cleo Engine runs your game. Cleo Studio is where you build it. Cleo Creator grows the trees, carves the terrain and sets the fires. They share one renderer and one asset library.'
        className='px-5'
      />

      <div className='mx-auto mt-20 flex max-w-7xl flex-col gap-24 px-5 sm:gap-32 sm:px-8'>
        {products.map((product, i) => (
          <ProductRow key={product.id} product={product} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function ProductRow({ product, flip }: { product: Product; flip: boolean }) {
  const a = accent[product.id]
  return (
    <article className={cn('grid items-center gap-10 lg:gap-16', flip ? 'lg:grid-cols-[1.15fr_1fr]' : 'lg:grid-cols-[1fr_1.15fr]')}>
      <Reveal className={cn(flip && 'lg:order-2')}>
        <div className='flex items-center gap-3'>
          {product.id === 'creator'
            ? <img src='/brand/logo-creator.webp' alt='' width={244} height={221} className='w-9' />
            : <CleoLogo className='w-9' halo={false} haloBlur='4px' label='' />}
          <span className={cn('rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.2em] uppercase', a.chip)}>{product.role}</span>
        </div>
        <h3 className='mt-5 font-display text-4xl font-semibold tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.1]'>{product.name}</h3>
        <p className='mt-3 font-display text-xl text-fg'>{product.headline}</p>
        <p className='mt-4 leading-relaxed text-muted'>{product.body}</p>
        <ul className='mt-7 space-y-3'>
          {product.points.map(point => (
            <li key={point} className='flex gap-3 text-[15px] leading-snug text-fg/90'>
              <Check size={18} className={cn('mt-0.5 shrink-0', a.tick)} aria-hidden />
              {point}
            </li>
          ))}
        </ul>
        {product.link && (
          <a {...newTab} href={linkHref(product.link.href)} className='group mt-8 inline-flex items-center gap-1.5 font-medium text-glow'>
            {product.link.label}
            <ArrowUpRight size={17} className='transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5' aria-hidden />
          </a>
        )}
      </Reveal>

      <Reveal delay={120} className={cn('relative', flip && 'lg:order-1')}>
        <div className={cn('absolute inset-6 -z-10 rounded-[2.5rem] blur-3xl', a.glow)} aria-hidden />
        <MediaReel items={product.reel} frameClassName={product.frame ?? 'aspect-video'} expandable={product.expandable} />
      </Reveal>
    </article>
  )
}

import { MediaView } from '../components/Media'
import { Reveal, SectionHeading } from '../components/Reveal'
import { examples, type Example } from '../content/examples'
import { cn } from '../lib/cn'

export function Examples() {
  const featured = examples.filter(e => e.media)
  const compact = examples.filter(e => !e.media)
  return (
    <section id='examples' className='relative py-24 sm:py-32'>
      <SectionHeading
        eyebrow='Example projects'
        title='Open a finished game. Take it apart.'
        lead={<>The examples ship with Studio under <span className='text-fg'>Projects ▸ Examples</span>. Open one, press Play, then change anything: every scene, script and asset is yours to read.</>}
        className='px-5'
      />

      <div className='mx-auto mt-14 grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-3'>
        {featured.map((example, i) => (
          <Reveal key={example.name} delay={i * 90} as='article' className='lift group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel'>
            <div className='relative aspect-[16/9] overflow-hidden'>
              <MediaView media={example.media!} className='transition-transform duration-700 group-hover:scale-[1.03]' />
              <span className='absolute top-3 left-3 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white/90 uppercase backdrop-blur'>
                {example.kind}
              </span>
            </div>
            <ExampleBody example={example} />
          </Reveal>
        ))}
      </div>

      <div className='mx-auto mt-5 grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2'>
        {compact.map((example, i) => (
          <Reveal key={example.name} delay={i * 90} as='article' className='lift glass flex gap-5 rounded-2xl p-6'>
            {example.icon && (
              <span className='grid size-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-primary/35 via-edge/40 to-deep text-glow'>
                <example.icon size={26} aria-hidden />
              </span>
            )}
            <div className='min-w-0'>
              <p className='font-mono text-[10px] tracking-[0.2em] text-dim uppercase'>{example.kind}</p>
              <h3 className='mt-1 font-display text-xl font-semibold text-white'>{example.name}</h3>
              <p className='mt-2 text-sm leading-relaxed text-muted'>{example.body}</p>
              <Tags tags={example.tags} className='mt-4' />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function ExampleBody({ example }: { example: Example }) {
  return (
    <div className='flex flex-1 flex-col p-6'>
      <h3 className='font-display text-2xl font-semibold text-white'>{example.name}</h3>
      <p className='mt-2 flex-1 text-sm leading-relaxed text-muted'>{example.body}</p>
      <Tags tags={example.tags} className='mt-5' />
      {example.credit && <p className='mt-4 text-[11px] text-dim'>{example.credit}</p>}
    </div>
  )
}

function Tags({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)}>
      {tags.map(tag => (
        <li key={tag} className='rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-xs text-fg/80'>{tag}</li>
      ))}
    </ul>
  )
}

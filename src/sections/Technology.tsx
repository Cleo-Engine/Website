import type { CSSProperties } from 'react'
import { MediaView } from '../components/Media'
import { Reveal, SectionHeading } from '../components/Reveal'
import { media } from '../content/media'
import { techGroups, techKeywords } from '../content/tech'
import { cn } from '../lib/cn'

export function Technology() {
  return (
    <section id='technology' className='relative isolate overflow-hidden py-24 sm:py-32'>
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(60%_40%_at_50%_0%,rgb(24_0_68/0.55),transparent_70%)]' aria-hidden />
      <div className='hairline absolute inset-x-0 top-0' aria-hidden />

      <SectionHeading
        eyebrow='Under the hood'
        title={<>Cutting-edge technology, <span className='text-gradient'>already in the box.</span></>}
        lead='The techniques today’s leading engines are built on: implemented in Cleo, running in a browser tab and in the games you publish.'
        className='px-5'
      />

      <div className='mt-14 flex flex-col gap-3'>
        {techKeywords.map((row, r) => (
          <Marquee key={r} items={row} reverse={r % 2 === 1} duration={r ? 70 : 60} />
        ))}
      </div>

      <div className='mx-auto mt-16 max-w-7xl px-5 sm:px-8'>
        <Reveal className='glass grid items-center gap-8 overflow-hidden rounded-3xl p-3 lg:grid-cols-[1.25fr_1fr] lg:p-4'>
          <div className='overflow-hidden rounded-2xl border border-white/10'>
            <MediaView media={media.debugViews} className='aspect-[16/10]' />
          </div>
          <div className='px-4 pb-6 lg:px-6 lg:pb-0'>
            <p className='eyebrow'>Deferred, and open to inspection</p>
            <h3 className='mt-3 font-display text-3xl font-semibold tracking-tight text-white'>Every buffer, one click away.</h3>
            <p className='mt-4 leading-relaxed text-muted'>
              Cleo renders through a single hardware interface that targets WebGPU and WebGL 2. Studio can show any
              of 21 internal buffers in place of the final frame (albedo, normals, roughness, velocity, TAA
              history, GI, shadow cascades, overdraw) and flags NaNs in magenta, so a wrong pixel is found in
              seconds.
            </p>
            <dl className='mt-6 grid grid-cols-2 gap-4 text-sm'>
              {[
                ['Graphics APIs', 'WebGPU, WebGL 2'],
                ['Shading', 'Deferred + forward'],
                ['Anti-aliasing', 'TAA, FXAA'],
                ['Tone mapping', 'AgX, ACES, Neutral'],
              ].map(([k, v]) => (
                <div key={k} className='rounded-xl border border-white/[0.08] bg-ink/50 px-4 py-3'>
                  <dt className='font-mono text-[10px] tracking-[0.2em] text-dim uppercase'>{k}</dt>
                  <dd className='mt-1 text-fg'>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div className='mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
          {techGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 4) * 70} className='glass lift rounded-2xl p-6'>
              <span className='grid size-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-b from-primary/35 to-edge/40 text-glow shadow-[0_8px_30px_-10px_rgb(50_106_204/0.8)]'>
                <group.icon size={21} aria-hidden />
              </span>
              <h3 className='mt-5 font-display text-xl font-semibold text-white'>{group.title}</h3>
              <p className='mt-1 text-sm text-glow/90'>{group.lead}</p>
              <ul className='mt-4 space-y-2.5'>
                {group.items.map(item => (
                  <li key={item} className='flex gap-2.5 text-sm leading-snug text-muted'>
                    <span className='mt-[0.45rem] size-1 shrink-0 rounded-full bg-glow/70' aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: number }) {
  // The list twice, so the track can slide by half its width and land where it began.
  const loop = [...items, ...items]
  return (
    <div className='marquee overflow-hidden' aria-label='Technologies in Cleo'>
      <ul className={cn('marquee-track gap-3 py-1', reverse && 'reverse')} style={{ '--marquee-duration': `${duration}s` } as CSSProperties}>
        {loop.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= items.length}
            className='shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 font-mono text-sm whitespace-nowrap text-fg/85'
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

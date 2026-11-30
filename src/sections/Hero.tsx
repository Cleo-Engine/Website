import { ArrowDown } from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { CleoLogo } from '../components/Logo'
import { MediaReel } from '../components/Media'
import { Reveal } from '../components/Reveal'
import { StartBuildingMenu } from '../components/StartBuilding'
import { media } from '../content/media'
import { site } from '../content/site'
import { stats } from '../content/tech'
import { newTab } from '../lib/links'

const reel = [
  { media: media.valleyHero, caption: 'The Valley: a physical sky over terrain foliage and translucent leaves.' },
  { media: media.editorOverview, caption: 'Cleo Studio with the Valley open.' },
  { media: media.dungeonTorches, caption: 'The Dungeon: torch light in real lumens, metered like a camera.' },
  { media: media.sandboxCover, caption: 'The Sandbox at sunset: locomotion, a drivable car, ragdolls.' },
]

const badges = ['WebGPU', 'WebGL 2', 'TypeScript', 'Jolt Physics', 'Web and desktop']

export function Hero() {
  return (
    <section className='relative isolate overflow-hidden pt-28 sm:pt-32'>
      <div className='bg-aurora absolute inset-0 -z-10' aria-hidden />
      <div className='bg-grid absolute inset-0 -z-10' aria-hidden />

      <div className='mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8'>
        <Reveal className='flex justify-center'>
          <span className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-[0.22em] text-muted uppercase backdrop-blur'>
            <span className='size-1.5 rounded-full bg-glow shadow-[0_0_10px_2px_rgb(143_180_255/0.7)]' aria-hidden />
            Engine · Studio · Creator
          </span>
        </Reveal>

        <div className='animate-float mt-8 w-[min(400px,68vw)]'>
          <CleoLogo scanOnMount scanEvery={9000} className='w-full' label='The Cleo logo: a glass rabbit' />
        </div>

        <Reveal delay={100}>
          <h1 className='mt-8 font-display text-[clamp(2.4rem,7vw,5rem)] leading-none font-semibold tracking-[0.28em] text-white'>
            CLEO <span className='text-gradient'>ENGINE</span>
          </h1>
        </Reveal>

        <Reveal delay={180}>
          <p className='mt-7 max-w-3xl font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-snug font-medium text-balance text-fg'>
            Build games in your browser or on your desktop, and ship them anywhere.
          </p>
          <p className='mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted'>
            A modern, open-source WebGPU engine, a complete editor and a procedural asset studio. One engine runs
            all three, so what you preview is what your players get.
          </p>
        </Reveal>

        <Reveal delay={260} className='mt-10 flex flex-col items-center gap-4 sm:flex-row'>
          <StartBuildingMenu size='lg' />
          <a
            href='#suite'
            className='inline-flex h-13 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 font-medium text-fg backdrop-blur transition hover:border-white/25 hover:bg-white/[0.08]'
          >
            See what’s inside <ArrowDown size={17} aria-hidden />
          </a>
        </Reveal>

        <Reveal delay={320}>
          <ul className='mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs tracking-wider text-dim uppercase'>
            <li>
              <a {...newTab} href={site.github.url} className='inline-flex items-center gap-1.5 text-glow transition hover:text-white'>
                <GithubIcon size={13} /> Open source
              </a>
            </li>
            {badges.map(b => <li key={b}>{b}</li>)}
          </ul>
        </Reveal>
      </div>

      {/* The showreel: large stills of the examples and Studio, drifting and crossfading. */}
      <Reveal delay={200} className='relative mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8'>
        <div className='absolute inset-x-10 -top-10 bottom-10 -z-10 rounded-[3rem] bg-primary/30 blur-3xl' aria-hidden />
        <MediaReel items={reel} interval={5500} frameClassName='aspect-[16/8.4]' priority />
      </Reveal>

      <div className='mx-auto mt-16 max-w-6xl px-5 pb-8 sm:px-8'>
        <dl className='grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] md:grid-cols-4'>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className='bg-ink px-6 py-7 text-center'>
              <dt className='sr-only'>{s.label}</dt>
              <dd>
                <span className='block font-display text-4xl font-semibold text-white'>{s.value}</span>
                <span className='mt-1.5 block text-sm text-muted'>{s.label}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

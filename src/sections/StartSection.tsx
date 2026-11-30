import { ArrowRight, ArrowUpRight, Globe, Monitor } from 'lucide-react'
import { LinuxIcon, WindowsIcon } from '../components/BrandIcons'
import { CleoLogo } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { site } from '../content/site'
import { newTab } from '../lib/links'

/** The page's closing call: the two ways to start, side by side. */
export function StartSection() {
  return (
    <section id='start' className='relative px-5 py-24 sm:px-8 sm:py-28'>
      <Reveal className='relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 px-6 py-14 sm:px-12 sm:py-20'>
        <div className='bg-aurora absolute inset-0 -z-10 opacity-90' aria-hidden />
        <div className='bg-grid absolute inset-0 -z-10' aria-hidden />

        <div className='mx-auto max-w-2xl text-center'>
          <CleoLogo className='mx-auto w-20' haloBlur='10px' label='' />
          <h2 className='mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl'>Start building games</h2>
          <p className='mt-4 text-lg text-muted'>Pick where you want to work. Both run the same Studio on the same engine.</p>
        </div>

        <div className='mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2'>
          <a {...newTab} href={site.studioUrl} className='lift group glass flex flex-col rounded-2xl p-7'>
            <span className='grid size-12 place-items-center rounded-xl bg-gradient-to-b from-primary to-edge text-white shadow-[0_10px_30px_-10px_rgb(50_106_204/0.9)]'>
              <Globe size={22} aria-hidden />
            </span>
            <h3 className='mt-6 font-display text-2xl font-semibold text-white'>In your browser</h3>
            <p className='mt-2 flex-1 leading-relaxed text-muted'>
              Cleo Studio at studio.cleoengine.com. Nothing to install: open it and start a project. Runs on WebGPU
              where your browser has it, and on WebGL 2 where it does not.
            </p>
            <span className='mt-6 inline-flex items-center gap-2 font-medium text-glow'>
              Open Cleo Studio <ArrowUpRight size={18} className='transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5' aria-hidden />
            </span>
          </a>

          <a {...newTab} href={site.downloadsPath} className='lift group glass flex flex-col rounded-2xl p-7'>
            <span className='grid size-12 place-items-center rounded-xl bg-gradient-to-b from-highlight to-edge text-white shadow-[0_10px_30px_-10px_rgb(143_143_255/0.8)]'>
              <Monitor size={22} aria-hidden />
            </span>
            <h3 className='mt-6 font-display text-2xl font-semibold text-white'>On your desktop</h3>
            <p className='mt-2 flex-1 leading-relaxed text-muted'>
              The Cleo Studio app keeps each project in a folder on disk, plays your game in its own window and updates
              itself.
            </p>
            <span className='mt-6 flex items-center justify-between gap-4'>
              <span className='inline-flex items-center gap-2 font-medium text-glow'>
                Downloads <ArrowRight size={18} className='transition group-hover:translate-x-1' aria-hidden />
              </span>
              <span className='flex items-center gap-3 text-muted' aria-label='For Windows and Linux'>
                <WindowsIcon size={18} /> <LinuxIcon size={20} />
              </span>
            </span>
          </a>
        </div>

        <p className='mt-10 text-center text-sm text-muted'>
          Making terrain, plants, effects or animation?{' '}
          <a {...newTab} href={site.creatorUrl} className='font-medium text-white underline-offset-4 hover:underline'>Open Cleo Creator</a>
        </p>
      </Reveal>
    </section>
  )
}

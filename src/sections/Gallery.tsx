import { LoopVideo, MediaView } from '../components/Media'
import { Reveal, SectionHeading } from '../components/Reveal'
import { gallery } from '../content/suite'
import { cn } from '../lib/cn'

/** Short clips on loop, in a bento grid: what the engine and the Creator do, in motion. */
export function Gallery() {
  return (
    <section id='in-motion' className='relative py-24 sm:py-28'>
      <SectionHeading
        eyebrow='In motion'
        title='Seen running, not just described.'
        lead='Every clip on this page was captured in Cleo: in Studio, in the Creator and in the example projects.'
        className='px-5'
      />
      <div className='mx-auto mt-14 grid max-w-7xl grid-flow-dense auto-rows-[15rem] gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:auto-rows-[16rem]'>
        {gallery.map((item, i) => (
          <Reveal
            key={item.title}
            delay={(i % 3) * 80}
            as='figure'
            className={cn(
              'lift group relative overflow-hidden rounded-2xl border border-white/10 bg-panel',
              item.span === 'wide' && 'sm:col-span-2',
              item.span === 'tall' && 'row-span-2',
            )}
          >
            {item.media.kind === 'video'
              ? <LoopVideo media={item.media} className='absolute inset-0' />
              : <MediaView media={item.media} className='absolute inset-0' />}
            <div className='pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/35 to-transparent' aria-hidden />
            <figcaption className='pointer-events-none absolute inset-x-0 bottom-0 p-5 pr-14'>
              <h3 className='font-display text-lg font-semibold text-white'>{item.title}</h3>
              <p className='mt-1 text-sm leading-snug text-white/75'>{item.body}</p>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

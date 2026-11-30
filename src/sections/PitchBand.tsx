import { useState } from 'react'
import { Lightbulb } from 'lucide-react'
import { PitchDialog } from '../components/PitchDialog'
import { Reveal } from '../components/Reveal'

/** The bottom of the page: "Have a game in mind?" opens the pitch form. */
export function PitchBand() {
  const [open, setOpen] = useState(false)
  return (
    <section id='pitch' className='relative px-5 pt-4 pb-24 sm:px-8'>
      <Reveal className='mx-auto flex max-w-3xl flex-col items-center text-center'>
        <div className='hairline w-full max-w-md' aria-hidden />
        <p className='mt-14 text-lg text-muted'>Have an idea you want to see running in Cleo? Tell the team behind it.</p>
        <button
          type='button'
          onClick={() => setOpen(true)}
          className='group relative mt-6 inline-flex h-14 items-center gap-3 rounded-full border border-glow/30 bg-white/[0.04] px-8 font-display text-lg font-medium text-white backdrop-blur transition hover:border-glow/60 hover:bg-white/[0.08] hover:shadow-[0_0_50px_-10px_rgb(143_180_255/0.6)]'
        >
          <Lightbulb size={20} className='text-glow transition group-hover:scale-110' aria-hidden />
          Have a game in mind?
        </button>
      </Reveal>
      <PitchDialog open={open} onClose={() => setOpen(false)} />
    </section>
  )
}

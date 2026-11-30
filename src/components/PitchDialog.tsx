import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send, X } from 'lucide-react'
import { emptyPitch, pitchMailto, sendPitch, type Pitch } from '../lib/pitch'
import { cn } from '../lib/cn'

const genres = [
  'Action', 'Action RPG', 'Adventure', 'Souls-like', 'Platformer', 'Metroidvania', 'Shooter', 'Racing',
  'Open world', 'Survival', 'Horror', 'Puzzle', 'Strategy', 'Simulation', 'Sports', 'Party', 'Educational',
]

const DESCRIPTION_MAX = 2000

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

/** "Have a game in mind?": a modal form whose pitch is emailed to the Cleo team. */
export function PitchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [pitch, setPitch] = useState<Pitch>(emptyPitch)
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [tried, setTried] = useState(false)
  const genreList = useId()
  const titleId = useId()

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const set = (key: keyof Pitch) => (e: { target: { value: string } }) => setPitch(p => ({ ...p, [key]: e.target.value }))

  const finish = () => {
    if (status.kind === 'sent') {
      setPitch(emptyPitch)
      setStatus({ kind: 'idle' })
      setTried(false)
    }
    onClose()
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setTried(true)
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.querySelector<HTMLElement>(':invalid')?.focus()
      return
    }
    setStatus({ kind: 'sending' })
    try {
      await sendPitch(pitch, honeypot)
      setStatus({ kind: 'sent' })
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Something went wrong.' })
    }
  }

  return (
    <dialog
      ref={dialog}
      className='pitch w-[min(40rem,calc(100vw-1.5rem))]'
      aria-labelledby={titleId}
      onClose={finish}
      onClick={e => { if (e.target === dialog.current) dialog.current.close() }}
    >
      <div className='relative overflow-hidden rounded-3xl border border-white/10 bg-panel shadow-2xl shadow-black/70'>
        <div className='bg-aurora pointer-events-none absolute inset-x-0 top-0 h-48 opacity-70' aria-hidden />
        <button
          type='button'
          onClick={() => dialog.current?.close()}
          className='absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full text-muted transition hover:bg-white/10 hover:text-white'
          aria-label='Close'
        >
          <X size={18} />
        </button>

        {status.kind === 'sent' ? (
          <div className='relative flex flex-col items-center px-8 py-16 text-center'>
            <span className='grid size-14 place-items-center rounded-full bg-emerald-400/15 text-emerald-300'>
              <CircleCheck size={28} aria-hidden />
            </span>
            <h2 id={titleId} className='mt-6 font-display text-2xl font-semibold text-white'>Pitch sent. Thank you, {pitch.name.trim().split(' ')[0]}.</h2>
            <p className='mt-3 max-w-md text-muted'>
              <span className='text-fg'>{pitch.game.trim()}</span> is on its way to the Cleo team. If it’s a fit, we’ll reach
              you at the contact you gave.
            </p>
            <button type='button' onClick={() => dialog.current?.close()} className='mt-8 h-11 rounded-full bg-white/10 px-6 text-sm font-medium text-white transition hover:bg-white/15'>
              Close
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className={cn('relative px-6 pt-8 pb-6 sm:px-9 sm:pt-10', tried && 'tried')}>
            <p className='eyebrow'>Tell us about it</p>
            <h2 id={titleId} className='mt-3 font-display text-3xl font-semibold tracking-tight text-white'>Have a game in mind?</h2>
            <p className='mt-2 text-muted'>Pitch it to the Cleo team. A few lines are plenty.</p>

            <div className='mt-7 grid gap-4 sm:grid-cols-2'>
              <Field label='Name' required>
                <input value={pitch.name} onChange={set('name')} required autoComplete='name' maxLength={120} className={input} />
              </Field>
              <Field label='Organization name' optional>
                <input value={pitch.organization} onChange={set('organization')} autoComplete='organization' maxLength={160} className={input} />
              </Field>
              <Field label='Game name' required>
                <input value={pitch.game} onChange={set('game')} required maxLength={160} placeholder='A working title is fine' className={input} />
              </Field>
              <Field label='Genre' required>
                <input value={pitch.genre} onChange={set('genre')} required list={genreList} maxLength={80} placeholder='Platformer, RPG, racing…' className={input} />
                <datalist id={genreList}>{genres.map(g => <option key={g} value={g} />)}</datalist>
              </Field>
              <Field label='Brief description' required className='sm:col-span-2' hint={`${pitch.description.length} / ${DESCRIPTION_MAX}`}>
                <textarea
                  value={pitch.description}
                  onChange={set('description')}
                  required
                  rows={5}
                  maxLength={DESCRIPTION_MAX}
                  placeholder='What is it, who is it for, and what makes it yours?'
                  className={cn(input, 'h-auto resize-y py-3 leading-relaxed')}
                />
              </Field>
              <Field label='Contact info' required className='sm:col-span-2'>
                <input value={pitch.contact} onChange={set('contact')} required autoComplete='email' maxLength={200} placeholder='Email, Discord or phone: where should we reply?' className={input} />
              </Field>
              {/* A honeypot for bots: hidden from people and from screen readers. */}
              <input type='text' name='_honey' value={honeypot} onChange={e => setHoneypot(e.target.value)} tabIndex={-1} autoComplete='off' aria-hidden className='hidden' />
            </div>

            <div aria-live='polite'>
              {status.kind === 'error' && (
                <div className='mt-5 flex gap-3 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-sm text-amber-100'>
                  <CircleAlert size={18} className='mt-0.5 shrink-0 text-amber-300' aria-hidden />
                  <div>
                    <p>We couldn’t send your pitch from here. {status.message}</p>
                    <a href={pitchMailto(pitch)} className='mt-2 inline-flex items-center gap-1.5 font-medium text-white underline-offset-4 hover:underline'>
                      <Mail size={15} aria-hidden /> Send it by email instead
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className='mt-7 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <p className='text-xs text-dim'>Fields marked <span className='text-glow'>*</span> are required.</p>
              <button
                type='submit'
                disabled={status.kind === 'sending'}
                className='inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-highlight px-7 font-medium text-white shadow-[0_10px_40px_-12px_rgb(50_106_204/0.9)] transition hover:brightness-110 disabled:opacity-70'
              >
                {status.kind === 'sending'
                  ? <><LoaderCircle size={18} className='animate-spin' aria-hidden /> Sending…</>
                  : <><Send size={17} aria-hidden /> Send pitch</>}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}

const input =
  'h-11 w-full rounded-xl border border-white/10 bg-ink/70 px-3.5 text-[15px] text-white placeholder:text-dim transition outline-none ' +
  'hover:border-white/20 focus:border-glow/60 focus:ring-4 focus:ring-primary/20 ' +
  '[.tried_&:invalid]:border-rose-400/60 [.tried_&:invalid]:ring-rose-400/15'

function Field({
  label,
  required,
  optional,
  hint,
  className,
  children,
}: {
  label: string
  required?: boolean
  optional?: boolean
  hint?: string
  className?: string
  children: ReactNode
}) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className='flex items-baseline justify-between gap-2 text-sm text-fg'>
        <span>
          {label}
          {required && <span className='ml-0.5 text-glow' aria-hidden>*</span>}
          {optional && <span className='ml-1.5 text-xs text-dim'>(optional)</span>}
        </span>
        {hint && <span className='font-mono text-[11px] text-dim tabular-nums'>{hint}</span>}
      </span>
      {children}
    </label>
  )
}

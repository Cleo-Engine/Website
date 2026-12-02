import { useMemo, type ReactNode } from 'react'
import { ArrowUpRight, Bot, CircleAlert, Download, Globe, Laptop, LoaderCircle, RefreshCw, ShieldAlert, SquareTerminal } from 'lucide-react'
import { GithubIcon, LinuxIcon, WindowsIcon } from '../components/BrandIcons'
import { Footer } from '../components/Footer'
import { CleoLogo } from '../components/Logo'
import { Nav } from '../components/Nav'
import { Reveal } from '../components/Reveal'
import { site } from '../content/site'
import { newTab } from '../lib/links'
import { detectPlatform, type Platform } from '../lib/platform'
import {
  assetPatterns, findAsset, formatDate, formatSize, releasePaths, useRelease,
  type ReleaseAsset, type ReleaseState,
} from '../lib/releases'
import { cn } from '../lib/cn'

type Target = {
  id: 'windows' | 'linux' | 'mac' | 'web'
  name: string
  icon: ReactNode
  detail: string
}

const targets: Target[] = [
  { id: 'windows', name: 'Windows', icon: <WindowsIcon size={26} />, detail: 'Windows 10 or 11, 64-bit. One-click installer (.exe).' },
  { id: 'linux', name: 'Linux', icon: <LinuxIcon size={30} />, detail: '64-bit (x86_64). A single AppImage: no install, no root.' },
  { id: 'web', name: 'Browser', icon: <Globe size={26} aria-hidden />, detail: 'Any desktop browser with WebGPU or WebGL 2. Nothing to install.' },
  { id: 'mac', name: 'macOS', icon: <Laptop size={26} aria-hidden />, detail: 'No macOS app yet. Studio runs in Chrome or Edge on your Mac.' },
]

const recommended: Record<Platform, Target['id']> = { windows: 'windows', linux: 'linux', mac: 'web', mobile: 'web', other: 'web' }

export function Downloads() {
  const platform = useMemo(() => detectPlatform(), [])
  const studio = useRelease(releasePaths.latest)
  const companion = useRelease(releasePaths.companion)
  const pick = recommended[platform]

  return (
    <>
      <Nav page='downloads' />
      <main className='relative isolate overflow-hidden'>
        <div className='bg-aurora absolute inset-x-0 top-0 -z-10 h-[46rem]' aria-hidden />
        <div className='bg-grid absolute inset-x-0 top-0 -z-10 h-[46rem]' aria-hidden />

        <section className='mx-auto max-w-5xl px-5 pt-32 pb-12 text-center sm:px-8 sm:pt-40'>
          <Reveal>
            <CleoLogo className='mx-auto w-24' scanOnMount haloBlur='12px' label='' />
            <p className='eyebrow mt-8'>Downloads</p>
            <h1 className='mt-4 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl'>Get Cleo Studio</h1>
            <p className='mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted'>
              The desktop app for Windows and Linux, or the same Studio in your browser with nothing to install.
            </p>
            <ReleaseLine state={studio} />
          </Reveal>
        </section>

        <section className='mx-auto max-w-6xl px-5 sm:px-8' aria-label='Platforms'>
          <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-4'>
            {targets.map((t, i) => (
              <Reveal key={t.id} delay={i * 70} className='flex'>
                <PlatformCard target={t} state={studio} highlighted={t.id === pick} detected={t.id === pick && platform !== 'other'} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className='mx-auto mt-16 grid max-w-6xl gap-5 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]'>
          <Reveal id='companion' className='glass rounded-2xl p-7'>
            <div className='flex items-center gap-3'>
              <span className='grid size-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-b from-highlight/40 to-edge/40 text-[#c3c3ff]'>
                <Bot size={21} aria-hidden />
              </span>
              <div>
                <h2 className='font-display text-xl font-semibold text-white'>Cleo Companion</h2>
                <p className='text-sm text-muted'>Optional, for AI agents in Studio</p>
              </div>
            </div>
            <p className='mt-5 text-sm leading-relaxed text-muted'>
              A small tray app that lets an AI agent such as Claude Code work in Studio on your machine: edit scenes and
              scripts, take screenshots and press Play. The browser Studio and the desktop app both use it, and the
              desktop app starts it by itself when a project opens.
            </p>
            <div className='mt-6 flex flex-wrap gap-3'>
              <CompanionButton state={companion} pattern={assetPatterns.companionWindows} label='Windows' icon={<WindowsIcon size={16} />} />
              <CompanionButton state={companion} pattern={assetPatterns.companionLinux} label='Linux' icon={<LinuxIcon size={18} />} />
            </div>
          </Reveal>

          <Reveal delay={80} className='glass rounded-2xl p-7'>
            <h2 className='font-display text-xl font-semibold text-white'>Good to know</h2>
            <ul className='mt-5 space-y-4 text-sm leading-relaxed text-muted'>
              <Note icon={<ShieldAlert size={17} aria-hidden />}>
                The installers are not code-signed yet. On Windows, SmartScreen may stop the first run: choose
                <span className='text-fg'> More info ▸ Run anyway</span>.
              </Note>
              <Note icon={<SquareTerminal size={17} aria-hidden />}>
                On Linux, make the AppImage executable once:{' '}
                <code className='rounded bg-ink/70 px-1.5 py-0.5 font-mono text-[12px] text-fg'>chmod +x Cleo-Studio-*.AppImage</code>
              </Note>
              <Note icon={<RefreshCw size={17} aria-hidden />}>
                The desktop app updates itself: when a new release is out, an Update button appears in its title bar.
              </Note>
            </ul>
          </Reveal>
        </section>

        <section className='mx-auto mt-16 mb-24 max-w-6xl px-5 sm:px-8'>
          <Reveal className='flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-ink-2/70 px-7 py-6 sm:flex-row'>
            <p className='text-muted'>Release notes and every past version are on GitHub.</p>
            <a {...newTab} href={site.github.releasesUrl} className='inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/5'>
              <GithubIcon size={16} /> All releases <ArrowUpRight size={15} aria-hidden />
            </a>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  )
}

function ReleaseLine({ state }: { state: ReleaseState }) {
  return (
    <p className='mt-6 inline-flex min-h-8 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-muted' aria-live='polite'>
      {state.status === 'loading' && <><LoaderCircle size={15} className='animate-spin' aria-hidden /> Checking the latest release…</>}
      {state.status === 'ready' && (
        <>
          <span className='size-1.5 rounded-full bg-emerald-400' aria-hidden />
          <span>Latest: <span className='font-medium text-fg'>{state.release.tag}</span>, released {formatDate(state.release.publishedAt)}</span>
          <a {...newTab} href={state.release.url} className='ml-1 inline-flex items-center gap-0.5 text-glow underline-offset-4 hover:underline'>
            Release notes <ArrowUpRight size={14} aria-hidden />
          </a>
        </>
      )}
      {state.status === 'unavailable' && (
        <>
          <CircleAlert size={15} className='text-amber-300' aria-hidden />
          {state.reason === 'none'
            ? 'The first desktop release is on its way. Studio already runs in your browser.'
            : 'Couldn’t reach GitHub for the latest release. The links below still work.'}
        </>
      )}
    </p>
  )
}

function PlatformCard({ target, state, highlighted, detected }: { target: Target; state: ReleaseState; highlighted: boolean; detected: boolean }) {
  const asset =
    target.id === 'windows' ? findAsset(state, assetPatterns.studioWindows)
    : target.id === 'linux' ? findAsset(state, assetPatterns.studioLinux)
    : undefined

  return (
    <article
      className={cn(
        'relative flex w-full flex-col rounded-2xl border p-6 transition',
        highlighted
          ? 'border-glow/40 bg-gradient-to-b from-primary/20 to-panel shadow-[0_30px_80px_-30px_rgb(50_106_204/0.8)]'
          : 'glass',
      )}
    >
      {detected && (
        <span className='absolute -top-3 left-6 rounded-full border border-glow/40 bg-ink px-3 py-0.5 font-mono text-[10px] tracking-[0.2em] text-glow uppercase'>
          Your system
        </span>
      )}
      <span className='grid size-12 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-white'>{target.icon}</span>
      <h2 className='mt-5 font-display text-2xl font-semibold text-white'>{target.name}</h2>
      <p className='mt-2 flex-1 text-sm leading-relaxed text-muted'>{target.detail}</p>
      <div className='mt-6'>
        <PlatformAction target={target} state={state} asset={asset} primary={highlighted} />
      </div>
    </article>
  )
}

function PlatformAction({ target, state, asset, primary }: { target: Target; state: ReleaseState; asset?: ReleaseAsset; primary: boolean }) {
  const button = cn(
    'inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-medium whitespace-nowrap transition',
    primary
      ? 'bg-gradient-to-r from-primary to-highlight text-white shadow-[0_10px_30px_-10px_rgb(50_106_204/0.9)] hover:brightness-110'
      : 'border border-white/12 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.08]',
  )

  if (target.id === 'web' || target.id === 'mac') {
    return (
      <a {...newTab} href={site.studioUrl} className={button}>
        <Globe size={16} aria-hidden /> Open in browser
      </a>
    )
  }
  if (state.status === 'loading') {
    return <span className={cn(button, 'pointer-events-none opacity-60')}><LoaderCircle size={16} className='animate-spin' aria-hidden /> Looking for the installer</span>
  }
  if (asset) {
    return (
      <>
        <a href={asset.url} className={button} download>
          <Download size={16} aria-hidden /> Download {target.id === 'windows' ? '.exe' : 'AppImage'}
        </a>
        <p className='mt-2.5 text-center font-mono text-[11px] text-dim'>
          {state.status === 'ready' && `${state.release.tag} · `}{formatSize(asset.size)}
        </p>
      </>
    )
  }
  return (
    <>
      <a {...newTab} href={site.github.releasesUrl} className={button}>
        <GithubIcon size={15} /> GitHub releases
      </a>
      <p className='mt-2.5 text-center text-[11px] text-dim'>No installer published yet</p>
    </>
  )
}

function CompanionButton({ state, pattern, label, icon }: { state: ReleaseState; pattern: RegExp; label: string; icon: ReactNode }) {
  const asset = findAsset(state, pattern)
  const href = asset?.url ?? `${site.github.releasesUrl}/tag/${site.github.companionTag}`
  return (
    <a
      href={href}
      {...(asset ? {} : newTab)}
      className='inline-flex h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.08]'
    >
      {icon} {label}
      {asset ? <span className='font-mono text-[11px] text-dim'>{formatSize(asset.size)}</span> : <ArrowUpRight size={14} className='text-muted' aria-hidden />}
    </a>
  )
}

function Note({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className='flex gap-3'>
      <span className='mt-0.5 shrink-0 text-glow'>{icon}</span>
      <span>{children}</span>
    </li>
  )
}

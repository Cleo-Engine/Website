import { site } from '../content/site'
import { newTab } from '../lib/links'
import { GithubIcon } from './BrandIcons'
import { CleoLogo, Wordmark } from './Logo'

const YEAR = new Date().getFullYear()

const columns = [
  {
    title: 'Suite',
    links: [
      { label: 'Cleo Studio', href: site.studioUrl },
      { label: 'Cleo Creator', href: site.creatorUrl },
      { label: 'Downloads', href: site.downloadsPath },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source on GitHub', href: site.github.url },
      { label: 'Releases', href: site.github.releasesUrl },
    ],
  },
]

export function Footer() {
  return (
    <footer className='relative border-t border-white/[0.07] bg-ink-2/60'>
      <div className='mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]'>
        <div>
          <a href={site.homePath} className='inline-flex items-center gap-3 text-white'>
            <CleoLogo className='w-10' halo={false} haloBlur='5px' label='' />
            <Wordmark className='text-sm' />
          </a>
          <p className='mt-4 max-w-sm text-sm leading-relaxed text-muted'>
            Engine, Studio and Creator: one suite for building games in your browser or on your desktop. The engine
            is open source.
          </p>
          <a {...newTab} href={site.github.url} className='mt-5 inline-flex items-center gap-2 text-sm text-muted transition hover:text-white'>
            <GithubIcon size={16} /> {site.github.owner}/{site.github.repo}
          </a>
        </div>
        {columns.map(col => (
          <div key={col.title}>
            <h3 className='font-mono text-[11px] tracking-[0.24em] text-dim uppercase'>{col.title}</h3>
            <ul className='mt-4 space-y-2.5'>
              {col.links.map(link => (
                <li key={link.label}>
                  <a {...newTab} href={link.href} className='text-sm text-muted transition hover:text-white'>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className='border-t border-white/[0.06]'>
        <p className='mx-auto max-w-7xl px-5 py-6 text-xs text-dim sm:px-8'>
          © {YEAR} Cleo Engine. Every picture and clip on this site was captured in Cleo.
        </p>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { nav, site } from '../content/site'
import { CleoLogo, Wordmark } from './Logo'
import { StartBuildingMenu } from './StartBuilding'
import { cn } from '../lib/cn'

/** The top bar. Off the home page the section links lead back to the home page's sections. */
export function Nav({ page }: { page: 'home' | 'downloads' | 'other' }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const prefix = page === 'home' ? '' : site.homePath

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled ? 'border-b border-white/[0.07] bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <nav className='mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8' aria-label='Main'>
        <a href={site.homePath} className='flex items-center gap-3 text-white' aria-label='Cleo Engine home'>
          <CleoLogo className='w-8' halo={false} haloBlur='4px' label='' />
          <Wordmark className='hidden text-[13px] sm:inline' />
        </a>

        <ul className='ml-6 hidden items-center gap-1 md:flex'>
          {nav.map(item => (
            <li key={item.href}>
              <a href={`${prefix}${item.href}`} className='rounded-full px-3.5 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-white'>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={site.downloadsPath}
              aria-current={page === 'downloads' ? 'page' : undefined}
              className={cn('rounded-full px-3.5 py-2 text-sm transition hover:bg-white/5 hover:text-white', page === 'downloads' ? 'text-white' : 'text-muted')}
            >
              Downloads
            </a>
          </li>
        </ul>

        <div className='ml-auto flex items-center gap-2'>
          <a href={site.downloadsPath} className='grid size-9 place-items-center rounded-full text-muted hover:bg-white/5 hover:text-white md:hidden' aria-label='Downloads'>
            <Download size={18} aria-hidden />
          </a>
          <StartBuildingMenu size='sm' align='right' label='Start building' />
        </div>
      </nav>
    </header>
  )
}

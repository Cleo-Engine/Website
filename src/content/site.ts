/** Where the page sends people. One place to change a URL. */
export const site = {
  /** Cleo Studio on the web (the Engine repo's Firebase site). */
  studioUrl: 'https://studio.cleoengine.com',
  /** Cleo Creator on the web. */
  creatorUrl: 'https://creator.cleoengine.com',
  /** The downloads subpage, a page of its own (downloads/index.html). */
  downloadsPath: '/downloads/',
  homePath: '/',
  /**
   * Where the page's pictures and clips are served from: the media Worker on Cloudflare (cdn/, deployed by
   * deploy.yml), so they never count against Firebase Hosting's transfer. In dev, Vite serves cdn/media itself.
   */
  mediaUrl: 'https://cleo-media.cleoengine.workers.dev',

  github: {
    owner: 'Cleo-Engine',
    repo: 'cleo',
    url: 'https://github.com/Cleo-Engine/cleo',
    releasesUrl: 'https://github.com/Cleo-Engine/cleo/releases',
    /** The rolling release that carries the Cleo Companion's installers (Engine: release.yml, companion-publish). */
    companionTag: 'companion',
  },
} as const

export const nav = [
  { label: 'Suite', href: '#suite' },
  { label: 'Studio', href: '#studio' },
  { label: 'Addons', href: '#addons' },
  { label: 'Technology', href: '#technology' },
] as const

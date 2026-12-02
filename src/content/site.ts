/** Where the page sends people. One place to change a URL. */
export const site = {
  /** Cleo Studio on the web (the Engine repo's Firebase site). */
  studioUrl: 'https://studio.cleoengine.com',
  /** Cleo Creator on the web. */
  creatorUrl: 'https://creator.cleoengine.com',
  /** The downloads subpage, a page of its own (downloads/index.html). */
  downloadsPath: '/downloads/',
  homePath: '/',

  github: {
    owner: 'arielriveros',
    repo: 'cleo',
    url: 'https://github.com/arielriveros/cleo',
    releasesUrl: 'https://github.com/arielriveros/cleo/releases',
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

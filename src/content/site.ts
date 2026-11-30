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

  /** Where "Have a game in mind?" pitches go. */
  pitchEmail: 'cleoengine@gmail.com',
  /**
   * FormSubmit's AJAX endpoint. The first pitch sent makes FormSubmit email the address above an
   * "Activate Form" link; nothing is delivered until it is clicked. After activating, FormSubmit also
   * offers a random alias: put it in place of the address here to keep the address out of the page.
   */
  pitchEndpoint: 'https://formsubmit.co/ajax/cleoengine@gmail.com',
} as const

export const nav = [
  { label: 'Suite', href: '#suite' },
  { label: 'Technology', href: '#technology' },
  { label: 'Examples', href: '#examples' },
] as const

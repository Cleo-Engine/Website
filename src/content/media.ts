/**
 * Every picture and clip the page shows. `npm run media` (scripts/media.mjs) makes them in cdn/media/ from the Studio
 * captures in media-src/ and the Engine repository's captures; `npm run media:publish` puts them on this repository's
 * rolling `media` release under content-hashed names and records those in media-files.json. The page loads them
 * through the media Worker on Cloudflare (cdn/worker.mjs), never from Firebase Hosting, so their bytes never count
 * against the site's transfer.
 *
 * To add one: list its source in scripts/media.mjs, run it and `npm run media:publish`, then add an entry here with
 * the size ffprobe reports. A name media-files.json does not have is a type error, so nothing ships unpublished.
 */

import files from './media-files.json'
import { site } from './site'

/** A file the page can show: one media:publish has put on the release. */
type File = keyof typeof files
/** The published files with this extension, named without it. */
type Stem<Ext extends string, F = File> = F extends `${infer S}${Ext}` ? S : never

/**
 * Where the Worker is: site.mediaUrl, unless VITE_MEDIA_URL says otherwise (a build tested against `wrangler dev`).
 * In dev, /media is the dev server's (vite.config.ts): cdn/media's own files when they are there, else a redirect to
 * the Worker.
 */
const BASE = import.meta.env.VITE_MEDIA_URL || site.mediaUrl
const at = (file: File) => (import.meta.env.DEV ? `/media/${file}` : `${BASE}/${files[file]}`)

export type VideoMedia = {
  kind: 'video'
  src: string
  poster: string
  width: number
  height: number
  alt: string
}

export type ImageMedia = {
  kind: 'image'
  src: string
  width: number
  height: number
  alt: string
}

export type Media = VideoMedia | ImageMedia

const video = (name: Stem<'.mp4'> & Stem<'.webp'>, width: number, height: number, alt: string): VideoMedia => ({
  kind: 'video',
  src: at(`${name}.mp4`),
  poster: at(`${name}.webp`),
  width,
  height,
  alt,
})

const image = (name: Stem<'.webp'>, width: number, height: number, alt: string): ImageMedia => ({
  kind: 'image',
  src: at(`${name}.webp`),
  width,
  height,
  alt,
})

export const media = {
  // Clips (GIF captures, now MP4).
  dungeonRun: video('dungeon-run', 520, 272, 'The Dungeon in play: torch light, shadows on stone and a roll'),
  foliageWalk: video('foliage-walkthrough', 520, 290, 'Grass bending away from a capsule walking through it'),
  campfire: video('fx-campfire', 340, 400, 'A campfire flame simulated in the FX Creator'),
  waterSplash: video('fx-water-splash', 642, 270, 'The same liquid splash landing on a water surface and on solid ground'),
  mercurySplash: video('fx-mercury-splash', 440, 248, 'A splash of a heavy, metallic liquid'),
  bloodSpatter: video('fx-blood-spatter', 440, 310, 'A red liquid splashing onto the ground and leaving a stain'),
  fireCreatorVsEngine: video('fx-creator-vs-engine-fire', 562, 340, 'Left: the FX Creator simulating fire live. Right: the same fire as a baked flipbook on a campfire in the engine'),

  // Screen recordings of Studio and the Creator (media-src/).
  sandboxAi: video('sandbox-ai', 1280, 720, 'The Sandbox in play: enemies run by their AI brains move between stairs and cover and shoot back at the player'),
  polyHaven: video('addon-poly-haven', 1600, 900, 'Studio’s Poly Haven tab: browsing free models, then importing a treasure chest into the Sandbox'),
  claudePinball: video('addon-claude-pinball', 1600, 900, 'Claude Code in Studio’s Claude panel, asked to develop a pinball game, building and playing a 3D pinball table'),
  creatorSmoke: video('creator-fx-smoke', 1600, 756, 'The FX Creator’s GPU solver: smoke and fire flowing around a sphere dragged through the simulation'),
  creatorGrass: video('creator-foliage-grass', 1600, 754, 'The Foliage Creator regrowing a clump of grass as its blade count and clump radius change'),

  // Screenshots of Studio (media-src/).
  sceneEditor: image('studio-scene-editor', 1918, 1030, 'Cleo Studio with the Valley open: scene elements, the scene tree, a split viewport, the inspector and the Assets explorer'),
  studioLandscape: image('studio-landscape', 1534, 1000, 'Studio’s Landscape tools: the sculpt brush beside a barn, and the landscape’s paint layers'),
  studioMaterials: image('studio-materials', 1919, 1030, 'Studio’s material editor: a PBR brass material on a preview sphere, with its texture slots'),
  studioAnimator: image('studio-animator', 1916, 1036, 'Studio’s animator: the mannequin’s locomotion state graph, its clips and its linked parameters'),
  studioAiBrain: image('studio-ai-brain', 1914, 1030, 'Studio’s brain editor: an enemy’s behaviour graph with patrol, search, engage and cover states'),
  studioScripting: image('studio-scripting', 1916, 1032, 'Studio’s script editor stopped on a breakpoint, with the call stack and variables'),
  studioSequencer: image('studio-sequencer', 1919, 1034, 'Studio’s sequencer: the Valley Tour’s tracks and keys under the viewport'),

  // Stills.
  debugViews: image('debug-views', 1280, 800, 'The renderer’s debug channels on one view: final image, albedo, normals and shadow cascades'),
  sandboxCover: image('sandbox-cover', 1600, 900, 'The Sandbox example at sunset: ramps, stairs, crates, mannequins and a car'),
} satisfies Record<string, Media>

/**
 * A full-bleed loop behind content (the hero's): decorative, so no alt text. Its sources are the same footage at
 * different sizes, the first whose `media` query matches is played, so a phone does not download the desktop file.
 */
export type BackdropMedia = {
  poster: string
  width: number
  height: number
  sources: { src: string; media?: string }[]
}

export const backdrops = {
  /** The Valley's cinematic tour, its letterbox bars cropped off (media-src/Cleo Valley.mp4): full size on wide screens. */
  valley: {
    poster: at('valley-backdrop.webp'),
    width: 1920,
    height: 840,
    sources: [
      { src: at('valley-backdrop-960.mp4'), media: '(max-width: 767px)' },
      { src: at('valley-backdrop-1280.mp4'), media: '(max-width: 1279px)' },
      { src: at('valley-backdrop.mp4') },
    ],
  },
} satisfies Record<string, BackdropMedia>

/**
 * Every picture and clip the page shows. Files live in public/media/ and are made by
 * `npm run media` (scripts/media.mjs) from the Engine repository's captures. To add one: list its
 * source in scripts/media.mjs, run it, then add an entry here with the size ffprobe reports.
 */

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

const video = (name: string, width: number, height: number, alt: string): VideoMedia => ({
  kind: 'video',
  src: `/media/${name}.mp4`,
  poster: `/media/${name}.webp`,
  width,
  height,
  alt,
})

const image = (name: string, width: number, height: number, alt: string): ImageMedia => ({
  kind: 'image',
  src: `/media/${name}.webp`,
  width,
  height,
  alt,
})

export const media = {
  // Clips (GIF captures, now MP4).
  valleyRun: video('valley-run', 520, 272, 'A knight running through the Valley: foliage swaying in the wind, motion blur and a third-person camera'),
  dungeonRun: video('dungeon-run', 520, 272, 'The Dungeon in play: torch light, shadows on stone and a roll'),
  foliageWalk: video('foliage-walkthrough', 520, 290, 'Grass bending away from a capsule walking through it'),
  campfire: video('fx-campfire', 340, 400, 'A campfire flame simulated in the FX Creator'),
  waterSplash: video('fx-water-splash', 642, 270, 'The same liquid splash landing on a water surface and on solid ground'),
  mercurySplash: video('fx-mercury-splash', 440, 248, 'A splash of a heavy, metallic liquid'),
  bloodSpatter: video('fx-blood-spatter', 440, 310, 'A red liquid splashing onto the ground and leaving a stain'),
  fireCreatorVsEngine: video('fx-creator-vs-engine-fire', 562, 340, 'Left: the FX Creator simulating fire live. Right: the same fire as a baked flipbook on a campfire in the engine'),
  decalCreatorVsEngine: video('fx-creator-vs-engine-decal', 542, 286, 'Left: a liquid stain simulated in the FX Creator. Right: the same stain as a decal flipbook in the engine'),

  // Stills.
  valleyHero: image('valley-hero', 1280, 672, 'The knight in the Valley’s village: physical sky, terrain foliage and thatched houses'),
  dungeonTorches: image('dungeon-torches', 1280, 672, 'Torch-lit stone halls in the Dungeon example'),
  editorOverview: image('editor-overview', 1280, 720, 'Cleo Studio with the Valley open: scene tree, viewport, inspector and asset explorer'),
  landscapeEditor: image('landscape-editor', 1280, 720, 'Studio’s Landscape mode: sculpt tools and the layer stack over a 2 km terrain'),
  foliageMaterial: image('foliage-material', 1280, 720, 'Studio’s material panel editing a foliage material'),
  debugViews: image('debug-views', 1280, 800, 'The renderer’s debug channels on one view: final image, albedo, normals and shadow cascades'),
  creatorFx: image('creator-fx', 1280, 720, 'The FX Creator simulating a campfire inside its simulation region'),
  creatorFoliage: image('creator-foliage', 1280, 720, 'The Foliage Creator growing an oak from parameters, with three LOD levels'),
  fxPresets: image('fx-presets', 1252, 794, 'Six fire and smoke presets from the FX Creator'),
  sandboxCover: image('sandbox-cover', 1600, 900, 'The Sandbox example at sunset: ramps, stairs, crates, mannequins and a car'),
} satisfies Record<string, Media>

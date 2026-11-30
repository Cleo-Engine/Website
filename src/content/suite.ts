import { media, type Media } from './media'

export type ProductId = 'engine' | 'studio' | 'creator'

export type Product = {
  id: ProductId
  name: string
  role: string
  headline: string
  body: string
  points: string[]
  /** Shown in turn, a few seconds each, in the row's frame. `contain` for clips with captions burnt in. */
  reel: { media: Media; caption: string; fit?: 'cover' | 'contain' }[]
  link?: { label: string; href: string }
}

export const products: Product[] = [
  {
    id: 'engine',
    name: 'Cleo Engine',
    role: 'The runtime',
    headline: 'A modern, open-source engine that runs on the web and the desktop.',
    body:
      'A deferred renderer on WebGPU and WebGL 2, real physics, character animation and AI, scripted in TypeScript. The same engine runs in Studio, in the Creator and in every game you publish.',
    points: [
      'Open source on GitHub: every line of the engine, from the renderer to the physics',
      'WebGPU and WebGL 2 behind one render hardware interface',
      'Physically based light with real exposure, GI volumes and volumetric skies',
      'Jolt Physics in a Web Worker: ragdolls, vehicles and cloth',
      'Animator graphs, foot IK, retargeting and AI brains',
      'Multiplayer, save games and a full 2D pipeline built in',
    ],
    reel: [
      { media: media.valleyRun, caption: 'The Valley in play: foliage in the wind, motion blur and a third-person camera rig.' },
      { media: media.dungeonRun, caption: 'The Dungeon: photometric torch light, shadowed stone and a dodge roll.' },
      { media: media.valleyHero, caption: 'A physical sky over terrain foliage and translucent leaves.' },
    ],
    link: { label: 'Read the source on GitHub', href: 'github' },
  },
  {
    id: 'studio',
    name: 'Cleo Studio',
    role: 'The editor',
    headline: 'Build every part of your game in one place.',
    body:
      'Scenes, assets, terrain, animation, effects, UI and code in one dockable workspace. Open it in a browser tab with nothing to install, or as a desktop app that keeps your project in a folder on disk.',
    points: [
      '17 editor modes: landscape, animation, materials, particles, sequencer, UI and more',
      'Sculpt and paint 2 km landscapes with layered surfaces and foliage',
      'TypeScript scripts with breakpoints and stepping in VS Code',
      'Play, simulate and test multiplayer with a window per player',
      'Publish a self-contained web or desktop game in one step',
      'Let an AI agent such as Claude Code work in Studio over MCP',
    ],
    reel: [
      { media: media.editorOverview, caption: 'Studio with the Valley open: scene tree, viewport, inspector and assets.' },
      { media: media.landscapeEditor, caption: 'Landscape mode: sculpt, paint and scatter foliage over a 2 km terrain.' },
      { media: media.debugViews, caption: 'Every buffer of the renderer, one click away: albedo, normals, cascades.' },
      { media: media.foliageMaterial, caption: 'The material editor, here on a foliage material with wind and translucency.' },
    ],
    link: { label: 'Open Studio in your browser', href: 'studio' },
  },
  {
    id: 'creator',
    name: 'Cleo Creator',
    role: 'The procedural asset tool',
    headline: 'Generate the assets your world needs.',
    body:
      'Terrain, effects, plants and animation from parameters and a seed. Save, and the asset appears in Studio a second later, in every project. The Creator previews with the same engine, so what you see is what ships.',
    points: [
      'World Creator: node-graph terrain with erosion, rivers, sea and lakes',
      'FX Creator: volumetric fire, smoke and explosions, plus liquid splashes and pours',
      'Foliage Creator: grass, bushes, trees and rocks with LODs and impostors',
      'Motion Creator: character animation from a few key poses',
      'GPU compute on WebGPU, and every asset reproducible from its seed',
    ],
    reel: [
      { media: media.fireCreatorVsEngine, caption: 'The FX Creator’s live simulation, and the same fire baked into the engine.', fit: 'contain' },
      { media: media.creatorFoliage, caption: 'The Foliage Creator growing an oak, with three LOD levels and an impostor.' },
      { media: media.creatorFx, caption: 'A campfire simulated in the FX Creator’s volumetric fluid solver.' },
    ],
    link: { label: 'Open the Creator', href: 'creator' },
  },
]

/** Short clips for the "in motion" gallery. */
export const gallery: { media: Media; title: string; body: string; span?: 'wide' | 'tall' }[] = [
  { media: media.foliageWalk, title: 'Foliage that gives way', body: 'Grass bends away from whatever walks through it, and springs back.', span: 'wide' },
  { media: media.campfire, title: 'Volumetric fire', body: 'Simulated in the FX Creator, played back as a lit flipbook.', span: 'tall' },
  { media: media.waterSplash, title: 'Liquid simulation', body: 'One splash, landing on a water surface and on solid ground.', span: 'wide' },
  { media: media.dungeonRun, title: 'Light underground', body: 'Torches in real lumens, shadows and bloom, metered like a camera.' },
  { media: media.bloodSpatter, title: 'Liquids leave a mark', body: 'Splashes land as animated decals on whatever they hit.' },
  { media: media.mercurySplash, title: 'Any liquid you like', body: 'Viscosity, colour and metalness are parameters.' },
]

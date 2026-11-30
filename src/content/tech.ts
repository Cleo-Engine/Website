import {
  Atom, Bot, CloudSun, Clapperboard, Cpu, Mountain, Rocket, SunMedium,
  type LucideIcon,
} from 'lucide-react'

export type TechGroup = {
  icon: LucideIcon
  title: string
  lead: string
  items: string[]
}

/** The technology section's cards. Every line is a feature in the Engine repository's docs. */
export const techGroups: TechGroup[] = [
  {
    icon: Cpu,
    title: 'Rendering',
    lead: 'A deferred renderer on WebGPU and WebGL 2.',
    items: [
      'Deferred shading with a light grid, and a forward path for glass, particles and custom materials',
      'Temporal AA with FXAA, camera motion blur and a thin-lens depth of field',
      'Cascaded shadow maps for the sun, shadowed point and spot lights',
      'Parallax occlusion mapping, decal volumes, cel and custom shading',
    ],
  },
  {
    icon: SunMedium,
    title: 'Physically based light',
    lead: 'Lights in lux and lumens, metered like a camera.',
    items: [
      'Photometric lights and auto exposure in EV100, with local exposure',
      'AgX and ACES tone mapping and colour LUT grading',
      'Screen-space ambient occlusion with one-bounce indirect light, and screen-space reflections',
      'GI volumes: relightable light probes that follow the sun, sky and baked lights',
    ],
  },
  {
    icon: CloudSun,
    title: 'Sky and weather',
    lead: 'Skies that move, weather that lands.',
    items: [
      'A physical sky atmosphere through a full day and night cycle',
      'Volumetric clouds that cast shadows on the ground',
      'Volumetric fog lit by the sun and every light, with god rays',
      'Weather volumes: rain that puddles and snow that settles, kept out from under roofs',
    ],
  },
  {
    icon: Mountain,
    title: 'Worlds at scale',
    lead: 'Kilometres of terrain, millions of plants.',
    items: [
      'Two-stage occlusion culling: a CPU terrain depth pass plus GPU occlusion queries',
      'GPU-driven foliage culling with indirect draws on WebGPU',
      'Octahedral impostors and LOD chains for distant trees',
      'Water bodies: rivers with baked flow, live waves, surf and buoyancy',
    ],
  },
  {
    icon: Atom,
    title: 'Physics',
    lead: 'Jolt Physics by default, off the main thread.',
    items: [
      'Physics in a Web Worker, replying through shared memory',
      'Reactive ragdolls that stagger, brace, fall and get back up',
      'Vehicles on virtual wheels: engine, gearbox, suspension and tyres',
      'Cloth on characters, triggers, shape queries and named collision layers',
    ],
  },
  {
    icon: Clapperboard,
    title: 'Animation and cinematics',
    lead: 'Characters that move with weight.',
    items: [
      'Animator state graphs with layers, bone masks, blend spaces and sync groups',
      'Foot IK with foot locking on slopes and stairs, root motion and sockets',
      'Retargeting between skeletons, poses and clip events',
      'A cinematic sequencer with gameplay tracks and movie rendering',
    ],
  },
  {
    icon: Bot,
    title: 'Code and AI',
    lead: 'TypeScript all the way down.',
    items: [
      'TypeScript scripts with decorators, debugged with breakpoints in VS Code',
      'AI brains: behaviour, goal and fuzzy-logic graphs, with perception',
      'Navmesh baking with obstacle carving and pathfinding',
      'Multiplayer: synced state, net calls and dedicated hosts',
    ],
  },
  {
    icon: Rocket,
    title: 'Ship it',
    lead: 'From Studio to players in one step.',
    items: [
      'Publish a self-contained game for the web or as a desktop app',
      'Save slots, checkpoints and scenes that remember the player',
      'A flat 2D pipeline: tilemaps, sprites and batching',
      'AI agents such as Claude Code can build alongside you over MCP',
    ],
  },
]

/** The marquee's keywords: names a game developer will recognise. */
export const techKeywords: string[][] = [
  ['WebGPU', 'WebGL 2', 'Deferred shading', 'Temporal AA', 'Cascaded shadows', 'Screen-space reflections', 'SSAO', 'Screen-space GI', 'GI probe volumes', 'Volumetric clouds', 'Volumetric fog', 'Physical sky', 'AgX tone mapping', 'Auto exposure', 'Parallax occlusion', 'Decals'],
  ['Jolt Physics', 'Physics worker', 'Reactive ragdolls', 'Vehicle simulation', 'Cloth', 'Foot IK', 'Blend spaces', 'Retargeting', 'Navmesh', 'Behaviour graphs', 'GPU particles', 'Octahedral impostors', 'GPU culling', 'Occlusion culling', 'TypeScript', 'MCP'],
]

export const stats = [
  { value: '2', label: 'graphics APIs, one renderer' },
  { value: '17', label: 'editor modes in Studio' },
  { value: '4', label: 'procedural tools in the Creator' },
  { value: '5', label: 'example projects to open' },
]

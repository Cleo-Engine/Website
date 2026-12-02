import {
  AudioLines, Box, BrainCircuit, Boxes, Clapperboard, Code, Component, Crosshair, Ellipsis, Grid3x3, Layers, Mountain,
  Palette, PanelsTopLeft, PersonStanding, SlidersHorizontal, Sparkles, type LucideIcon,
} from 'lucide-react'
import { media, type Media, type VideoMedia } from './media'

export type StudioView = {
  id: string
  /** The tab's name and its one line. */
  label: string
  line: string
  icon: LucideIcon
  title: string
  body: string
  points: string[]
  /** A screenshot of Studio, shown in the tour's frame. */
  media: Media
  /** A clip of the result in play, in a corner of the frame. */
  inset?: { media: VideoMedia; label: string }
}

/**
 * The "Inside Studio" tour, one view per editor. Every line is a feature in the Engine repository's docs
 * (docs/studio/) and can be seen in its screenshot.
 */
export const studioViews: StudioView[] = [
  {
    id: 'scenes',
    label: 'Scenes',
    line: 'Build the world node by node',
    icon: Boxes,
    title: 'A scene editor with room to work',
    body:
      'Pick an element, drop it in, tune it in the inspector. Here the Valley’s wind is selected: its arrows sweep across both viewport panes while its gusts are set on the right.',
    points: [
      'Ten families of scene elements, from gameplay and cameras to effects, environment and simulation',
      'Split the viewport: one pane to edit in, up to three more to watch from other angles',
      'An inspector card for every node, with presets for its settings',
      'An Assets explorer with the game’s files, and Poly Haven and the Creator as roots of their own',
    ],
    media: media.sceneEditor,
  },
  {
    id: 'landscape',
    label: 'Landscape',
    line: 'Sculpt, paint and plant terrain',
    icon: Mountain,
    title: 'Shape kilometres of terrain with a brush',
    body:
      'Landscape mode holds the brushes: sculpt the ground, paint its surfaces and scatter plants, right where the houses already stand.',
    points: [
      'Eleven sculpt brushes, from Ramp and Terrace to thermal and rain erosion and image stamps',
      'Paint the landscape material’s layers, or fill, clear or invert a layer in one click',
      'Scatter foliage with the same brush; Q, W and E switch between sculpt, paint and foliage',
    ],
    media: media.studioLandscape,
  },
  {
    id: 'materials',
    label: 'Materials',
    line: 'Surfaces, from brass to grass',
    icon: Palette,
    title: 'Materials you see as you tune them',
    body:
      'A material opens on its own preview, here a brass pot’s material from Poly Haven. Every slider redraws it at once.',
    points: [
      'Six shading models: PBR, foliage, cel, Blinn-Phong, unlit, and your own WGSL or GLSL shader',
      'Texture slots for colour, metallic, roughness, normal, occlusion, emission and height',
      'Parallax from the height map, with its depth set in world units',
      'Preview on a sphere, a plane or a box, and choose how the UVs are projected',
    ],
    media: media.studioMaterials,
  },
  {
    id: 'animator',
    label: 'Animator',
    line: 'Characters that move with weight',
    icon: PersonStanding,
    title: 'Animation graphs for whole characters',
    body:
      'The mannequin’s locomotion: standing, turning, moving, stopping, jumping, landing, crouching, stairs and getting into a car, each a state in one graph.',
    points: [
      'States play a clip, a blend space or a pose; transitions fire on parameters and triggers',
      'Parameters linked straight to the character’s own values: speed, direction, turning, sprinting',
      'One shared animator drives every character on a skeleton, and any one can be detached',
      'Per state: foot locking, and how the body reacts when it is hit',
    ],
    media: media.studioAnimator,
  },
  {
    id: 'ai',
    label: 'AI brains',
    line: 'Enemies that think',
    icon: BrainCircuit,
    title: 'Brains you can read at a glance',
    body:
      'A brain is what an agent decides with. This enemy patrols, searches, takes cover, closes in and backs off, and the clip in the corner is that brain in play.',
    points: [
      'Behaviour machines: states that follow a path, idle, flee, strafe or hand over to a script',
      'Transitions on what the agent senses: in sight, seconds since seen, hurt, in a vehicle',
      'Goal graphs and fuzzy logic for agents that weigh their options',
      'One brain asset drives any number of agents',
    ],
    media: media.studioAiBrain,
    inset: { media: media.sandboxAi, label: 'In play' },
  },
  {
    id: 'scripting',
    label: 'Scripting',
    line: 'TypeScript, debugged in place',
    icon: Code,
    title: 'Code with the whole engine at hand',
    body:
      'Scripts are TypeScript, edited in Studio or in VS Code. Here the Sandbox’s character script is stopped on a breakpoint, its variables open beside it.',
    points: [
      'Completions for the engine’s whole API, one Ctrl+Space away',
      '@attribute fields become sliders in the inspector, grouped and ranged',
      'In the desktop app: breakpoints, stepping, the call stack, variables and expressions',
      'Prefer VS Code? Save there and the script updates in Studio at once',
    ],
    media: media.studioScripting,
  },
  {
    id: 'sequencer',
    label: 'Sequencer',
    line: 'Cinematics on a timeline',
    icon: Clapperboard,
    title: 'Direct a film inside your game',
    body:
      'The Valley’s 2:50 tour was made here: its foliage, its light, a storm, then snow and a new day, keyed on one timeline.',
    points: [
      'Tracks for camera paths and cuts, properties, events, animation, audio, spawns and scripts',
      'Key any property of any node: the clouds, the wind, the weather, a fade',
      'Gameplay tracks spawn templates, play clips and take control of a character for a shot',
      'Render the sequence to a movie',
    ],
    media: media.studioSequencer,
  },
]

/**
 * The tour's last tab, "…and much more": the editors it has no screenshot of, as a grid of cards in place of the
 * frame. From the Engine repository's docs/studio/modes.md.
 */
export const moreEditors = {
  label: '…and much more',
  line: 'An editor for every asset',
  icon: Ellipsis,
  title: 'And an editor for everything else',
  body:
    'Every asset a game is made of opens in an editor of its own, beside the scene it belongs to. Open Studio to try every one of them.',
  link: { label: 'Open Studio and look around', href: 'studio' },
  editors: [
    { icon: PanelsTopLeft, name: 'UI', line: 'Menus and HUDs, laid out and anchored on screen' },
    { icon: Sparkles, name: 'Particle systems', line: 'Emitters and their module stacks, previewed live' },
    { icon: Grid3x3, name: 'Tilemaps', line: 'Paint tiles in 2D scenes, and slice tilesets' },
    { icon: Component, name: 'Templates', line: 'Prefabs, authored in a scene of their own' },
    { icon: Box, name: 'Models', line: 'LOD levels, cull distance and a preview' },
    { icon: Layers, name: 'Terrain materials', line: 'Base surface, blending and foliage rules' },
    { icon: Crosshair, name: 'Blend spaces', line: 'Clips mixed by speed and direction, in 1D or 2D' },
    { icon: AudioLines, name: 'Sounds', line: 'Waveform, loop region and effects' },
    { icon: SlidersHorizontal, name: 'Options', line: 'Renderer, input map and publishing, over a live render' },
  ] satisfies { icon: LucideIcon; name: string; line: string }[],
}

import { Droplets, Gamepad2, type LucideIcon } from 'lucide-react'
import { media, type Media } from './media'

export type Example = {
  name: string
  kind: string
  body: string
  tags: string[]
  /** With footage the example gets a large card; without, a compact one with an icon. */
  media?: Media
  icon?: LucideIcon
  credit?: string
}

/** The example projects that ship with Studio (Engine: examples/<slug>/example.json). */
export const examples: Example[] = [
  {
    name: 'Valley',
    kind: '3D scenery',
    body:
      'A 2 km mountain valley with a day and night cycle: forests and meadows grown in the Foliage Creator, a torch-lit hamlet with houses you can walk into, a windmill, mist and god rays, all lit by baked GI volumes. Play opens a cinematic tour made with the sequencer.',
    tags: ['Landscape', 'Foliage', 'GI volumes', 'Sequencer'],
    media: media.valleyRun,
  },
  {
    name: 'Dungeon',
    kind: 'Souls-like',
    body:
      'A three-level torch-lit dungeon with stamina combat, rolls and lock-on, a bonfire that saves the game, a sorcerer, an elite knight and a boss behind a fog gate.',
    tags: ['Combat', 'AI brains', 'Ragdolls', 'Save games'],
    media: media.dungeonRun,
  },
  {
    name: 'Sandbox',
    kind: 'Locomotion playground',
    body:
      'A character that walks, jogs and sprints in eight directions with its feet planted by IK on ramps and stairs, a car to drive on the vehicle simulation, and firearms in first and third person.',
    tags: ['Foot IK', 'Vehicles', 'First person', 'Motion capture'],
    media: media.sandboxCover,
    credit: 'Car: “Dirty car” by 3D Error 404, CC BY 4.0',
  },
  {
    name: 'Island',
    kind: 'Water demo',
    body:
      'An island from the World Creator in open sea, with rivers that run from the peak into a lake and on to the sea, drizzle, wind and a day cycle.',
    tags: ['World Creator', 'Rivers', 'Weather'],
    icon: Droplets,
  },
  {
    name: 'Duskwell',
    kind: '2D metroidvania',
    body:
      'Pixel-perfect at 480 × 270: a three-hit combo, bats that wake as you pass, one-way platforms, checkpoints and a dash relic, with parallax backdrops and glowing torches.',
    tags: ['2D pipeline', 'Tilemaps', 'Checkpoints'],
    icon: Gamepad2,
  },
]

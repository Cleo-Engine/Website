import { Bot, Package, type LucideIcon } from 'lucide-react'
import { media, type VideoMedia } from './media'

export type Addon = {
  id: 'poly-haven' | 'claude'
  icon: LucideIcon
  name: string
  /** The addon's group in Project ▸ Addons, and whether it is experimental. */
  chip: string
  headline: string
  body: string
  points: string[]
  media: VideoMedia
  caption: string
  link: { label: string; href: string; external: boolean }
}

/**
 * The addons section. Every line is a feature in the Engine repository's docs: docs/studio/addons.md,
 * poly-haven.md and ai-agent-link.md.
 */
export const addons: Addon[] = [
  {
    id: 'poly-haven',
    icon: Package,
    name: 'Poly Haven',
    chip: 'Studio addon · Experimental',
    headline: 'A free library of real-world assets, a drag away.',
    body:
      'The Poly Haven addon brings Poly Haven’s CC0 models, materials and HDRI skies into a Studio dock tab. Drag a card onto the viewport or the Assets explorer, and it is downloaded, imported and placed.',
    points: [
      'Models arrive at their real size, in metres, through the model import wizard',
      'Materials tile at their real size, with the height map as parallax',
      'An HDRI becomes the scene’s sky and its environment map',
      'CC0: free for any use, commercial included. No account or key needed',
    ],
    media: media.polyHaven,
    caption: 'From the Poly Haven tab into the Sandbox: a treasure chest, downloaded, imported and placed.',
    link: { label: 'Visit polyhaven.com', href: 'https://polyhaven.com', external: true },
  },
  {
    id: 'claude',
    icon: Bot,
    name: 'Build with Claude',
    chip: 'AI addons · MCP server and Claude Code',
    headline: 'An AI agent that works in Studio beside you.',
    body:
      'The MCP server addon links Studio to an AI agent: Claude Code in Studio’s own Claude panel, in a terminal or an IDE, or Claude Desktop. It reads the open project, changes it while you watch, and plays the game to check its work.',
    points: [
      'Builds scenes, templates and materials, and writes and attaches TypeScript scripts',
      'Plays the game, presses its keys and reads back what moved and what the console said',
      'Takes screenshots of the viewport, from up to four angles at once',
      'Each request is one undo step: Ctrl+Z takes all of it back',
      'The Claude panel runs your own Claude Code, signed in with your Claude account',
    ],
    media: media.claudePinball,
    caption:
      'One prompt, “Develop a pinball game”: Claude Code built the table, its rules and its scripts in Studio, then played it to test it. 31 minutes, sped up.',
    link: { label: 'Get the Cleo Companion', href: '/downloads/#companion', external: false },
  },
]

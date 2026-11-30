// The page's footage, converted from the Engine repository's captures.
//
//   npm run media                     (or: node scripts/media.mjs [path/to/Engine])
//
// GIFs become H.264 MP4s (a tenth of the bytes, and they loop the same way) with a WebP poster from their
// first frame; stills become WebP. Everything lands in public/media/, named after its source. The page
// lists what it shows in src/content/media.ts: add a clip here, run this, then add its entry there.
// Needs ffmpeg with libx264 and libwebp on PATH.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, copyFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const page = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engine = path.resolve(process.argv[2] ?? path.join(page, '..', 'Engine'));
const docsMedia = path.join(engine, 'docs', 'media');
const out = path.join(page, 'public', 'media');

/** Looping clips: source GIF in docs/media. */
const clips = [
  'valley-run',
  'dungeon-run',
  'foliage-walkthrough',
  'fx-campfire',
  'fx-water-splash',
  'fx-mercury-splash',
  'fx-blood-spatter',
  'fx-creator-vs-engine-fire',
  'fx-creator-vs-engine-decal',
];

/** Stills: [source path, output name, max width]. */
const stills = [
  [path.join(docsMedia, 'valley-hero.jpg'), 'valley-hero', 1280],
  [path.join(docsMedia, 'dungeon-torches.jpg'), 'dungeon-torches', 1280],
  [path.join(docsMedia, 'editor-overview.jpg'), 'editor-overview', 1280],
  [path.join(docsMedia, 'landscape-editor.jpg'), 'landscape-editor', 1280],
  [path.join(docsMedia, 'foliage-material.jpg'), 'foliage-material', 1280],
  [path.join(docsMedia, 'debug-views.jpg'), 'debug-views', 1280],
  [path.join(docsMedia, 'creator-fx.jpg'), 'creator-fx', 1280],
  [path.join(docsMedia, 'creator-foliage.jpg'), 'creator-foliage', 1280],
  [path.join(docsMedia, 'fx-presets.jpg'), 'fx-presets', 1280],
  [path.join(engine, 'examples', 'sandbox', 'Assets', 'Publishing', 'Source', 'Cover.jpg'), 'sandbox-cover', 1600],
];

function ffmpeg(args) {
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
}

function size(file) {
  return `${(statSync(file).size / 1024).toFixed(0)} KB`;
}

if (!existsSync(docsMedia)) {
  console.error(`No docs/media under ${engine}. Pass the Engine repository's path.`);
  process.exit(1);
}
mkdirSync(out, { recursive: true });

for (const name of clips) {
  const src = path.join(docsMedia, `${name}.gif`);
  if (!existsSync(src)) { console.warn(`skip ${name}: no ${src}`); continue; }
  const mp4 = path.join(out, `${name}.mp4`);
  const poster = path.join(out, `${name}.webp`);
  // Even dimensions for yuv420p; faststart so playback begins before the whole file arrives.
  ffmpeg(['-i', src, '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow',
    '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
  ffmpeg(['-i', src, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', poster]);
  console.log(`${name}: ${size(src)} gif -> ${size(mp4)} mp4, poster ${size(poster)}`);
}

for (const [src, name, maxWidth] of stills) {
  if (!existsSync(src)) { console.warn(`skip ${name}: no ${src}`); continue; }
  const webp = path.join(out, `${name}.webp`);
  ffmpeg(['-i', src, '-vf', `scale='min(${maxWidth},iw)':-2:flags=lanczos`, '-c:v', 'libwebp', '-quality', '84', webp]);
  console.log(`${name}: ${size(src)} -> ${size(webp)} webp`);
}

// The social card (scripts/brand.py) and og:image want a JPEG.
copyFileSync(path.join(docsMedia, 'valley-hero.jpg'), path.join(out, 'valley-hero.jpg'));

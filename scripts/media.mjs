// The page's footage, converted from the Studio captures in media-src/ and the Engine repository's captures.
//
//   npm run media                     (or: node scripts/media.mjs [path/to/Engine])
//   npm run media -- --captures       (media-src/ only)
//
// Captures in media-src/ (full-size screen recordings and screenshots) become H.264 MP4s at a web size with a WebP
// poster from a chosen moment, and WebP stills. The Engine's GIFs become H.264 MP4s (a tenth of the bytes, and they
// loop the same way) with a WebP poster from their first frame; its stills become WebP. Everything lands in
// public/media/. The page lists what it shows in src/content/media.ts: add a source here, run this, then add its
// entry there. Needs ffmpeg with libx264 and libwebp on PATH.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const capturesOnly = args.includes('--captures');
const page = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const engine = path.resolve(args.find(a => !a.startsWith('--')) ?? path.join(page, '..', 'Engine'));
const docsMedia = path.join(engine, 'docs', 'media');
const captures = path.join(page, 'media-src');
const out = path.join(page, 'public', 'media');

/** Studio and Creator screen recordings in media-src/: [file, output name, max width, poster time in s, crf]. */
const captureClips = [
  ['Pinball Claude.mp4', 'addon-claude-pinball', 1600, 30, 26],
  ['Poly Haven.mp4', 'addon-poly-haven', 1600, 2, 24],
  ['AI.mp4', 'sandbox-ai', 1280, 3, 25],
  ['fluids.mp4', 'creator-fx-smoke', 1600, 8, 22],
  ['foliage.mp4', 'creator-foliage-grass', 1600, 8, 25],
];

/** Studio screenshots in media-src/: [file, output name, max width]. Full width, so the UI's text stays sharp. */
const captureStills = [
  ['Scene Editor.png', 'studio-scene-editor', 1920],
  ['Landscape.png', 'studio-landscape', 1920],
  ['Materials.png', 'studio-materials', 1920],
  ['Animator.png', 'studio-animator', 1920],
  ['AI Graph.png', 'studio-ai-brain', 1920],
  ['Scripting.png', 'studio-scripting', 1920],
  ['Sequencer.png', 'studio-sequencer', 1920],
];

/** Looping clips: source GIF in the Engine's docs/media. */
const clips = [
  'dungeon-run',
  'foliage-walkthrough',
  'fx-campfire',
  'fx-water-splash',
  'fx-mercury-splash',
  'fx-blood-spatter',
  'fx-creator-vs-engine-fire',
];

/** Stills from the Engine: [source path, output name, max width]. */
const stills = [
  [path.join(docsMedia, 'debug-views.jpg'), 'debug-views', 1280],
  [path.join(engine, 'examples', 'sandbox', 'Assets', 'Publishing', 'Source', 'Cover.jpg'), 'sandbox-cover', 1600],
];

function ffmpeg(ffArgs) {
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...ffArgs], { stdio: 'inherit' });
}

function size(file) {
  return `${(statSync(file).size / 1024).toFixed(0)} KB`;
}

function webpStill(src, name, maxWidth) {
  const webp = path.join(out, `${name}.webp`);
  ffmpeg(['-i', src, '-vf', `scale='min(${maxWidth},iw)':-2:flags=lanczos`, '-c:v', 'libwebp', '-quality', '84', webp]);
  console.log(`${name}: ${size(src)} -> ${size(webp)} webp`);
}

mkdirSync(out, { recursive: true });

// ---------- media-src/ ----------

for (const [file, name, maxWidth, posterAt, crf] of captureClips) {
  const src = path.join(captures, file);
  if (!existsSync(src)) { console.warn(`skip ${name}: no ${src}`); continue; }
  const mp4 = path.join(out, `${name}.mp4`);
  const poster = path.join(out, `${name}.webp`);
  const scale = `scale='min(${maxWidth},iw)':-2:flags=lanczos`;
  // The page plays them muted, so the audio track goes; faststart so playback begins before the whole file arrives.
  ffmpeg(['-i', src, '-vf', `${scale},fps=30`, '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf),
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
  ffmpeg(['-ss', String(posterAt), '-i', src, '-frames:v', '1', '-vf', scale, '-c:v', 'libwebp', '-quality', '82', poster]);
  console.log(`${name}: ${size(src)} -> ${size(mp4)} mp4, poster ${size(poster)}`);
}

for (const [file, name, maxWidth] of captureStills) {
  const src = path.join(captures, file);
  if (!existsSync(src)) { console.warn(`skip ${name}: no ${src}`); continue; }
  webpStill(src, name, maxWidth);
}

// ---------- The Engine's docs/media ----------

if (capturesOnly) process.exit(0);
if (!existsSync(docsMedia)) {
  console.warn(`No docs/media under ${engine}: the Engine's footage was skipped. Pass the Engine repository's path.`);
  process.exit(0);
}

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
  webpStill(src, name, maxWidth);
}

// Publishes the page's footage (cdn/media/, made by `npm run media`) to this repository's rolling `media` release,
// which the media Worker (cdn/worker.mjs) serves from Cloudflare. The way the Engine publishes its examples.
//
//   npm run media:publish               upload what is new, then write src/content/media-files.json
//   npm run media:publish -- --prune    also delete release files the page no longer names
//   npm run media:publish -- --dry-run  say what would happen, change nothing
//
// Each file goes up under a name carrying its content's hash (valley-backdrop.mp4 -> valley-backdrop-1a2b3c4d.mp4),
// so a published name never changes meaning: the Worker lets browsers keep it for a year, and re-encoding a clip
// publishes a new name instead of serving a stale copy. src/content/media-files.json maps each file to its published
// name, and the page builds its URLs from it, so commit it with the change that needed the new footage.
//
// Needs the GitHub CLI (gh), signed in with write access to the repository.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'Cleo-Engine/Website';
const TAG = 'media';

const args = process.argv.slice(2);
const prune = args.includes('--prune');
const dryRun = args.includes('--dry-run');
const page = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(page, 'cdn', 'media');
const manifestPath = path.join(page, 'src', 'content', 'media-files.json');

/** The published name: the file's name with the first 8 hex digits of its SHA-256 before the extension. */
function publishedName(file) {
  const hash = createHash('sha256').update(readFileSync(path.join(dir, file))).digest('hex').slice(0, 8);
  const ext = path.extname(file);
  return `${path.basename(file, ext)}-${hash}${ext}`;
}

function gh(ghArgs, opts = {}) {
  return execFileSync('gh', ghArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], ...opts });
}

let files;
try {
  files = readdirSync(dir).filter(f => /\.(mp4|webp|png|jpg)$/.test(f)).sort();
} catch {
  console.error(`No ${dir}: run npm run media first.`);
  process.exit(1);
}
if (files.length === 0) {
  console.error(`Nothing in ${dir}: run npm run media first.`);
  process.exit(1);
}

const manifest = Object.fromEntries(files.map(f => [f, publishedName(f)]));

// The release, made the first time: a prerelease, so it never becomes the repository's "latest".
let published = [];
try {
  published = JSON.parse(gh(['release', 'view', TAG, '--repo', REPO, '--json', 'assets'])).assets.map(a => a.name);
} catch {
  console.log(`No ${TAG} release on ${REPO} yet: making it.`);
  if (!dryRun) {
    gh(['release', 'create', TAG, '--repo', REPO, '--prerelease', '--latest=false', '--title', 'Website media',
      '--notes', 'The pictures and clips cleoengine.com shows, served through the media Worker (cdn/). Published by npm run media:publish: every file is named by its content, so nothing here is ever replaced in place.']);
  }
}

const have = new Set(published);
const missing = Object.values(manifest).filter(n => !have.has(n));
const wanted = new Set(Object.values(manifest));
const stale = published.filter(n => !wanted.has(n));

if (missing.length) {
  // gh names an asset after its file, so the files go up from a folder of copies under their published names.
  const staging = mkdtempSync(path.join(tmpdir(), 'cleo-media-'));
  try {
    const byPublished = Object.fromEntries(Object.entries(manifest).map(([f, n]) => [n, f]));
    const paths = missing.map(n => {
      const to = path.join(staging, n);
      copyFileSync(path.join(dir, byPublished[n]), to);
      return to;
    });
    console.log(`${dryRun ? 'Would upload' : 'Uploading'} ${missing.length}: ${missing.join(', ')}`);
    if (!dryRun) gh(['release', 'upload', TAG, ...paths, '--repo', REPO], { stdio: ['ignore', 'inherit', 'inherit'] });
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
} else {
  console.log('Every file is already on the release.');
}

if (stale.length) {
  if (prune) {
    console.log(`${dryRun ? 'Would delete' : 'Deleting'} ${stale.length} the page no longer names: ${stale.join(', ')}`);
    if (!dryRun) for (const n of stale) gh(['release', 'delete-asset', TAG, n, '--repo', REPO, '--yes']);
  } else {
    console.log(`${stale.length} on the release the page no longer names (--prune deletes them): ${stale.join(', ')}`);
  }
}

if (!dryRun) {
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Wrote ${path.relative(page, manifestPath)} (${files.length} files).`);
}

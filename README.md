# cleoengine.com

The Cleo Engine suite's landing page (`/`) and downloads page (`/downloads/`). React 19, TypeScript, Vite 8
and Tailwind CSS 4. Static output, no server.

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck, then dist/
npm run preview    # serve dist/
npm run lint       # oxlint
npm run deploy     # build, then deploy live to Firebase Hosting (see Deploying)
npm run media      # make the footage in cdn/media (needs ffmpeg; see Footage)
npm run media:publish   # put it on the `media` release the media Worker serves from
```

## Where things are

| Path | What |
|---|---|
| `src/content/site.ts` | Every outside URL (Studio, Creator, the GitHub repo) and the top bar's links |
| `src/content/suite.ts` | The Engine / Studio / Creator rows and the "In motion" clips |
| `src/content/tech.ts` | The technology cards, the marquee keywords and the stats strip |
| `src/content/studio.ts` | The "Inside Studio" tour: one view per editor |
| `src/content/addons.ts` | The addons section: Poly Haven, and the MCP server with Claude Code |
| `src/content/media.ts` | Every picture and clip the page shows |
| `src/content/media-files.json` | Each footage file's published, content-hashed name (written by `npm run media:publish`) |
| `src/sections/` | The home page's sections, top to bottom in `src/pages/Home.tsx` |
| `src/pages/Downloads.tsx` | The downloads page |
| `src/pages/NotFound.tsx` | The 404 page (`404.html`) |
| `public/brand/` | Logo files (generated, see Logo) |
| `cdn/` | The media Worker (`worker.mjs`, `wrangler.toml`), and `cdn/media/`, the footage `npm run media` makes (not in git) |
| `media-src/` | The full-size Studio and Creator captures the footage is made from (not in git, never deployed) |

Copy lives in `src/content/`. Each line there describes a feature in the Engine repository's docs, so check a new
claim against the docs before adding it.

## Footage

The footage never touches Firebase Hosting, so it costs the site none of its transfer. It lives on this
repository's rolling `media` release and reaches the page through the **media Worker** on Cloudflare
(`cdn/worker.mjs`, at `site.mediaUrl`), the way web Studio downloads the Engine's examples:

1. `npm run media` (`scripts/media.mjs`, needs ffmpeg) makes the files in `cdn/media/`.
2. `npm run media:publish` (`scripts/media-publish.mjs`, needs `gh` with write access) uploads every new file under
   a name carrying its content's hash (`valley-backdrop-d91b44de.mp4`) and writes `src/content/media-files.json`.
   Commit that file. `-- --prune` also deletes release files nothing names any more; `-- --dry-run` changes nothing.
3. The page builds each URL from that manifest. A name in `media.ts` the manifest does not list is a type error, so
   `npm run build` fails before an unpublished clip can ship.

The Worker passes each file through with its proper type, CORS and byte ranges (Safari will not play a video
without them), and lets browsers keep it for a year: a published name never changes meaning, so a re-encoded clip
gets a new one. GitHub's own release downloads cannot be used directly (octet-stream with nosniff, behind a
short-lived signed redirect). In dev, `/media/<file>` is `cdn/media`'s own copy when it is there, so new footage
shows before it is published, and otherwise a redirect to the Worker. To try a build against `wrangler dev` in
`cdn/`, build with `VITE_MEDIA_URL=http://127.0.0.1:8787`.

`npm run media` makes `cdn/media/` from these sources:

- **`media-src/`:** full-size screen recordings and screenshots of Studio and the Creator. Each recording becomes an
  H.264 MP4 at 1280 or 1600 px with no audio, plus a WebP poster from a moment the script names. Each screenshot
  becomes a WebP at its full width, so the UI's text stays sharp. `npm run media -- --captures` converts only these,
  and `npm run media -- --only=<name>` only the outputs with that name.
- **The hero's background** (`media-src/Cleo Valley.mp4`, the Valley's cinematic tour): its letterbox bars cropped
  off and its fade in from black skipped, encoded three times: at the capture's full 1920 px for screens 1280 px and
  wider (capped at 3 Mbit/s, close to the capture itself), 1280 px for tablets and 960 px for phones. The page picks
  one by screen width. Its poster is its first frame.
- **The Engine repository's captures** (`../Engine/docs/media`, plus the Sandbox cover): each GIF becomes an H.264
  MP4 with a WebP poster, and each still becomes WebP.

To add a clip, put its source in `media-src/` or the Engine's docs, list it in the script, run it, and add an entry
to `src/content/media.ts` (`media`, or `backdrops` for a background) with the size ffprobe reports, then
`npm run media:publish`. Keep footage out of `public/`: everything in it is deployed to Firebase.

Clips play muted on loop only while they are on screen. The hero's background has a pause button of its own in
its corner, and it is the one loop that plays for visitors who ask for reduced motion as well (the owner's choice:
the button is there to stop it). For visitors who ask for reduced motion they wait on
their poster until someone presses play, and the Studio tour does not move on by itself. Footage of Studio and the
Creator has an expand button that opens it full size in a lightbox. A frame that holds several (a suite row's reel,
the Studio tour) shows previous and next arrows on its sides while the mouse is over it, and takes a sideways swipe
on a touch screen.

The Engine's captures date from 2026-10-31, before the rename to Studio, and its GIFs are about 520 px wide.
Recapturing them at 1280 px or more (Engine: `npm run docs:media`) and rerunning `npm run media` would make them
sharper. The `media-src/` captures are from 2026-12-01 and show the current Studio.

## Logo

`npm run brand` (`scripts/brand.py`, needs Python with Pillow) makes `public/brand/` from the Engine's logo masters
(`applications/app-kit/src/assets/logo/cleo_color.png` and `cleo_bw.png`): the trimmed logo, the 30-column pixel copy
behind the pixel-scan effect (the same effect as Studio's splash screen), the favicons and the 1200×630 social card.

## Downloads

The page asks the GitHub API for the latest release of `Cleo-Engine/cleo` and links the installers that
electron-builder names `Cleo-Studio-Setup-<version>.exe` (Windows) and `Cleo-Studio-<version>-x86_64.AppImage`
(Linux). It finds the Cleo Companion on the rolling `companion` release. Answers are cached in session storage
for 15 minutes, because GitHub allows each visitor 60 unauthenticated requests an hour. Until there is a release,
the cards link to the releases page and say no installer is published yet. macOS has no build, so its card points
to the browser Studio.

## Deploying

The site is the **default site** of the Cleo Firebase project. `firebase.json` names no site on purpose.
Studio and the Creator live on sites of their own in the same project, which the Engine repository's release
names explicitly, so the two repositories never deploy over each other.

- **Automatic:** `.github/workflows/deploy.yml` builds every pull request to `main` (lint, typecheck, build). Every
  push to `main` deploys live: first the media Worker to Cloudflare, then the page to Firebase, so the page never
  goes live pointing at a Worker that cannot serve it. It can also be started by hand from the Actions tab.
- **From your machine:** `npm run deploy` builds and deploys the page live. `npm run deploy:preview` deploys to a
  preview channel instead and prints its temporary URL, which expires after 7 days. The media Worker deploys with
  `npx wrangler deploy` in `cdn/`.

`firebase.json` has these caching and security settings:
- **Never cached:** HTML is served `no-cache`, so a deploy shows up at once.
- **Cached for a year:** `/assets/` (hashed file names).
- **Cached for a week:** `/brand/`. (The footage is the media Worker's: cached for a year, see Footage.)
- **On every response:** `nosniff`, `strict-origin-when-cross-origin` and `X-Frame-Options: DENY`.

Any missing path gets `404.html`.

### One-time setup

1. **Repository.** Push this folder to its own GitHub repository, with `main` as the branch that deploys.
2. **Repository settings** (Settings → Secrets and variables → Actions). Copy two values from the Engine
   repository; they're the same project and the same service account:
   - The variable `FIREBASE_PROJECT_ID`.
   - The secret `FIREBASE_SERVICE_ACCOUNT` (the service account's JSON key).

   If either is missing, the deploy job stops and names it.
3. **Cloudflare.** Copy the Engine repository's two secrets here too: `CLOUDFLARE_API_TOKEN` and
   `CLOUDFLARE_ACCOUNT_ID`. The media Worker deploys to the same account as the Engine's examples Worker. If either
   is missing, the media job stops and names it, and the page is not deployed.
4. **Local deploys.**
   - Copy `.env.example` to `.env.local` and fill in `FIREBASE_PROJECT_ID`.
   - Sign the Firebase CLI in with the Google account that owns the Cleo project: `firebase login:add`, then
     `firebase login:use <that account>`.
   - Check with `firebase projects:list`: the project should be listed.
5. **The domain.**
   - In the Firebase console, open Hosting, choose the default site and click "Add custom domain". Add
     `cleoengine.com` first.
   - Then add `www.cleoengine.com`, set to redirect to `cleoengine.com`.
   - At GoDaddy, remove the parking records for the root domain. Add the A and TXT records the console lists.
   - Firebase issues the SSL certificate itself once DNS resolves, which can take up to a day.

`public/robots.txt` and `public/sitemap.xml` point search engines at `https://cleoengine.com/`. Add a page to
the sitemap when you add one to `vite.config.ts`.

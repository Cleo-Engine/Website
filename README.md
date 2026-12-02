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
| `src/sections/` | The home page's sections, top to bottom in `src/pages/Home.tsx` |
| `src/pages/Downloads.tsx` | The downloads page |
| `src/pages/NotFound.tsx` | The 404 page (`404.html`) |
| `public/media/`, `public/brand/` | Footage and logo files (generated, see below) |
| `media-src/` | The full-size Studio and Creator captures the footage is made from (not deployed) |

Copy lives in `src/content/`. Each line there describes a feature in the Engine repository's docs, so check a new
claim against the docs before adding it.

## Footage

`npm run media` (`scripts/media.mjs`, needs ffmpeg) makes `public/media/` from two sources:

- **`media-src/`:** full-size screen recordings and screenshots of Studio and the Creator. Each recording becomes an
  H.264 MP4 at 1280 or 1600 px with no audio, plus a WebP poster from a moment the script names. Each screenshot
  becomes a WebP at its full width, so the UI's text stays sharp. `npm run media -- --captures` converts only these.
- **The Engine repository's captures** (`../Engine/docs/media`, plus the Sandbox cover): each GIF becomes an H.264
  MP4 with a WebP poster, and each still becomes WebP.

To add a clip, put its source in `media-src/` or the Engine's docs, list it in the script, run it, and add an entry
to `src/content/media.ts` with the size ffprobe reports. Keep sources out of `public/`: everything in it is
deployed.

Clips play muted on loop only while they are on screen. For visitors who ask for reduced motion they wait on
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

The page asks the GitHub API for the latest release of `arielriveros/cleo` and links the installers that
electron-builder names `Cleo-Studio-Setup-<version>.exe` (Windows) and `Cleo-Studio-<version>-x86_64.AppImage`
(Linux). It finds the Cleo Companion on the rolling `companion` release. Answers are cached in session storage
for 15 minutes, because GitHub allows each visitor 60 unauthenticated requests an hour. Until there is a release,
the cards link to the releases page and say no installer is published yet. macOS has no build, so its card points
to the browser Studio.

## Deploying

The site is the **default site** of the Cleo Firebase project. `firebase.json` names no site on purpose.
Studio and the Creator live on sites of their own in the same project, which the Engine repository's release
names explicitly, so the two repositories never deploy over each other.

- **Automatic:** `.github/workflows/deploy.yml` builds every pull request to `main` (lint, typecheck, build) and
  deploys every push to `main` live. It can also be started by hand from the Actions tab.
- **From your machine:** `npm run deploy` builds and deploys live. `npm run deploy:preview` deploys to a preview
  channel instead and prints its temporary URL, which expires after 7 days.

`firebase.json` has these caching and security settings:
- **Never cached:** HTML is served `no-cache`, so a deploy shows up at once.
- **Cached for a year:** `/assets/` (hashed file names).
- **Cached for a week:** `/media/` and `/brand/`.
- **On every response:** `nosniff`, `strict-origin-when-cross-origin` and `X-Frame-Options: DENY`.

Any missing path gets `404.html`.

### One-time setup

1. **Repository.** Push this folder to its own GitHub repository, with `main` as the branch that deploys.
2. **Repository settings** (Settings → Secrets and variables → Actions). Copy two values from the Engine
   repository; they're the same project and the same service account:
   - The variable `FIREBASE_PROJECT_ID`.
   - The secret `FIREBASE_SERVICE_ACCOUNT` (the service account's JSON key).

   If either is missing, the deploy job stops and names it.
3. **Local deploys.**
   - Copy `.env.example` to `.env.local` and fill in `FIREBASE_PROJECT_ID`.
   - Sign the Firebase CLI in with the Google account that owns the Cleo project: `firebase login:add`, then
     `firebase login:use <that account>`.
   - Check with `firebase projects:list`: the project should be listed.
4. **The domain.**
   - In the Firebase console, open Hosting, choose the default site and click "Add custom domain". Add
     `cleoengine.com` first.
   - Then add `www.cleoengine.com`, set to redirect to `cleoengine.com`.
   - At GoDaddy, remove the parking records for the root domain. Add the A and TXT records the console lists.
   - Firebase issues the SSL certificate itself once DNS resolves, which can take up to a day.

`public/robots.txt` and `public/sitemap.xml` point search engines at `https://cleoengine.com/`. Add a page to
the sitemap when you add one to `vite.config.ts`.

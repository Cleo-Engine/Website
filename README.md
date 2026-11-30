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
| `src/content/site.ts` | Every outside URL: Studio, Creator, GitHub repo, the pitch address and its form endpoint |
| `src/content/suite.ts` | The Engine / Studio / Creator rows and the "In motion" clips |
| `src/content/tech.ts` | The technology cards, the marquee keywords and the stats strip |
| `src/content/examples.ts` | The example projects |
| `src/content/media.ts` | Every picture and clip the page shows |
| `src/sections/` | The home page's sections, top to bottom in `src/pages/Home.tsx` |
| `src/pages/Downloads.tsx` | The downloads page |
| `src/pages/NotFound.tsx` | The 404 page (`404.html`) |
| `public/media/`, `public/brand/` | Footage and logo files (generated, see below) |

Copy lives in `src/content/`. Each line there describes a feature in the Engine repository's docs, so check a new
claim against the docs before adding it.

## Footage

`npm run media` (`scripts/media.mjs`, needs ffmpeg) converts the Engine repository's captures
(`../Engine/docs/media`, plus the Sandbox cover) into `public/media/`: each GIF becomes an H.264 MP4 with a WebP
poster, and each still becomes WebP. To add a clip, list it in the script, run it, and add an entry to
`src/content/media.ts` with the size ffprobe reports.

Clips play muted on loop only while they are on screen. For visitors who ask for reduced motion they wait on
their poster until someone presses play.

The captures date from 2026-10-31, before the rename to Studio, and the GIFs are about 520 px wide. Recapturing
them at 1280 px or more (Engine: `npm run docs:media`) and rerunning `npm run media` would make them sharper.
Island and Duskwell have no footage yet, so they show as compact cards.

## Logo

`npm run brand` (`scripts/brand.py`, needs Python with Pillow) makes `public/brand/` from the Engine's logo masters
(`applications/app-kit/src/assets/logo/cleo_color.png` and `cleo_bw.png`): the trimmed logo, the 30-column pixel copy
behind the pixel-scan effect (the same effect as Studio's splash screen), the favicons and the 1200×630 social card.

## "Have a game in mind?"

The form posts to [FormSubmit](https://formsubmit.co) (`site.pitchEndpoint`), which emails it to
cleoengine@gmail.com. There is no server of ours involved.

1. **Activate it once before launch.** The first submission makes FormSubmit send an "Activate Form" email to
   cleoengine@gmail.com, and nothing is delivered until that link is clicked. Send a test pitch from the live site
   and click the link.
2. **Optional:** FormSubmit then offers a random alias for the address. Put it in `site.pitchEndpoint` in place of
   the address to keep the address out of the page source.

If FormSubmit fails, the dialog offers a `mailto:` link with the pitch filled in.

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
5. **The pitch form.** Send one pitch from the live site and click FormSubmit's activation link in
   cleoengine@gmail.com (see "Have a game in mind?" above).

`public/robots.txt` and `public/sitemap.xml` point search engines at `https://cleoengine.com/`. Add a page to
the sitemap when you add one to `vite.config.ts`.

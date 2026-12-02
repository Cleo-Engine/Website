// The media Worker: the page's pictures and clips, served from Cloudflare so none of their bytes count against
// Firebase Hosting's transfer. The files themselves live on this repository's rolling `media` release, published by
// `npm run media:publish` (scripts/media-publish.mjs) the way the Engine publishes its examples; this Worker passes
// them through. GitHub's release downloads cannot be used by the page directly: they are sent as
// application/octet-stream with nosniff (an <img> refuses them) and from a redirect to a short-lived signed URL.
//
//   GET /<name>-<sha8>.<ext>   a published file: mp4, webp, png or jpg. Named by its content, so cached for a year.
//
// Byte ranges are passed through (GitHub's asset CDN answers them): Safari will not play a video without them, and
// they let every browser seek and loop without downloading the clip again. Only names of that shape, and only
// GET/HEAD/OPTIONS: it serves one release of one repository, not as an open proxy. REPO and TAG come from
// wrangler.toml.

const FILE = /^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{8}\.(mp4|webp|png|jpg)$/

const TYPES = { mp4: 'video/mp4', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' }

const COMMON = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Range',
  'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges, ETag',
  // The page is on another origin (cleoengine.com).
  'Cross-Origin-Resource-Policy': 'cross-origin',
  'X-Content-Type-Options': 'nosniff',
}

function reply(status, body, extra = {}) {
  return new Response(body, { status, headers: { ...COMMON, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache', ...extra } })
}

/**
 * github.com answers a release download with a redirect to a signed URL on its asset CDN, good for a few minutes.
 * Each isolate keeps the ones it was given for a minute, so a video's run of range requests asks github.com once.
 */
const signed = new Map()
const SIGNED_FOR_MS = 60_000

async function signedUrl(env, name) {
  const kept = signed.get(name)
  if (kept && kept.until > Date.now()) return kept.url
  const res = await fetch(`https://github.com/${env.REPO}/releases/download/${env.TAG}/${name}`, { redirect: 'manual' })
  const url = res.headers.get('Location')
  if (res.status < 300 || res.status >= 400 || !url) return { status: res.status }
  signed.set(name, { url, until: Date.now() + SIGNED_FOR_MS })
  return url
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...COMMON, 'Access-Control-Max-Age': '86400' } })
    if (request.method !== 'GET' && request.method !== 'HEAD') return reply(405, 'Method not allowed', { Allow: 'GET, HEAD, OPTIONS' })

    const name = new URL(request.url).pathname.slice(1)
    const match = FILE.exec(name)
    if (!match) return reply(404, 'Not found')

    const url = await signedUrl(env, name)
    if (typeof url !== 'string') return url.status === 404 ? reply(404, 'Not found') : reply(502, `The release answered HTTP ${url.status}`)

    const range = request.headers.get('Range')
    let upstream = await fetch(url, { method: request.method, headers: range ? { Range: range } : {} })
    if (upstream.status === 403 || upstream.status === 410) {
      // The signed URL ran out sooner than expected: ask github.com again, once.
      signed.delete(name)
      const again = await signedUrl(env, name)
      if (typeof again !== 'string') return reply(502, `The release answered HTTP ${again.status}`)
      upstream = await fetch(again, { method: request.method, headers: range ? { Range: range } : {} })
    }
    if (upstream.status === 416) {
      return reply(416, 'Range not satisfiable', { 'Content-Range': upstream.headers.get('Content-Range') ?? '' })
    }
    if (upstream.status !== 200 && upstream.status !== 206) return reply(502, `The release answered HTTP ${upstream.status}`)

    const headers = new Headers(COMMON)
    headers.set('Content-Type', TYPES[match[1]])
    headers.set('Accept-Ranges', 'bytes')
    // Named by its content: what is behind a name never changes.
    headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    for (const h of ['Content-Length', 'Content-Range', 'ETag', 'Last-Modified']) {
      const v = upstream.headers.get(h)
      if (v) headers.set(h, v)
    }
    // Streamed through, never buffered: a Worker's memory is far smaller than a clip.
    return new Response(request.method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers })
  },
}

import { createReadStream, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { site } from './src/content/site.ts'

const page = (p: string) => fileURLToPath(new URL(p, import.meta.url))

const MEDIA_TYPES: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
}

/**
 * In dev, /media/<file> is cdn/media's own file when `npm run media` has made it there (so new footage shows before
 * it is published), and otherwise a redirect to its published copy through the media Worker (media-files.json). A
 * build never includes either: the page points at the Worker (src/content/media.ts), so Firebase Hosting carries no
 * footage. Byte ranges are answered, as the Worker does, because Safari will not play a video without them.
 */
function devMedia(dir: string, manifest: string): Plugin {
  return {
    name: 'cleo-dev-media',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/media', (req, res, next) => {
        let name: string
        try { name = decodeURIComponent((req.url ?? '/').split('?')[0]).replace(/^\/+/, '') } catch { return next() }
        const file = path.join(dir, name)
        if (!name || name.includes('..') || !file.startsWith(dir + path.sep)) return next()
        let size: number
        try {
          size = statSync(file).size
        } catch {
          let published: string | undefined
          try { published = (JSON.parse(readFileSync(manifest, 'utf8')) as Record<string, string>)[name] } catch { /* no manifest */ }
          if (!published) return next()
          res.statusCode = 302
          res.setHeader('Location', `${site.mediaUrl}/${published}`)
          res.end()
          return
        }
        res.setHeader('Content-Type', MEDIA_TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream')
        res.setHeader('Accept-Ranges', 'bytes')
        const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '')
        if (range && (range[1] || range[2])) {
          const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]))
          const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
          if (start > end || start >= size) {
            res.statusCode = 416
            res.setHeader('Content-Range', `bytes */${size}`)
            res.end()
            return
          }
          res.statusCode = 206
          res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
          res.setHeader('Content-Length', String(end - start + 1))
          createReadStream(file, { start, end }).pipe(res)
          return
        }
        res.setHeader('Content-Length', String(size))
        createReadStream(file).pipe(res)
      })
    },
  }
}

// https://vite.dev/config/
// Each page is its own HTML entry, so /downloads/ is a real file on any static host (no rewrites), and 404.html
// is the page Firebase Hosting serves for any path the site does not have.
export default defineConfig({
  plugins: [react(), tailwindcss(), devMedia(page('./cdn/media'), page('./src/content/media-files.json'))],
  build: {
    rolldownOptions: {
      input: {
        home: page('./index.html'),
        downloads: page('./downloads/index.html'),
        notfound: page('./404.html'),
      },
    },
  },
})

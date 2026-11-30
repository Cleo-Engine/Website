import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
// Each page is its own HTML entry, so /downloads/ is a real file on any static host (no rewrites), and 404.html
// is the page Firebase Hosting serves for any path the site does not have.
export default defineConfig({
  plugins: [react(), tailwindcss()],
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

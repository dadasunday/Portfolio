import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteDescription, siteTitle } from './src/data/profile.js'

// The tab title and page description carry the headline title, so they are written from
// the same data as the site and the résumé instead of being typed into index.html.
function pageDescription() {
  return {
    name: 'page-description',
    transformIndexHtml: () => [
      { tag: 'title', children: siteTitle, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'description', content: siteDescription }, injectTo: 'head' },
    ],
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageDescription()],
  base: '/Portfolio/',
})

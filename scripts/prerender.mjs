// Renders the React app to static HTML for both languages, so the content
// is readable without JavaScript (crawlers, link previews, screening tools).
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

for (const [lang, file] of [['en', 'dist/index.html'], ['de', 'dist/de/index.html']]) {
  const html = readFileSync(file, 'utf8')
  writeFileSync(file, html.replace('<!--app-->', render(lang)))
}
rmSync('dist-ssr', { recursive: true })

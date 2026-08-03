import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const siteUrl = (process.env.SITE_URL || 'https://tiancai-nvyou.2732837934az.workers.dev').replace(/\/$/, '')
const catalogSource = readFileSync(resolve(root, 'docs/book/catalog.generated.ts'), 'utf8')
const serializedCatalog = catalogSource.replace(/^\/\/[^\n]*\n/, '').replace(/^.*?=\s*/, '').replace(/\s*;\s*$/, '')
const chapters = JSON.parse(serializedCatalog)
const urls = ['/', '/catalog', '/characters', ...chapters.map((chapter) => chapter.href)]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}\n</urlset>\n`
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
const output = resolve(root, 'docs/.vitepress/dist')

writeFileSync(resolve(output, 'sitemap.xml'), sitemap)
writeFileSync(resolve(output, 'robots.txt'), robots)

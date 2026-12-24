// Scrie fiecare pagină ca HTML static, plus sitemap.xml și robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
const { build, SITE } = await import(pathToFileURL('dist-ssr/entry-server.js').href)
const read = async f => JSON.parse(await readFile(`content/${f}.json`, 'utf8'))
const [works, cats, reviews, quotes] = await Promise.all(['works', 'cats', 'reviews', 'quotes'].map(read))
const tpl = await readFile('dist/index.html', 'utf8'), pages = build({ works, cats, reviews, quotes })
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
// Copia rămâne neindexată până la lansare (SITE_LIVE=1), ca să nu concureze cu site-ul actual.
const live = process.env.SITE_LIVE === '1'
await Promise.all(pages.map(async p => {
  const url = SITE.url + p.path, t = esc(p.title), d = esc(p.desc), img = SITE.url + encodeURI(p.image ?? '/og.jpg')
  const head = [`<title>${t}</title>`, `<meta name="description" content="${d}">`,
    ...(p.noindex || !live ? ['<meta name="robots" content="noindex">'] : []), ...(p.noindex ? [] : [`<link rel="canonical" href="${url}">`]),
    '<link rel="icon" href="/favicon.png" type="image/png">', '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<meta property="og:type" content="website">', '<meta property="og:locale" content="ro_RO">', `<meta property="og:title" content="${t}">`, `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${url}">`, `<meta property="og:image" content="${img}">`, '<meta name="twitter:card" content="summary_large_image">'].join('\n    ')
  const file = p.path === '/404' ? 'dist/404.html' : `dist${p.path}index.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, tpl.replace('<!--head-->', () => head).replace('<!--app-->', () => p.html))
}))
const urls = pages.filter(p => !p.noindex).map(p => `  <url><loc>${SITE.url}${encodeURI(p.path)}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE.url}/sitemap.xml\n`)
await rm('dist-ssr', { recursive: true })
console.log(`${pages.length} pagini generate`)

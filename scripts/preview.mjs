import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import { build } from 'vite'
const quick = process.argv.includes("--fara-imagini")
if (!quick) await rm("preview", { recursive: true, force: true })
await mkdir("preview/packs", { recursive: true }); await mkdir("preview/data", { recursive: true })
const { output } = await build({ logLevel: 'error', build: { write: false, assetsInlineLimit: 1e8, cssCodeSplit: false, copyPublicDir: false, rollupOptions: { input: 'src/preview.tsx', output: { inlineDynamicImports: true } } } })
const js = output.find(o => o.type === 'chunk').code, css = output.find(o => o.fileName.endsWith('.css')).source
await writeFile('preview/index.html', `<!doctype html>
<html lang="ro"><head><meta charset="utf-8"><title>caricaturasunt.eu, versiunea nouă</title>
<meta name="claude:search" content="Previzualizarea noii versiuni a site-ului caricaturasunt.eu, al caricaturistului Adrian Bighei: servicii și oferte, portofoliu cu peste 1.100 de lucrări, recenzii Google, despre, contact și pagini legale. Site de prezentare în română, alb, negru și verde lime, cu desenele în prim-plan.">
<meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="site.css"></head>
<body><div id="root"><p style="padding:40px">Se încarcă portofoliul…</p></div><script type="module" src="site.js"></script></body></html>`)
await writeFile('preview/site.css', css); await writeFile('preview/site.js', js)
for (const f of ['logo.webp', 'logo-mare.webp', 'adrian-autoportret.webp', 'adrian-bighei.webp', 'cabina-foto.webp']) await cp(`public/${f}`, `preview/${f}`)
await cp('public/stele', 'preview/stele', { recursive: true })
await cp('public/oferte', 'preview/oferte', { recursive: true })
for (const f of ['works', 'cats', 'reviews', 'quotes']) await cp(`content/${f}.json`, `preview/data/${f}.json`)
if (quick) process.exit(0)
const works = JSON.parse(await readFile('content/works.json')), where = {}, MAX = 1.5e6
const pack = async (kind, names, size, q) => {
  let n = 0, cur = {}, bytes = 0
  const flush = async () => { if (bytes) await writeFile(`preview/packs/${kind}${n++}.json`, JSON.stringify(cur)); cur = {}; bytes = 0 }
  for (let i = 0; i < names.length; i += 24) {
    const part = names.slice(i, i + 24), bufs = await Promise.all(part.map(p => sharp(`public/img/${p}.webp`).resize(size, size, { fit: 'inside', withoutEnlargement: true }).webp({ quality: q }).toBuffer()))
    for (const [j, b] of bufs.entries()) { const s = b.toString('base64'); if (bytes + s.length > MAX) await flush(); cur[part[j]] = s; bytes += s.length; where[`${part[j]}|${kind}`] = n }
  }
  await flush(); return n
}
const uniq = a => [...new Set(a)]
console.log('pachete', await pack('s', uniq(works.flatMap(w => w.images[0] ? [w.images[0].p] : [])), 360, 62), await pack('l', uniq(works.flatMap(w => w.images.map(i => i.p))), 620, 58))
await writeFile('preview/data/where.json', JSON.stringify(where))

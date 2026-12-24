// Verifică dist/: linkuri, ancore, alt, meta, secrete. `--release` cere și datele legale.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p] })
const files = walk('dist'), bad = [], titles = new Map(), release = process.argv.includes('--release')
const resolve = p => p.endsWith('/') ? `dist${p}index.html` : `dist${p}`
for (const f of files.filter(f => f.endsWith('.html'))) {
  const h = readFileSync(f, 'utf8'), say = m => bad.push(`${f}: ${m}`)
  const t = h.match(/<title>(.*?)<\/title>/)?.[1], d = h.match(/name="description" content="(.*?)"/)?.[1].replace(/&\w+;/g, '"')
  if (!t || t.length > 80) say(`titlu lipsă sau prea lung (${t?.length})`)
  if (!d || d.length < 60 || d.length > 165) say(`descriere lipsă sau lungime nepotrivită (${d?.length})`)
  if (titles.has(t)) say(`titlu duplicat cu ${titles.get(t)}`); titles.set(t, f)
  if ((h.match(/<h1/g) ?? []).length !== 1) say('trebuie exact un h1')
  if (!h.includes('og:image"')) say('lipsește imaginea de previzualizare')
  for (const [i] of h.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(i)) say(`imagine fără alt: ${i.slice(0, 90)}`)
  for (const [, u] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:|tel:|data:)/.test(u)) continue
    if (u.startsWith('http:')) { say(`link nesecurizat ${u}`); continue }
    const [p, hash] = u.split('#'), target = p ? resolve(p) : f
    if (!existsSync(decodeURI(target))) say(`link rupt ${u}`)
    else if (hash && !readFileSync(target, 'utf8').includes(`id="${hash}"`)) say(`ancoră lipsă ${u}`)
  }
  if (release && h.includes('data-todo')) say('date legale necompletate (src/site.ts)')
}
for (const f of files.filter(f => /\.(js|html|css|map)$/.test(f)))
  if (/RESEND_API_KEY|CONTACT_TO|\bre_[A-Za-z0-9_]{16,}|sk_live_|-----BEGIN/.test(readFileSync(f, 'utf8'))) bad.push(`${f}: posibil secret`)
console.log(bad.length ? bad.join('\n') : `OK: ${files.length} fișiere verificate`)
process.exit(bad.length ? 1 : 0)

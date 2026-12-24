// node scripts/images.mjs <dosar-originale>  ->  public/img/*.webp (max 1000 px) și *-s.webp (480 px), fără metadate/GPS.
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import sharp from 'sharp'
const src = process.argv[2]
if (!src) throw new Error('Lipsește dosarul cu originale.')
export const key = f => f.normalize('NFKD').replace(/\.\w+$/, '').replace(/[^\w/-]+/g, '-')
const files = (await readdir(src, { recursive: true })).filter(f => /\.(jpe?g|png|webp|gif)$/i.test(f)), dims = {}, bad = []
// Două originale cu același nume (ex. a.jpg și a.png) primesc extensia în nume.
const count = {}; for (const f of files) count[key(f)] = (count[key(f)] ?? 0) + 1
const name = f => count[key(f)] > 1 ? `${key(f)}-${f.split('.').pop().toLowerCase()}` : key(f)
const todo = [...files]; let skipped = 0
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let f; (f = todo.pop());) try {
    const k = name(f), out = `public/img/${k}`
    const meta = await sharp(join(src, f)).metadata(), turned = meta.orientation >= 5
    const [w, h] = turned ? [meta.height, meta.width] : [meta.width, meta.height], r = Math.min(1, 1000 / Math.max(w, h))
    if (dims[k]) bad.push(`nume dublat ${k}`)
    dims[k] = [Math.round(w * r), Math.round(h * r)]
    if (existsSync(`${out}-s.webp`)) { skipped++; continue }
    await mkdir(dirname(out), { recursive: true })
    const img = sharp(join(src, f)).rotate()
    await img.clone().resize(1000, 1000, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${out}.webp`)
    await img.clone().resize(480, 640, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${out}-s.webp`)
  } catch (e) { bad.push(`${f}: ${e.message}`) }
}))
await writeFile('content/images.json', JSON.stringify(dims))
console.log(`${Object.keys(dims).length} imagini, ${skipped} existente, probleme: ${bad.length}`, bad.slice(0, 8))

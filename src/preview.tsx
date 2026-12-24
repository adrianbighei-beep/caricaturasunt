// Previzualizare: același site, într-o singură pagină, cu imagini din pachete și fără trimitere de mesaje.
import './fonts'
document.documentElement.dataset.spa = ''
import { useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { allPages, type Page } from './pages'
import { sendClicks } from './send'
import { closeMenus, enhance, fill } from './enhance'
import type { Data } from './types'
const get = window.fetch.bind(window), json = (f: string) => get(f).then(r => { if (!r.ok) throw new Error(f); return r.json() })
window.fetch = async () => Response.json({ error: 'Aceasta este o previzualizare, deci mesajul nu a fost trimis.' }, { status: 503 })
const packs = new Map<string, Promise<Record<string, string>>>()
let where: Record<string, string> = {}
async function swap(img: HTMLImageElement) {
  const m = img.getAttribute('src')?.match(/^\/img\/(.+?)(-s)?\.webp$/)
  if (!m) return
  const id = (m[2] ? 's' : 'l') + where[m[1] + (m[2] ? '|s' : '|l')]
  if (!packs.has(id)) packs.set(id, json(`packs/${id}.json`))
  const b = (await packs.get(id)!)[m[1]], src = img.getAttribute('src')
  if (!b || !src?.startsWith('/img/')) return
  img.src = URL.createObjectURL(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: 'image/webp' }))
}
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); void swap(e.target as HTMLImageElement) } }), { rootMargin: '500px' })
const watch = (n: Node) => { if (n instanceof Element) for (const i of [n, ...n.querySelectorAll('img')]) if (i instanceof HTMLImageElement) {
  const s = i.getAttribute('src') ?? ''
  if (s.startsWith('/img/')) seen.observe(i); else if (s.startsWith('/')) i.src = '.' + s
} }
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(watch))).observe(document.documentElement, { childList: true, subtree: true })

function Preview({ pages }: { pages: Map<string, Page> }) {
  const [to, go] = useState({ path: '/', hash: '' })
  useEffect(() => {
    const click = (e: MouseEvent) => {
      closeMenus(e); fill(e); sendClicks(e)
      const a = (e.target as Element).closest('a'), href = a?.getAttribute('href')
      if (href?.endsWith('.pdf')) { if (href[0] === '/') a!.setAttribute('href', '.' + href); return }
      if (e.defaultPrevented || !a || !href || !/^[/#]/.test(href)) return
      e.preventDefault()
      const [p, hash = ''] = href.split('#')
      go(t => ({ path: p || t.path, hash }))
    }
    document.addEventListener('click', click)
    return () => document.removeEventListener('click', click)
  }, [])
  useLayoutEffect(() => { enhance(document.getElementById('root')!); if (to.hash) document.getElementById(to.hash)?.scrollIntoView(); else window.scrollTo({ top: 0, behavior: 'instant' }) }, [to])
  return <div key={to.path} style={{ display: 'contents' }}>{(pages.get(to.path) ?? pages.get('/404')!).body}</div>
}
Promise.all(['works', 'cats', 'reviews', 'quotes', 'where'].map(f => json(`data/${f}.json`))).then(([works, cats, reviews, quotes, w]) => {
  where = w
  createRoot(document.getElementById('root')!).render(<Preview pages={new Map(allPages({ works, cats, reviews, quotes } as Data).map(p => [p.path, p]))} />)
}, () => { document.getElementById('root')!.textContent = 'Previzualizarea nu s-a încărcat. Reîncarcă pagina.' })

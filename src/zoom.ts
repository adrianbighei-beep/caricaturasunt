// Galeria mărită: apropiere cu rotița, cu două degete, cu dublă apăsare, din butoane sau de la tastatură.
type Motion = typeof import('./motion')
const MAX = 6
const ic = (d: string) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
export function gallery(shots: HTMLElement[]) {
  if (!shots.length) return
  const play = (f: (m: Motion) => void) => { if (matchMedia('(prefers-reduced-motion: no-preference)').matches) void import('./motion').then(f) }
  const box = document.createElement('dialog')
  box.className = 'zoom'; box.setAttribute('data-lenis-prevent', ''); box.setAttribute('aria-label', 'Imagine mărită')
  box.innerHTML = `<div class="view"><span><img alt="" draggable="false"></span></div>
    <button type="button" class="shut" data-do="close" aria-label="Închide">${ic('M5 5L19 19M19 5L5 19')}</button>
    <div class="bar"><button type="button" data-do="prev" aria-label="Poza dinainte">${ic('M15 4L7 12L15 20')}</button><button type="button" data-do="out" aria-label="Mai departe">${ic('M5 12H19')}</button><button type="button" data-do="fit" title="Mărimea inițială"><output>100%</output></button><button type="button" data-do="in" aria-label="Mai aproape">${ic('M5 12H19M12 5V19')}</button><button type="button" data-do="next" aria-label="Poza următoare">${ic('M9 4L17 12L9 20')}</button></div>`
  const $ = <T extends Element>(s: string) => box.querySelector<T>(s)!
  const view = $<HTMLElement>('.view'), pan = $<HTMLElement>('.view span'), img = $<HTMLImageElement>('img'), out = $('output')
  const btn = (n: string) => $<HTMLButtonElement>(`[data-do=${n}]`)
  if (shots.length < 2) { btn('prev').hidden = true; btn('next').hidden = true }
  let at = 0, k = 1, x = 0, y = 0
  const draw = (smooth: boolean) => {
    // Poza nu poate fi scoasă de pe ecran.
    const mx = Math.max(0, (img.offsetWidth * k - view.clientWidth) / 2), my = Math.max(0, (img.offsetHeight * k - view.clientHeight) / 2)
    x = Math.min(mx, Math.max(-mx, x)); y = Math.min(my, Math.max(-my, y))
    pan.classList.toggle('ease', smooth); pan.style.transform = `translate(${x}px, ${y}px) scale(${k})`
    view.classList.toggle('near', k > 1); out.textContent = `${Math.round(k * 100)}%`
    btn('out').disabled = k <= 1; btn('in').disabled = k >= MAX
  }
  /** Punctul de sub cursor sau dintre degete rămâne pe loc. */
  const zoom = (to: number, cx?: number, cy?: number, smooth = true) => {
    const r = view.getBoundingClientRect(), px = (cx ?? r.left + r.width / 2) - r.left - r.width / 2, py = (cy ?? r.top + r.height / 2) - r.top - r.height / 2
    const n = Math.min(MAX, Math.max(1, to)), f = n / k
    x = px - (px - x) * f; y = py - (py - y) * f; k = n; draw(smooth)
  }
  const reset = (smooth: boolean) => { k = 1; x = y = 0; draw(smooth) }
  const show = (n: number, d = 0) => {
    at = (n + shots.length) % shots.length
    const s = shots[at], from = s instanceof HTMLImageElement ? s : s.querySelector('img')!
    img.src = from.currentSrc || from.src; img.alt = from.alt; img.width = from.naturalWidth || +from.getAttribute('width')!; img.height = from.naturalHeight || +from.getAttribute('height')!
    reset(false)
    if (d) play(m => m.turn(img, d))
  }
  const go = (d: number) => { if (shots.length > 1) show(at + d, d) }
  const acts: Record<string, () => void> = { close: () => box.close(), prev: () => go(-1), next: () => go(1), in: () => zoom(k * 1.5), out: () => zoom(k / 1.5), fit: () => reset(true) }
  box.addEventListener('click', e => { const b = (e.target as Element).closest<HTMLElement>('[data-do]'); if (b) acts[b.dataset.do!]() })
  box.addEventListener('keydown', e => {
    const a = { ArrowLeft: 'prev', ArrowRight: 'next', '+': 'in', '=': 'in', '-': 'out', '0': 'fit' }[e.key]
    if (a && !e.ctrlKey && !e.metaKey) { e.preventDefault(); acts[a]() }
  })
  view.addEventListener('wheel', e => { e.preventDefault(); zoom(k * Math.exp(-e.deltaY * (e.deltaMode ? 30 : 1) * (e.ctrlKey ? .01 : .0022)), e.clientX, e.clientY, false) }, { passive: false })
  // Un deget sau mouse: mută poza, iar la mărimea inițială trece la următoarea. Două degete: apropie.
  const on = new Map<number, { x: number; y: number }>()
  let moved = 0, sx = 0, multi = false, last = 0, lx = 0, ly = 0
  view.addEventListener('pointerdown', e => {
    if (e.button) return
    view.setPointerCapture(e.pointerId)
    if (!on.size) { moved = 0; sx = e.clientX; multi = false } else multi = true
    on.set(e.pointerId, { x: e.clientX, y: e.clientY })
  })
  view.addEventListener('pointermove', e => {
    const p = on.get(e.pointerId)
    if (!p) return
    const o = [...on].find(([id]) => id !== e.pointerId)?.[1], dx = e.clientX - p.x, dy = e.clientY - p.y
    moved += Math.hypot(dx, dy)
    if (o) {
      const f = Math.hypot(e.clientX - o.x, e.clientY - o.y) / (Math.hypot(p.x - o.x, p.y - o.y) || 1)
      x += dx / 2; y += dy / 2
      zoom(k * f, (e.clientX + o.x) / 2, (e.clientY + o.y) / 2, false)
    } else if (k > 1) { x += dx; y += dy; draw(false) }
    p.x = e.clientX; p.y = e.clientY
  })
  const up = (e: PointerEvent) => {
    if (!on.delete(e.pointerId) || on.size || multi || e.type === 'pointercancel') return
    const d = e.clientX - sx
    if (moved > 10) { if (k === 1 && Math.abs(d) > 50) go(d < 0 ? 1 : -1); return }
    if (e.timeStamp - last < 350 && Math.hypot(e.clientX - lx, e.clientY - ly) < 40) { last = 0; if (k > 1) reset(true); else zoom(2.5, e.clientX, e.clientY); return }
    const r = img.getBoundingClientRect()
    if (k === 1 && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) { box.close(); return }
    last = e.timeStamp; lx = e.clientX; ly = e.clientY
  }
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up)
  const refit = () => draw(false)
  box.addEventListener('close', () => { on.clear(); removeEventListener('resize', refit); document.documentElement.classList.remove('zooming'); shots[at].focus({ preventScroll: true }) })
  const start = (n: number) => { if (!box.isConnected) document.body.append(box); document.documentElement.classList.add('zooming'); box.showModal(); show(n); addEventListener('resize', refit); play(m => m.open(img, shots[n])) }
  shots.forEach((s, n) => {
    if (s instanceof HTMLImageElement) { s.tabIndex = 0; s.setAttribute('role', 'button'); s.classList.add('zoomable'); s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); start(n) } }) }
    s.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); start(n) })
  })
}

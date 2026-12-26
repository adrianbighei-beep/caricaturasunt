// Comportamente mici, fără React: meniu, galerie mărită, video la cerere, animația de început.
import { sky } from './sky'
import { gallery } from './zoom'
export function enhance(root: ParentNode) {
  root.querySelector('[data-cookie-settings]')?.addEventListener('click', () => window.dispatchEvent(new Event('cookie-settings')))
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) void import('./motion').then(m => m.animate(root))
  sky(root)
  document.querySelectorAll('dialog.zoom').forEach(d => d.remove())
  gallery([...root.querySelectorAll<HTMLElement>('[data-zoom], .props img, .specs > img, .duo img')])
}
export function closeMenus(e: Event) {
  document.querySelectorAll<HTMLDetailsElement>('header details[open]').forEach(d => { if (!d.contains(e.target as Node)) d.open = false })
}
export function videos(root: ParentNode) {
  root.querySelectorAll<HTMLAnchorElement>('[data-yt]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault()
    const f = document.createElement('iframe')
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(a.dataset.yt!)}?autoplay=1`
    f.title = 'Film YouTube'; f.allow = 'autoplay; encrypted-media; fullscreen'; a.replaceWith(f)
  }))
}
// Butoanele „Alege pachetul” completează mesajul din formular, fără să șteargă ce a scris vizitatorul.
let filled = ''
export function fill(e: Event) {
  const text = (e.target as Element).closest<HTMLElement>('[data-fill]')?.dataset.fill, box = document.getElementById('f-message') as HTMLTextAreaElement | null
  if (!text || !box) return
  const own = box.value.startsWith(filled) ? box.value.slice(filled.length) : '\n\n' + box.value
  box.value = text + (own.trim() ? own : ''); filled = text
}

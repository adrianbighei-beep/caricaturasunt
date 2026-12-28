// Poza apăsată zboară în centru, devine schiță, se întinde ca o caricatură și primește ramă desenată. Pagina se deschide la final.
import { gsap } from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
gsap.registerPlugin(DrawSVGPlugin)
const SKETCH = 'grayscale(1) contrast(1.35) brightness(1.5)', COLOR = 'grayscale(0) contrast(1) brightness(1)'
const RAMA = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-3 1Q40 -4 103 -1Q100 50 102 102Q50 99 -2 103Q0 50 -3 1"/><path d="M-1 -4Q3 60 -4 101Q60 105 104 100Q105 40 100 -4Q50 1 -5 -2"/></svg>'
let busy = false, n = Math.floor(Math.random() * 28)
addEventListener('pageshow', e => { if (e.persisted) { document.querySelectorAll('.lift').forEach(x => x.remove()); document.querySelectorAll('.lifted').forEach(x => x.classList.remove('lifted')); busy = false } })
function stage(a: HTMLAnchorElement, title: string, inner: string) {
  const box = document.createElement('div'); box.className = 'lift'; box.setAttribute('aria-hidden', 'true')
  box.innerHTML = `<div class="shade"></div><figure>${inner}</figure><p></p>`
  box.querySelector('p')!.textContent = title
  document.body.append(box)
  const spa = 'spa' in document.documentElement.dataset, here = new URL(a.href).pathname === location.pathname
  if (!spa && !here) { const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l) }
  const tl = gsap.timeline({ onComplete() {
    a.removeAttribute('target'); a.click()
    // Pe site rămâne pe ecran până se încarcă pagina nouă; în aceeași pagină se retrage.
    gsap.to(box, { opacity: 0, duration: .35, delay: spa || here ? .05 : 4, onComplete: () => { box.remove(); document.querySelectorAll('.lifted').forEach(x => x.classList.remove('lifted')); busy = false } })
  } })
  box.addEventListener('click', () => tl.progress(1), { once: true })
  tl.from('.lift .shade', { opacity: 0, duration: .3 }, 0)
  return { box, tl, fig: box.querySelector('figure')! }
}
function photo(a: HTMLAnchorElement, img: HTMLImageElement, title: string) {
  const r = img.getBoundingClientRect(), ratio = (img.naturalWidth || r.width) / (img.naturalHeight || r.height)
  const h = Math.min(innerHeight * .58, innerWidth * .74 / ratio, 520), w = h * ratio
  const { tl, fig } = stage(a, title, '<img alt="">' + RAMA), pic = fig.querySelector('img')!
  pic.src = img.currentSrc || img.src
  gsap.set(fig, { width: w, height: h, left: (innerWidth - w) / 2, top: innerHeight * .45 - h / 2 })
  img.classList.add('lifted')
  tl.from(fig, { x: r.left + r.width / 2 - innerWidth / 2, y: r.top + r.height / 2 - innerHeight * .45, scale: Math.max(r.width / w, .1), rotation: 0, duration: .5, ease: 'back.out(1.3)' }, 0)
    .to(fig, { rotation: -3, duration: .4 }, .1)
    .fromTo(pic, { filter: COLOR }, { filter: SKETCH, duration: .25 }, .1)
    .from(fig.querySelectorAll('path'), { drawSVG: 0, duration: .5, stagger: .12, ease: 'power1.inOut' }, .35)
    .to(pic, { scaleX: .84, scaleY: 1.2, duration: .16, ease: 'power2.out' }, .62)
    .to(pic, { filter: COLOR, duration: .35 }, .7)
    .to(pic, { scaleX: 1.14, scaleY: .9, duration: .13 }, .78)
    .to(pic, { scaleX: 1, scaleY: 1, duration: .5, ease: 'elastic.out(1.1, .4)' }, .91)
    .from('.lift p', { y: 40, scale: .6, opacity: 0, duration: .4, ease: 'back.out(2)' }, .7)
}
// La alegerea din meniu apare autoportretul lui Adrian: o dată color, o dată în tuș.
const SELF = ['/stele/adrian-color.webp', '/stele/adrian-tus.svg']
function person(a: HTMLAnchorElement, title: string) {
  const r = a.getBoundingClientRect(), k = n++ % 2, s = Math.min(400, innerWidth * .78, innerHeight * .54)
  const { tl, fig } = stage(a, title, `<div class="round${k ? ' ink' : ''}"><img class="self" src="${SELF[k]}" alt=""></div>`), pic = fig.querySelector('img')!
  gsap.set(fig, { width: s, height: s, left: (innerWidth - s) / 2, top: innerHeight * .43 - s / 2 })
  tl.from(fig, { x: r.left + r.width / 2 - innerWidth / 2, y: r.top + r.height / 2 - innerHeight * .43, scale: .1, rotation: -200, duration: .5, ease: 'back.out(1.6)' }, 0)
    .to(pic, { scaleY: .78, scaleX: 1.18, transformOrigin: '50% 100%', duration: .12 }, .5)
    .to(pic, { scaleY: 1.12, scaleX: .92, duration: .14 }, .62)
    .to(pic, { scaleY: 1, scaleX: 1, duration: .45, ease: 'elastic.out(1.2, .4)' }, .76)
    .to(pic, { rotation: 7, duration: .11, yoyo: true, repeat: 3, ease: 'sine.inOut' }, .8)
    .from('.lift p', { y: 40, scale: .6, opacity: 0, duration: .35, ease: 'back.out(2)' }, .4)
}
addEventListener('click', e => {
  const t = e.target as Element, a = t.closest<HTMLAnchorElement>('a[href]')
  if (!a || !e.isTrusted || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.matches('[data-zoom], [data-stars], [data-send], [download], .cta') || !/^[/#]/.test(a.getAttribute('href')!)) return
  const img = t.closest('img') ?? (a.closest('.boo') ? a.querySelectorAll('img')[1] : a.querySelector('img')), chip = a.closest('.chips, header nav')
  if (a.matches('.brand') || !(img || chip)) return
  e.preventDefault(); e.stopPropagation()
  if (busy) return
  busy = true
  const title = (a.querySelector('h2, h3, span')?.textContent || img?.alt || a.textContent || '').trim()
  if (img && !chip) photo(a, img as HTMLImageElement, title); else person(a, title)
}, true)
// Autoportretele se încarcă din timp, când mouse-ul sau degetul ajunge la meniu.
addEventListener('pointerover', function early(e) { if (!(e.target as Element).closest?.('header, .chips')) return; removeEventListener('pointerover', early); SELF.forEach(u => { new Image().src = 'spa' in document.documentElement.dataset ? '.' + u : u }) })
/** Galeria mărită: poza iese din locul ei; la „Înainte” și „Înapoi” se schimbă ca o filă de bloc de desen. */
export function open(img: HTMLElement, from: Element) {
  const r = from.getBoundingClientRect(), q = img.getBoundingClientRect()
  gsap.killTweensOf(img)
  gsap.fromTo(img, { x: r.left + r.width / 2 - q.left - q.width / 2, y: r.top + r.height / 2 - q.top - q.height / 2, scale: r.width / (q.width || r.width), rotation: -7 }, { x: 0, y: 0, scale: 1, rotation: 0, duration: .75, ease: 'back.out(1.35)', clearProps: 'transform' })
  gsap.fromTo(img, { filter: SKETCH }, { filter: COLOR, duration: .8, delay: .25, clearProps: 'filter' })
}
export function turn(img: HTMLElement, d: number) {
  gsap.killTweensOf(img)
  gsap.fromTo(img, { x: d * innerWidth * .4, rotation: d * 16, scale: .8, filter: SKETCH }, { x: 0, rotation: 0, scale: 1, filter: COLOR, duration: .6, ease: 'back.out(1.4)', clearProps: 'transform,filter' })
}

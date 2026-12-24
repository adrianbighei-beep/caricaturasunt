// Mișcare cu GSAP. Doar transformări: tot conținutul rămâne vizibil și fără animație.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import Lenis from 'lenis'
import './lift'
export { open, turn } from './lift'
gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin)
// Derulare lină la rotiță și touchpad; pe ecrane tactile rămâne derularea naturală a telefonului.
let lenis: Lenis | undefined
function smooth() {
  if (lenis) { lenis.stop(); lenis.start(); lenis.resize(); return }
  const l = lenis = new Lenis({ lerp: .1, wheelMultiplier: .95 })
  document.documentElement.classList.add('smooth')
  l.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => l.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
  document.addEventListener('click', e => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]:not(.skip)'), to = a?.getAttribute('href')?.split('#')
    if (!a || !to || e.ctrlKey || e.metaKey || e.shiftKey || a.target || (to[0] && to[0] !== location.pathname)) return
    const el = document.getElementById(to[1])
    if (!el) return
    e.preventDefault()
    try { history.pushState(null, '', '#' + to[1]) } catch { /* previzualizarea nu permite */ }
    l.scrollTo(el.getBoundingClientRect().top + scrollY - 76, { duration: 1.1 })
  }, true)
}
// Steluțe aurii la apăsarea recenziilor; linkul pornește după ce au țâșnit.
function burst(x: number, y: number) {
  const box = document.createElement('div'); box.className = 'burst'; box.setAttribute('aria-hidden', 'true')
  box.innerHTML = '<i>★</i>'.repeat(18); document.body.append(box)
  gsap.set(box, { x, y })
  gsap.timeline({ onComplete: () => box.remove() })
    .fromTo(box.children, { scale: 0, xPercent: -50, yPercent: -50 }, { x: i => Math.cos(i * .35 * Math.PI) * gsap.utils.random(50, 150), y: i => Math.sin(i * .35 * Math.PI) * gsap.utils.random(50, 130), scale: () => gsap.utils.random(.6, 1.7), rotation: () => gsap.utils.random(-220, 220), duration: .55, ease: 'power3.out' })
    .to(box.children, { y: '+=90', opacity: 0, scale: .2, duration: .5, ease: 'power2.in' }, .4)
}
addEventListener('click', e => {
  const t = e.target as Element, a = t.closest<HTMLAnchorElement>('[data-stars]'), card = t.closest('.reviews li, .rating')
  if (!e.isTrusted || e.ctrlKey || e.metaKey || !(a || card)) return
  const r = (a ?? t).getBoundingClientRect()
  burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2)
  if (a) { e.preventDefault(); e.stopPropagation(); setTimeout(() => a.click(), 520) }
}, true)
export function animate(root: ParentNode) {
  smooth()
  ScrollTrigger.getAll().forEach(t => t.kill())
  const all = (s: string) => [...root.querySelectorAll<HTMLElement>(s)]
  all('[data-hero]').forEach(h => gsap.from(h.children, { x: 90, y: 40, rotation: 14, duration: 1, stagger: .12, ease: 'back.out(1.5)' }))
  all('.scribble [data-draw]').forEach(p => gsap.from(p, { drawSVG: 0, duration: .9, delay: .35, ease: 'power2.inOut' }))
  all('.tally').forEach(t => gsap.from(t.querySelectorAll('[data-draw]'), { drawSVG: 0, duration: .22, stagger: .13, delay: .3, ease: 'none', scrollTrigger: { trigger: t, start: 'top 90%' } }))
  all('[data-rise]').forEach(r => gsap.from(r.children, { y: 70, rotation: i => i % 2 ? 2.5 : -2.5, duration: .8, stagger: .08, ease: 'back.out(1.4)', clearProps: 'transform', scrollTrigger: { trigger: r, start: 'top 92%' } }))
  all('[data-drift]').forEach(f => gsap.fromTo(f.children, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } }))
  // Evantaiul cu desene se deschide pe măsură ce derulezi.
  all('[data-fan]').forEach(f => { const k = [...f.children] as HTMLElement[], mid = (k.length - 1) / 2
    gsap.from(k, { xPercent: i => (mid - i) * 42, yPercent: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 35%', scrub: .6 } }) })
  all('.socials li').forEach((el, i) => gsap.from(el, { scale: .6, rotation: i % 2 ? 8 : -8, duration: .7, delay: i * .07, ease: 'back.out(2.2)', scrollTrigger: { trigger: el, start: 'top 96%', once: true } }))
  // Ce e sub primul ecran apare lin, o singură dată.
  all('main h2, main h2 + p, .row, .grid > li, .slider, .wall, .quotes, .text, .letter > *, .specs > *, .contact > *, .order .panel').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight || el.closest('.showcase, [data-rise]') || el.parentElement!.closest('.row, .letter, .contact')?.matches('.row')) return
    if (el.parentElement!.closest('.contact, .letter') && !el.parentElement!.matches('.contact, .letter')) return
    gsap.from(el, { opacity: 0, y: 34, duration: .9, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: el, start: 'top 94%', once: true } })
  })
}

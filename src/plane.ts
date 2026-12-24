// Scrisoarea se pliază în avion de hârtie, zboară la WhatsApp, apoi se deschide conversația.
import { gsap } from 'gsap'
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ICONS } from './icons'
gsap.registerPlugin(MorphSVGPlugin, MotionPathPlugin)
// Aceleași trei bucăți de hârtie, ca plic și ca avion.
const PLIC = ['M20 50L180 50L180 150L20 150Z', 'M20 150L100 92L180 150Z', 'M20 50L100 112L180 50Z']
const AVION = ['M190 18L14 92L72 118Z', 'M190 18L96 130L148 172Z', 'M190 18L72 118L84 172L96 130Z']
let busy = false
export function fly(from: Element): Promise<void> {
  if (busy) return Promise.reject(new Error('zboară deja'))
  busy = true
  const box = document.createElement('div'); box.className = 'flight'; box.setAttribute('aria-hidden', 'true')
  box.innerHTML = `<svg class="trail"><path/></svg><span class="target"><svg viewBox="0 0 24 24"><path d="${ICONS.whatsapp}"/></svg></span>
    <svg class="paper" viewBox="0 0 200 200"><path d="${PLIC[0]}" fill="#fff"/><g class="page"><path d="M36 14H164V130H36Z" fill="#fff"/><path d="M52 34H148M52 50H148M52 66H118" fill="none"/></g><path d="${PLIC[1]}" fill="#eee"/><path d="${PLIC[2]}" fill="#ddd"/><circle cx="100" cy="106" r="13" fill="#8ccc14"/></svg>`
  document.body.append(box)
  const $ = (s: string) => box.querySelector<SVGElement & HTMLElement>(s)!, r = from.getBoundingClientRect(), W = innerWidth, H = innerHeight
  const dock = document.querySelector('.dock .whatsapp')?.getBoundingClientRect(), big = Math.min(230, W * .5)
  const sx = r.left + r.width / 2, sy = Math.min(Math.max(r.top, 80), H - 80), cx = W / 2, cy = H * .46
  const tx = dock?.width ? dock.left + dock.width / 2 : W - 52, ty = dock?.width ? dock.top + dock.height / 2 : 130
  const paper = $('.paper'), [a, b, c] = [...paper.querySelectorAll<SVGPathElement>(':scope > path')], trail = $('.trail path')
  gsap.set(paper, { width: big, height: big, xPercent: -50, yPercent: -50, x: sx, y: sy, scale: .2 })
  gsap.set($('.target'), { x: tx, y: ty, xPercent: -50, yPercent: -50, scale: 0 })
  gsap.set(c, { transformOrigin: '50% 0%', scaleY: -1 })
  const route = [{ x: cx, y: cy }, { x: cx - W * .2, y: cy + H * .16 }, { x: cx + W * .06, y: cy + H * .26 }, { x: tx, y: ty }]
  const line = MotionPathPlugin.arrayToRawPath(route, { curviness: 1.3 })
  trail.setAttribute('d', MotionPathPlugin.rawPathToString(line))
  const len = (trail as unknown as SVGPathElement).getTotalLength()
  return new Promise(done => {
    gsap.timeline({ onComplete: () => { gsap.to(box, { opacity: 0, duration: .3, onComplete: () => { box.remove(); busy = false } }); done() } })
      .to(paper, { x: cx, y: cy, scale: 1, rotation: -4, duration: .4, ease: 'back.out(1.5)' })
      .from('.flight .page', { y: -70, duration: .35, ease: 'power2.out' }, .1)
      .to('.flight .page', { y: 40, scaleY: .7, transformOrigin: '50% 100%', duration: .25, ease: 'power2.in' }, .5)
      .to(c, { scaleY: 1, duration: .22, ease: 'power2.out' }, .72)
      .from('.flight circle', { scale: 0, transformOrigin: '50% 50%', duration: .2, ease: 'back.out(3)' }, .9)
      .set('.flight .page', { display: 'none' }, .95)
      .to('.flight circle', { scale: 0, transformOrigin: '50% 50%', duration: .12 }, 1.15)
      .to(a, { morphSVG: AVION[0], duration: .4, ease: 'power2.inOut' }, 1.17)
      .to(b, { morphSVG: AVION[1], duration: .4, ease: 'power2.inOut' }, 1.17)
      .to(c, { morphSVG: AVION[2], duration: .4, ease: 'power2.inOut' }, 1.17)
      .to(paper, { rotation: 0, duration: .4 }, 1.17)
      .to($('.target'), { scale: 1, duration: .35, ease: 'back.out(2)' }, 1.3)
      .to(paper, { motionPath: { path: route, curviness: 1.3, autoRotate: 32 }, duration: 1, ease: 'power1.in' }, 1.6)
      .to(paper, { scale: .16, duration: 1, ease: 'power2.in' }, 1.6)
      .fromTo(trail, { strokeDasharray: `0 ${len}` }, { strokeDasharray: `${len} 0`, duration: 1, ease: 'power1.in' }, 1.6)
      .set(paper, { opacity: 0 })
      .to($('.target'), { scale: 1.5, duration: .13, yoyo: true, repeat: 1 })
  })
}

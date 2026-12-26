// Cerul din spatele textului: desene întregi din rubrica „Vedete” care vin din depărtare, ca stelele.
const FACES = ['v04', 'v05', 'v06', 'v09', 'v10', 'v12', 'v17', 'v19', 'v20', 'v21', 'v22', 'v23', 'v25', 'v29', 'v30', 'v31', 'v32', 'v59', 'v65', 'v66', 'v73']
type Star = { img?: HTMLImageElement; a: number; r: number; z: number; v: number; spin: number; tilt: number }
export function sky(root: ParentNode) {
  const box = root.querySelector<HTMLElement>('.sky'), cv = box?.querySelector('canvas'), g = cv?.getContext('2d'), stop = box?.querySelector('button')
  if (!box || !cv || !g || !stop) return
  const base = 'spa' in document.documentElement.dataset ? './stele/' : '/stele/'
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, rnd = (a: number, b: number) => a + Math.random() * (b - a)
  let W = 0, H = 0, on = !calm, seen = true, raf = 0, last = 0, mx = 0, my = 0, px = 0, py = 0
  const pics: HTMLImageElement[] = [], queue: HTMLImageElement[] = []
  // Fiecare caricatură apare pe rând, ca să nu se repete aceeași față alăturat.
  const next = () => { if (!queue.length) queue.push(...[...pics].sort(() => Math.random() - .5)); return queue.shift() }
  const small = innerWidth < 820, count = small ? 8 : 14, X = small ? .5 : .4, Y = small ? .34 : .5
  let turn = Math.random() * 6
  const born = (s: Star, z: number) => { turn += 2.4; s.a = turn + rnd(-.3, .3); s.r = rnd(.5, 1); s.z = z; s.v = rnd(.05, .065); s.spin = rnd(-.12, .12); s.tilt = rnd(-.25, .25); if (s.img || pics.length) s.img = next(); return s }
  const dots = Array.from({ length: small ? 60 : 130 }, () => ({ a: rnd(0, 6.283), r: rnd(.1, 1), z: Math.random(), v: rnd(.05, .12), c: Math.random() < .2 ? '#ffc52e' : Math.random() < .2 ? '#8ccc14' : '#fff' }))
  const faces: Star[] = []
  // z merge de la 0 (departe) la 1 (lângă privitor).
  const place = (a: number, r: number, z: number) => { const f = z ** 1.5 * 1.1 + .1, k = 1 + z; return [W * X + Math.cos(a) * r * W * .85 * f - px * k, H * Y + Math.sin(a) * r * H * 1.05 * f - py * k] }
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2), r = box.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); paint(0) }
  function paint(dt: number) {
    g!.clearRect(0, 0, W, H)
    px += (mx - px) * Math.min(1, dt * 3); py += (my - py) * Math.min(1, dt * 3)
    for (const s of dots) {
      s.z += s.v * dt; if (s.z > 1) { s.z = 0; s.a = rnd(0, 6.283) }
      const [x, y] = place(s.a, s.r, s.z)
      g!.globalAlpha = Math.min(1, s.z * 3) * (.55 + .45 * Math.sin(s.z * 60 + s.a * 9)); g!.fillStyle = s.c
      g!.beginPath(); g!.arc(x, y, .5 + s.z * 1.9, 0, 6.283); g!.fill()
    }
    const big = small ? 165 : Math.min(300, W * .2)
    for (const s of faces.sort((a, b) => a.z - b.z)) {
      s.z += s.v * dt; s.tilt += s.spin * dt
      if (s.z > 1) born(s, 0)
      if (!s.img) continue
      const [x, y] = place(s.a, s.r, s.z), h = big * (.2 + s.z * .85), k = h / Math.max(s.img.naturalWidth, s.img.naturalHeight)
      // În dreptul textului desenele sunt mai stinse, ca scrisul să se citească.
      const dim = small ? (y > H * .62 ? 1 : .65) : Math.min(1, Math.max(.5, .5 + (x / W - .5) * 5))
      g!.globalAlpha = Math.min(1, s.z * 5, (1 - s.z) * 7) * dim
      g!.save(); g!.translate(x, y); g!.rotate(s.tilt); g!.beginPath(); g!.roundRect(-s.img.naturalWidth * k / 2, -s.img.naturalHeight * k / 2, s.img.naturalWidth * k, s.img.naturalHeight * k, h * .05); g!.clip(); g!.drawImage(s.img, -s.img.naturalWidth * k / 2, -s.img.naturalHeight * k / 2, s.img.naturalWidth * k, s.img.naturalHeight * k); g!.restore()
    }
    g!.globalAlpha = 1
  }
  const loop = (t: number) => {
    raf = 0
    if (!cv.isConnected) { off.disconnect(); size.disconnect(); return }
    if (!on || !seen || document.hidden) return
    paint(Math.min(.05, (t - last) / 1000)); last = t; raf = requestAnimationFrame(loop)
  }
  const go = () => { if (!raf && on && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop) } }
  const say = () => { stop.textContent = on ? 'Oprește mișcarea' : 'Pornește mișcarea' }
  stop.hidden = false; say()
  stop.addEventListener('click', () => { on = !on; say(); go() })
  const off = new IntersectionObserver(e => { seen = e[0].isIntersecting; go() }), size = new ResizeObserver(fit)
  off.observe(box); size.observe(box); document.addEventListener('visibilitychange', go)
  if (!small) box.parentElement!.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); mx = ((e.clientX - r.left) / W - .5) * 34; my = ((e.clientY - r.top) / H - .5) * 24 })
  // Desenele se încarcă după restul paginii.
  const load = () => {
    const names = [...FACES].sort(() => Math.random() - .5).slice(0, small ? 11 : FACES.length)
    void Promise.all(names.map(n => { const i = new Image(); i.src = `${base}${n}.webp`; return i.decode().then(() => { pics.push(i) }, () => {}) })).then(() => {
      if (!pics.length || !cv.isConnected) return
      for (let i = 0; i < count; i++) faces.push(born({ a: 0, r: 0, z: 0, v: 0, spin: 0, tilt: 0 }, i / count))
      paint(0); go()
    })
  }
  if (document.readyState === 'complete') load(); else addEventListener('load', load, { once: true })
  go()
}

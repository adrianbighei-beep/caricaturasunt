import type { ReactNode } from 'react'
import { SITE } from './config'
import type { Cat, Data, Img, Review, Work } from './types'
import ContactForm from './islands/ContactForm'
import { Dock, Social } from './social'
import CookieBanner from './islands/CookieBanner'
import Strip from './islands/Strip'
import { BoothPage, CustomTop, Packs, Showcase, WeddingTop } from './offer-parts'
import { BOOTH, CUSTOM, WEDDING } from './offers'
import { Privacy, Terms } from './legal'

export type Page = { path: string; title: string; desc: string; body: ReactNode; image?: string; noindex?: boolean }
const PER = 48
const catUrl = (c: string) => `/portfolio_category/${c}/`
const workUrl = (w: Work) => `/portfolio/${w.slug}/`
export const large = (i: Img) => `/img/${i.p}.webp`
export const small = (i: Img) => `/img/${i.p}-s.webp`

const Island = ({ name, props = {}, children }: { name: string; props?: object; children: ReactNode }) =>
  <div data-island={name} data-props={JSON.stringify(props)}>{children}</div>

const OFFERS = ['caricaturi-comanda', 'caricaturi-nunti', 'caricatura-botez', 'caricaturi-evenimente', 'targuri-expozitii', 'team-building', 'petreceri-copii', 'invitatii-nunta-botez', 'training-caricaturi']
const FOLIO = ['caricaturi-vedete', 'caricaturi-politice', 'caricatura-sportivi', 'caricatura-artisti', 'caricaturi-romania', 'caricaturi-strainatate', 'petreceri-corporate', 'grafica']

function Links({ d, slugs, pics }: { d: Data; slugs: string[]; pics?: boolean }) {
  return <>{slugs.map(s => d.cats.find(c => c.slug === s)).filter(c => !!c).map(c => { const i = pics && d.works.find(w => w.slug === c.works[0])?.images[0]; return <li key={c.slug}><a href={catUrl(c.slug)}>{i && <img src={small(i)} alt="" width="52" height="52" loading="lazy" />}<span>{c.name}</span></a></li> })}</>
}
function Shell({ d, children }: { d: Data; children: ReactNode }) {
  const nav = <>
    <details className="serv"><summary>Servicii</summary><ul><Links d={d} slugs={OFFERS} pics /></ul></details>
    <details className="pret"><summary>Prețuri</summary><ul><li><a href={`${WEDDING}#pachete`}>Nunți și botezuri, de la 590 €</a></li><li><a href={`${CUSTOM}#modele`}>După fotografie, de la 35 €</a></li><li><a href={`${BOOTH.url}#ore`}>Cabina foto, {BOOTH.rate} € pe oră</a></li></ul></details>
    <details><summary>Portofoliu</summary><ul><li><a href="/portfolio/">Toate lucrările</a></li><Links d={d} slugs={FOLIO} /></ul></details>
    <a href="/cabina-foto/">Cabina foto</a><a href={catUrl('video')}>Video</a><a href="/recenzii/" className="gold" data-stars><span aria-hidden="true">★</span>Recenzii</a><a href="/despre-mine/">Despre</a><a href="/contact/" className="ink">Contact</a>
  </>
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header>
        <a className="brand" href="/" aria-label="caricaturasunt.eu, pagina principală"><img src="/logo.webp" alt="" width="52" height="52" /><span>caricatura<b>sunt</b>.eu</span></a>
        <nav className="wide" aria-label="Principal">{nav}</nav>
        <details className="menu"><summary>Meniu</summary><nav aria-label="Meniu mobil">{nav}</nav></details>
      </header>
      <main id="continut">{children}</main>
      <Social />
      <footer>
        <div><p className="brand"><span>caricatura<b>sunt</b>.eu</span></p><p>© 2026 {SITE.artist}</p></div>
        <address>{SITE.phones.map(([t, n]) => <a key={n} href={`tel:${n}`}>{t}</a>)}<a href={`mailto:${SITE.email}`}>{SITE.email}</a></address>
        <nav aria-label="Informații legale"><a href="/politica-de-confidentialitate/">Confidențialitate</a><a href="/termeni-si-conditii/">Termeni și condiții</a><button type="button" data-cookie-settings>Setări cookie-uri</button></nav>
      </footer>
      <Dock />
      <Island name="cookies"><CookieBanner /></Island>
    </>
  )
}

const Grid = ({ works, eager = 0 }: { works: Work[]; eager?: number }) => (
  <ul className="grid">{works.map((w, i) => w.images[0] && (
    <li key={w.slug}><a href={workUrl(w)}>
      <img src={small(w.images[0])} alt={w.images[0].alt.trim().toLowerCase() === w.title.trim().toLowerCase() ? '' : w.images[0].alt} width={w.images[0].w} height={w.images[0].h} loading={i < eager ? 'eager' : 'lazy'} decoding="async" />
      <span>{w.title}</span></a></li>
  ))}</ul>
)
const date = (t: number) => new Intl.DateTimeFormat('ro-RO', { month: 'long', year: 'numeric', timeZone: 'Europe/Bucharest' }).format(new Date(t * 1000))
const ReviewCard = ({ r }: { r: Review }) => (
  <li><p className="stars" role="img" aria-label={`${r.stars} din 5 stele`}>{'★'.repeat(r.stars)}<i>{'★'.repeat(5 - r.stars)}</i></p>
    {r.text.split('\n').filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}<footer><b>{r.name}</b> {date(r.time)}</footer></li>
)
const Rating = () => <p className="rating"><b>{SITE.rating}</b><span className="stars" aria-hidden="true">★★★★★</span><a href={SITE.googleReviews}>{SITE.reviewCount} recenzii Google</a></p>
const Pager = ({ base, page, pages }: { base: string; page: number; pages: number }) => pages < 2 ? null : (
  <nav className="pager" aria-label="Pagini">{Array.from({ length: pages }, (_, i) => i + 1).map(n =>
    <a key={n} href={n === 1 ? base : `${base}page/${n}/`} aria-current={n === page ? 'page' : undefined}>{n}</a>)}</nav>
)
const Ask = ({ title = 'Cere o ofertă' }: { title?: string }) => (
  <section id="contact" className="contact">
    <div><h2>{title}</h2>
      <p>Pentru un eveniment, scrie data, orașul și numărul de invitați. Pentru evenimentele corporate și private, prețul se face pentru fiecare în parte. Pentru o caricatură la comandă, spune pentru cine este și până când o vrei.</p>
      <ul className="direct">
                {SITE.phones.map(([t, n]) => <li key={n}><a href={`tel:${n}`}>{t}</a></li>)}
        <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
      </ul></div>
    <Island name="form"><ContactForm /></Island>
  </section>
)
const Head = ({ title, children }: { title: string; children?: ReactNode }) => <section className="head"><h1>{title}</h1>{children}</section>

// Vedetele din panoul negru: [fișier, lucrarea, numele, unde a fost desenată, descrierea pozei].
const VIPS = [
  ['delia', 'caricatura-delia', 'Delia', 'Serenity Resort, Codlea, 2023', 'Delia și Adrian Bighei, cu caricatura ei color înrămată'],
  ['brenciu', 'caricatura-horia-brenciu', 'Horia Brenciu', 'Serenity Resort, Codlea, 2023', 'Horia Brenciu și Adrian Bighei, cu caricatura color înrămată'],
  ['moisescu', 'caricatura-andi-moisescu', 'Andi Moisescu', 'Skiathos, Grecia, 2026', 'Andi Moisescu râde lângă un prieten, cu caricatura lor desenată live'],
  ['parazitii', 'caricatura-trupa-parazitii', 'Paraziții', 'Snow Fest, Les 2 Alpes, Franța, 2019', 'Adrian Bighei pe pârtie, cu un membru al trupei Paraziții și caricatura de grup'],
  ['micutzu', 'micutzu', 'Micutzu', 'Actor și comediant, 2026', 'Micutzu și Adrian Bighei, cu caricatura color înrămată'],
  ['andra', 'caricatura-andra', 'Andra', 'La un botez, iunie 2025', 'Andra zâmbește și ține caricatura ei desenată live'],
]
const STARS = ['2025/11/Bosquito', '2020/11/dragos-patraru', '2019/02/contras-ionutsite', '2019/02/fuego-si-hrusca', '2025/06/mircea-solcan', '2019/02/tandarica', '2026/03/ctp-popescu', '2025/11/Ada-Milea', '2021/01/busu-copy', '2025/01/valeriu-nicolae', '2019/02/pilot-100', '2020/11/alex-dima', '2014/12/4-', '2025/11/costel', '2018/12/dinica', '2021/03/Caricatura-Mistretul-Cronica-Carcotasilor', '2014/11/caricaturi_Daniel_Buzdugan_Mihai_Morar-1', '2024/03/vasilescu']
function Home({ d }: { d: Data }) {
  const cat = (s: string) => d.cats.find(c => c.slug === s)!
  const used = new Set<string>()
  const first = (c: Cat) => {
    for (const s of c.works) { const i = d.works.find(w => w.slug === s)?.images[0]; if (i && !used.has(i.p)) { used.add(i.p); return i } }
  }
  const strip = STARS.map(p => d.works.find(w => w.images[0]?.p === p)).filter(w => !!w) as Work[]
  return (
    <>
      <section className="hero">
        <div className="sky"><canvas aria-hidden="true" /><button type="button" hidden>Oprește mișcarea</button></div>
        <div>
          <h1>Caricaturi live la evenimente și la comandă, după fotografie</h1>
          <p>Mărturii originale la nunți și botezuri, zâmbete la evenimente corporate și petreceri de copii, cadouri desenate de mână de Adrian Bighei.</p>
          <a className="cta" href="#contact">Cere o ofertă</a>
          <Rating />
        </div>
        <ul className="vips" data-hero>{VIPS.map(([f, slug, name, where, alt], n) => { const w = d.works.find(w => w.slug === slug); return w && (
          <li key={f}><a href={workUrl(w)}><img src={`/stele/vip-${f}.webp`} alt={alt} width="500" height="600" fetchPriority={n < 3 ? 'high' : undefined} /><span>{name}</span> <small>{where}</small></a></li>) })}</ul>
      </section>
      <Showcase />
      <section className="strip"><div className="row"><h2>Vedete desenate</h2><a href={catUrl('caricaturi-vedete')}>Toate vedetele</a></div><Island name="strip" props={{ items: strip.map(w => ({ src: small(w.images[0]), alt: w.title, href: workUrl(w) })) }}><Strip items={strip.map(w => ({ src: small(w.images[0]), alt: w.title, href: workUrl(w) }))} /></Island></section>
      <section className="offers"><h2>Ce pot desena pentru tine</h2>
        <ul data-rise>{OFFERS.map(cat).map(c => { const i = first(c); return (
          <li key={c.slug}><a href={catUrl(c.slug)}>{i && <img src={small(i)} alt="" width={i.w} height={i.h} loading="lazy" />}<div><h3>{c.name}</h3><p>{c.lead}</p><b className="see">Vezi detalii</b></div></a></li>) })}</ul>
      </section>
      <section className="letter">
        <img src="/adrian-autoportret.webp" alt="Autoportret în stil caricatură al lui Adrian Bighei" width="271" height="373" loading="lazy" />
        <div><h2>Domnule vizitator (posibil client)</h2>
          <p>Fiecare experiență din viața mea m-a adus la desenul pe care îl ții acum în mână.</p>
          <p>Poate că pentru tine este doar o caricatură. Pentru mine este o mică parte din viața mea, care tocmai a devenit parte din a ta. În spatele câtorva linii de creion se ascund ani de întâmplări, oameni întâlniți, locuri văzute, greșeli, bucurii și povești.</p>
          <p><a href="/despre-mine/">Ce spun alții despre mine</a></p></div>
      </section>
      <section><div className="row"><h2>Lucrări recente</h2><a href="/portfolio/">Toate cele {d.works.length} de lucrări</a></div><Grid works={d.works.slice(0, 12)} /></section>
      <section className="reviews"><div className="row"><h2>Recenzii de la clienți</h2><Rating /></div>
        <ul className="slider" tabIndex={0} aria-label="Recenzii, derulează lateral">{d.reviews.filter(r => r.text.length > 60).slice(0, 14).map((r, i) => <ReviewCard key={i} r={r} />)}</ul>
        <p><a href="/recenzii/">Citește toate recenziile</a></p></section>
      <Ask />
    </>
  )
}
function WorkPage({ w, d }: { w: Work; d: Data }) {
  const c = d.cats.find(c => c.slug === w.cats[0]), pool = c ? c.works : d.works.map(x => x.slug), at = pool.indexOf(w.slug)
  const near = [1, 2, 3, 4].map(k => d.works.find(x => x.slug === pool[(at + k) % pool.length])).filter((x): x is Work => !!x && x.slug !== w.slug)
  return (
    <>
      <article className="work">
        <div className="info">{c && <p><a href={catUrl(c.slug)}>{c.name}</a></p>}<h1>{w.title}</h1>{w.paras.map((p, i) => <p key={i}>{p}</p>)}<a className="cta" href="/contact/">Cere o ofertă</a></div>
        <div className="shots">
          {w.video && <a className="video" data-yt={w.video} href={`https://www.youtube.com/watch?v=${w.video}`}>Vezi filmul pe YouTube</a>}
          {w.images.map((i, n) => <a key={n} href={large(i)} data-zoom><img src={large(i)} alt={i.alt} width={i.w} height={i.h} loading={n ? 'lazy' : 'eager'} decoding="async" /></a>)}
        </div>
      </article>
      {near.length > 0 && <section><h2>Lucrări asemănătoare</h2><Grid works={near} /></section>}
    </>
  )
}
const Quotes = ({ d }: { d: Data }) => <ul className="quotes">{d.quotes.map((q, i) => <li key={i}>{q.text.map((p, n) => <p key={n}>{p}</p>)}<footer><b>{q.by}</b></footer></li>)}</ul>

export function allPages(d: Data): Page[] {
  const by = new Map(d.works.map(w => [w.slug, w])), S = ' | Adrian Bighei', out: Page[] = []
  const add = (path: string, title: string, desc: string, body: ReactNode, o: Partial<Page> = {}) => out.push({ path, title, desc, body: <Shell d={d}>{body}</Shell>, ...o })
  const list = (base: string, title: string, desc: string, works: Work[], intro: ReactNode, h: string, top?: ReactNode) => {
    const pages = Math.max(1, Math.ceil(works.length / PER))
    for (let n = 1; n <= pages; n++) add(n === 1 ? base : `${base}page/${n}/`, n === 1 ? title + S : `${title}, pagina ${n}${S}`, n === 1 ? desc : `Pagina ${n} din ${pages}. ${desc}`.slice(0, 158),
      <>{n === 1 && top ? <>{top}<section className="head">{intro}</section></> : <Head title={n === 1 ? h : `${h}, pagina ${n}`}>{n === 1 && intro}</Head>}<section><Grid works={works.slice((n - 1) * PER, n * PER)} eager={4} /><Pager base={base} page={n} pages={pages} /></section>{n === 1 && <Ask />}</>, { image: works[0]?.images[0] && large(works[0].images[0]) })
  }
  add('/', 'Caricaturist Adrian Bighei: caricaturi live și la comandă', 'Caricaturi la evenimente corporate, nuntă, botez sau petreceri de copii. Mărturii originale, zâmbete și caricaturi portret la comandă. Cere o ofertă.', <Home d={d} />)
  list('/portfolio/', 'Portofoliu de caricaturi', `Peste ${Math.floor(d.works.length / 100) * 100} de lucrări: caricaturi la nunți, botezuri și evenimente, caricaturi la comandă după fotografie, vedete, politicieni și grafică.`, d.works,
    <ul className="chips"><Links d={d} slugs={[...OFFERS, ...FOLIO, 'video']} /></ul>, 'Portofoliu')
  const island = (name: string, c: ReactNode) => <Island name={name}>{c}</Island>
  const top: Record<string, (c: Cat) => ReactNode> = {
    'caricaturi-nunti': c => <WeddingTop h={c.name} island={island} />, 'caricaturi-comanda': c => <CustomTop h={c.name} island={island} />,
    'caricatura-botez': c => <><Head title={c.name}><p>{c.lead}</p></Head><Packs title="Pachete pentru botezuri și nunți" /></>,
  }
  for (const c of d.cats) list(catUrl(c.slug), c.name, c.lead.length > 100 ? c.lead : `${c.lead} Vezi lucrări de Adrian Bighei și cere o ofertă.`, c.works.map(s => by.get(s)).filter((w): w is Work => !!w),
    c.paras.join(' ').length > 60 ? <div className="text">{c.paras.map((p, i) => <p key={i}>{p}</p>)}</div> : <p>{c.lead}</p>, c.name, top[c.slug]?.(c))
  for (const w of d.works) add(workUrl(w), w.meta, w.desc, <WorkPage w={w} d={d} />, { image: w.images[0] && large(w.images[0]) })
  const texts = d.reviews.filter(r => r.text.trim())
  add('/recenzii/', `Recenzii${S}`, `Nota ${SITE.rating} din ${SITE.reviewCount} recenzii Google. Citește ce spun mirii, companiile și cei care au primit în dar o caricatură de Adrian Bighei.`,
    <><Head title="Recenzii"><Rating /></Head><section className="reviews"><ul className="wall">{texts.map((r, i) => <ReviewCard key={i} r={r} />)}</ul></section><Ask /></>)
  add('/despre-mine/', `Despre mine${S}`, 'Cine este caricaturistul Adrian Bighei, în cuvintele mirilor, ale organizatorilor, ale presei și ale oamenilor pe care i-a desenat.',
    <><section className="head me"><div><h1>Despre mine</h1><p>„Ce este un caricaturist?” „Un om care face portrete, dar pentru că nu știe să le facă prea bine, îi ies așa, haioase…”</p><p>Mai jos vorbesc alții: miri, organizatori, jurnaliști și prieteni pe care i-am desenat.</p></div><img src="/adrian-bighei.webp" alt="Adrian Bighei lângă un afiș cu autoportretul lui caricatură" width="316" height="280" /></section><section><Quotes d={d} /></section><Ask /></>)
  add('/contact/', `Contact${S}`, `Telefon și WhatsApp ${SITE.phones[0][0]}, telefon ${SITE.phones[1][0]}, email ${SITE.email}. Trimite un mesaj pentru o caricatură sau pentru evenimentul tău.`, <><Head title="Contact" /><Ask title="Scrie-mi sau sună-mă" /></>)
  add('/cabina-foto/', `Cabina foto la evenimente, ${BOOTH.rate} € pe oră${S}`, `Cabină foto pentru nunți, botezuri, petreceri și firme: ${BOOTH.rate} € pe oră, de la 3 la 6 ore. Recuzită haioasă și fotografii printate pe loc.`, <><BoothPage island={island} /><Ask title="Rezervă cabina foto" /></>, { image: '/oferte/foto-peruci.webp' })
  add('/politica-de-confidentialitate/', `Politica de confidențialitate${S}`, 'Ce date personale folosește caricaturasunt.eu, de ce, cât timp le păstrează, cine le primește și cum îți poți exercita drepturile GDPR.', <Privacy />)
  add('/termeni-si-conditii/', `Termeni și condiții${S}`, 'Condițiile pentru caricaturi la comandă și desen live la evenimente: ofertă, plată, livrare, anulare și drepturi de autor.', <Terms />)
  add('/404', `Pagina nu a fost găsită${S}`, 'Pagina căutată nu există sau a fost mutată. Întoarce-te la prima pagină, vezi portofoliul de caricaturi sau cere o ofertă.',
    <section className="head me"><div><h1>Pagina asta n-a fost desenată încă</h1><p>Adresa nu există sau pagina a fost mutată.</p><p><a className="cta" href="/">Prima pagină</a></p><p><a href="/portfolio/">Vezi portofoliul</a></p></div><img src="/logo-mare.webp" alt="Autoportret supărat al lui Adrian Bighei" width="512" height="512" /></section>, { noindex: true })
  return out
}

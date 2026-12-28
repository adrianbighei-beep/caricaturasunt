import type { ReactNode } from 'react'
import { BOOTH, CUSTOM, MODELS, PACKS, WEDDING } from './offers'
import { Bill } from './islands/Bill'
import Booth from './islands/Booth'
import Order from './islands/Order'
import PhotoStack from './islands/PhotoStack'

const Pic = ({ f, w, h, alt, eager }: { f: string; w: number; h: number; alt: string; eager?: boolean }) => <img src={`/oferte/${f}.webp`} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} />
// Orele, pe cadranul unui ceas: porțiunea verde arată cât durează desenul.
const Clock = ({ n }: { n: number }) => <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#fff" /><circle className="slice" cx="32" cy="32" r="12.5" pathLength="12" strokeDasharray={`${n} 12`} transform="rotate(-90 32 32)" />
  <circle cx="32" cy="32" r="29" /><path d="M32 6v4M58 32h-4M32 58v-4M6 32h4M32 32V13" /><g transform={`rotate(${n * 30} 32 32)`}><path className="hand" d="M32 32V18" /></g><circle cx="32" cy="32" r="3" fill="#101010" /></svg>

export function Packs({ title = 'Pachete pentru nunți și botezuri' }: { title?: string }) {
  return (
    <section id="pachete" className="packs">
      <h2>{title}</h2><p>Caricaturi desenate live, alb-negru, pe coli personalizate cu numele voastre, pe carton A3 de 300 g. Fiecare invitat pleacă acasă cu propriul portret.</p>
      <ul data-rise>{PACKS.map(p => <li key={p.name} className={p.best ? 'best' : undefined}>
        <h3>{p.name}{p.best && <small>Recomandat pentru nunți</small>}</h3>
        <p className="price"><Bill big v={p.price} /></p>
        <div className="clock">{p.clocks.map((n, i) => <Clock key={i} n={n} />)}<b>{p.time}</b></div>
        <ul>{p.points.map(t => <li key={t}>{t}</li>)}</ul><p className="fit">{p.fit}</p>
        <a className="cta" href="#contact" data-fill={`Mă interesează pachetul ${p.name} (${p.time}, ${p.price} €).\nData evenimentului: \nOrașul: \nNumărul de invitați: `}>Alege {p.name}</a>
      </li>)}</ul>
      <div className="extra"><p><b>Extra:</b> caricatura color a mirilor sau a bebelușului, pentru invitații sau decor, 180 €.</p><p>Transportul și cazarea artistului se calculează separat, în funcție de oraș.</p><p><a href="/oferte/oferta-nunti-2027.pdf" download>Descarcă oferta pentru nunți (PDF)</a></p></div>
    </section>
  )
}
export function WeddingTop({ h, island }: { h: string; island: (name: string, c: ReactNode) => ReactNode }) {
  return <>
    <section className="stage dark"><div><h1>{h}</h1><p>Un portret pentru fiecare invitat, desenat live, pe loc. Nunți în toată țara și în străinătate, după 20 de ani de evenimente.</p>
      <a className="cta" href="#contact" data-fill={'Vreau să rezerv data pentru nuntă.\nData: \nOrașul: \nNumărul de invitați: '}>Rezervă data pentru 2027</a><p><a href="#pachete">Vezi pachetele, de la 590 €</a></p></div>
      {island('photos', <PhotoStack />)}</section>
    <Packs />
    <div className="duo"><figure data-drift><Pic f="invitati" w={1000} h={668} alt="Trei invitați la petrecere, fiecare cu caricatura lui înrămată" /></figure><figure data-drift><Pic f="petrecere" w={1000} h={642} alt="Trei invitate își acoperă fețele cu propriile caricaturi" /></figure></div>
  </>
}
const STEPS = [
  ['Alegeți modelul', 'Una dintre cele șase variante, alb-negru sau color.'],
  ['Trimiteți o fotografie', 'O singură poză clară, din față, reprezentativă și, dacă se poate, zâmbitoare. Pentru o temă, adăugați o scurtă descriere.'],
  ['Spuneți cât de tare', 'Pe o scară de la 1 la 10, cât de tare să fie caricaturizată persoana. Adăugați un număr de telefon și adresa de livrare.'],
  ['Confirmați comanda', 'Vă putem înrăma caricatura. Prețurile ramelor le regăsiți mai jos.'],
]
const SPECS = [['Carton de 300 g, A3', 'standard; altă mărime, la cerere'], ['Ramă simplă', '50 lei pe personaj'], ['Ramă cu paspartu', '110 lei pe personaj'], ['Print pe canvas', 'prin colaboratori'], ['Termen și transport', 'stabilite după alegerea modelului']]
export function CustomTop({ h, island }: { h: string; island: (name: string, c: ReactNode) => ReactNode }) {
  return <>
    <section className="stage lime"><div><h1>{h}</h1><p>Un cadou personal, desenat după o singură fotografie. Alb-negru sau color, pentru aniversări, nunți și firme.</p>
      <a className="cta" href="#modele">Alege modelul, de la 35 €</a></div>
      <div className="papers trio" data-hero><a href="#modele"><Pic eager f="cadou-bar" w={750} h={1000} alt="Bărbat zâmbitor într-un bar, cu caricatura lui înrămată" /></a><a href="#modele"><Pic eager f="bicicleta" w={471} h={769} alt="Miri caricaturizați pe o bicicletă veche, în fața unui castel" /></a><a href="#modele"><Pic eager f="miri" w={629} h={899} alt="Miri zâmbitori cu caricatura lor color, înrămată" /></a></div></section>
    <section id="modele"><h2>Șase variante, de la 35 €</h2><p>Fiecare caricatură se desenează după o singură fotografie. Prețurile sunt pe personaj: pentru un cuplu se socotesc două personaje. Pentru variantele color vă recomand varianta digitală, lucrată pe tableta grafică.</p>{island('order', <Order />)}</section>
    <section className="steps"><h2>Comanda în patru pași</h2><ol data-rise>{STEPS.map(([t, p]) => <li key={t}><h3>{t}</h3><p>{p}</p></li>)}</ol>
      <div className="specs"><div><h3>Prezentare și livrare</h3><dl>{SPECS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><p><b>Termin lucrarea întotdeauna în termenul cerut de client.</b></p><p><a href="/oferte/oferta-caricaturi-la-comanda-2027.pdf" download>Descarcă oferta pentru comenzi (PDF)</a></p></div>
        <Pic f="cadou-inramat" w={600} h={600} alt="Adrian Bighei și Horia Brenciu, cu o caricatură color înrămată" /></div></section>
  </>
}
const BOOTH_FACTS = [
  ['Poza iese pe loc', 'Se printează în câteva secunde, ca bandă de 5 × 15 cm sau fotografie de 10 × 15 cm, cu 1 până la 4 cadre.'],
  ['Recuzită cât cuprinde', 'Măști, peruci, ochelari, mustăți, coronițe, pălării, ghirlande și mesaje haioase.'],
  ['Cu numele vostru pe ea', 'Fiecare fotografie poartă logo-ul sau tema evenimentului.'],
  ['Un asistent lângă cabină', 'Vă ajută, dă startul când vreți voi și le înmânează invitaților pozele.'],
  ['Album online', 'Invitații își descarcă pozele sau le dau mai departe prietenilor.'],
  ['Încape aproape oriunde', 'Un spațiu de aproximativ 2 × 1,5 m și o priză de 220 V.'],
]
export function BoothPage({ island }: { island: (name: string, c: ReactNode) => ReactNode }) {
  return <>
    <section className="stage lime"><div><h1>Cabina foto</h1><p>Vreți să fiți siguri că toată lumea a apărut în fotografii? Invitații își pun peruca, ating ecranul și pleacă acasă cu poza în mână.</p>
      <a className="cta" href="#ore">Alege orele, de la {BOOTH.hours[0] * BOOTH.rate} €</a></div>
      <div className="papers trio snaps" data-hero><a href="#ore"><Pic eager f="foto-adrian" w={800} h={531} alt="Invitați cu joben, urechi de iepure și evantai roz în cabina foto" /></a><a href="#ore"><Pic eager f="foto-cabina" w={600} h={686} alt="Cabina foto cu ecran tactil, între două umbrele de studio" /></a><a href="#ore"><Pic eager f="foto-peruci" w={900} h={598} alt="Patru prietene cu peruci colorate și ochelari uriași" /></a></div></section>
    <section id="ore"><h2>{BOOTH.rate} € pe oră, de la 3 la 6 ore</h2><p>Fiecare oră înseamnă alte strâmbături. Alegeți cât ține distracția, iar prețul se calculează singur.</p>{island('booth', <Booth />)}</section>
    <section className="steps booth"><h2>Ce se întâmplă la cabină</h2><div className="specs"><ul data-rise>{BOOTH_FACTS.map(([t, p]) => <li key={t}><h3>{t}</h3><p>{p}</p></li>)}</ul><div className="props"><Pic f="foto-recuzita" w={900} h={675} alt="Pălării, peruci colorate, eșarfe din pene și ochelari pregătite pentru invitați" /><Pic f="foto-afis" w={700} h={832} alt="Afiș desenat de Adrian Bighei: o cabină foto care face cu ochiul, înconjurată de personaje cu măști" /></div></div>
      <ul className="direct"><li><a href={`tel:${BOOTH.phone[1]}`}>{BOOTH.phone[0]}</a></li><li><a href={`mailto:${BOOTH.email}`}>{BOOTH.email}</a></li><li><a href="https://www.facebook.com/cabinafotoevenimente/">Cabina foto pe Facebook</a></li></ul></section>
  </>
}
/** Ofertele, pe prima pagină. */
export const Showcase = () => (
  <section className="showcase" aria-label="Oferte 2027">
    <a className="wed" href={WEDDING}><figure data-drift><Pic f="mireasa" w={700} h={843} alt="Mireasă care râde în hohote lângă mire, cu planșeta de desen în mâini" /></figure><div><h2>Caricaturi live la nuntă</h2><p>Fiecare invitat pleacă acasă cu portretul lui. Pachete de 3, 5 sau 7 ore.</p><b className="go">Pachete de la <Bill v="590" /></b></div></a>
    <a className="cus" href={CUSTOM}><div className="fan" data-fan>{MODELS.map(m => <Pic key={m.id} f={m.img} w={m.w} h={m.h} alt="" />)}</div><div><h2>Caricaturi după fotografie</h2><p>O singură poză e de ajuns. Șase variante, alb-negru sau color.</p><b className="go">De la <Bill v="35" /> pe personaj</b></div></a>
    <a className="boo" href={BOOTH.url}><div className="snap" data-fan><Pic f="foto-pene" w={600} h={400} alt="" /><Pic f="foto-peruci" w={900} h={598} alt="" /><Pic f="foto-adrian" w={800} h={531} alt="" /></div><div><h2>Cabina foto</h2><p>Peruci, ochelari uriași și poze printate pe loc, de la 3 la 6 ore.</p><b className="go"><Bill v={BOOTH.rate} /> pe oră</b></div></a>
  </section>
)

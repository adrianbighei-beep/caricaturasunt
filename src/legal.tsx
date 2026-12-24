import { SITE } from './config'
const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
const blank = (v: string, label: string) => v || <mark data-todo="">{label}: de completat</mark>
const Operator = () => <ul><li>{blank(SITE.legal.company, 'Denumirea firmei sau a formei de organizare')}</li><li>{blank(SITE.legal.taxId, 'CUI / nr. de înregistrare')}</li><li>{blank(SITE.legal.address, 'Sediu')}</li><li>Email: {mail}, telefon: {SITE.phones[0][0]}</li></ul>

export const Privacy = () => (
  <article className="legal">
    <h1>Politica de confidențialitate</h1><p>Actualizată la {SITE.updated}.</p>
    <h2>Cine răspunde de datele tale</h2><p>Site-ul caricaturasunt.eu aparține lui {SITE.artist}, operator de date în sensul Regulamentului (UE) 2016/679 (GDPR).</p><Operator />
    <h2>Ce date folosesc și de ce</h2>
    <ul>
      <li><b>Formularul de contact:</b> nume, email, telefon (dacă îl completezi) și mesajul, ca să îți răspund și să pregătesc o ofertă. Temei: demersuri făcute la cererea ta înainte de un contract, art. 6 alin. (1) lit. b).</li>
      <li><b>WhatsApp:</b> butoanele de WhatsApp deschid aplicația cu mesajul scris de tine. Mesajul pleacă numai dacă îl trimiți de acolo, iar WhatsApp îl prelucrează după propria politică.</li>
      <li><b>Fotografiile trimise pentru o comandă:</b> numai ca să desenez caricatura. Temei: executarea contractului. Dacă trimiți poza altei persoane, asigură-te că ai acordul ei.</li>
      <li><b>Imagini în portofoliu:</b> fotografii de la evenimente și lucrări publicate. Dacă apari într-o imagine și nu mai vrei să fie publică, scrie-mi și o scot.</li>
      <li><b>Recenziile Google:</b> numele și textul publicate de autori pe Google.</li>
      <li><b>Facturare:</b> datele cerute de legislația fiscală. Temei: obligație legală, lit. c).</li>
      <li><b>Protecție anti-spam:</b> adresa IP este ținută temporar în memoria serverului. Temei: interes legitim, lit. f).</li>
      <li><b>Statistici de vizitare:</b> numai cu acordul tău, lit. a).</li>
    </ul>
    <h2 id="cookie-uri">Cookie-uri și stocare locală</h2>
    <ul>
      <li><b>consent-v1</b> (stocare locală): reține 180 de zile alegerea ta despre cookie-uri. Este strict necesar.</li>
      <li><b>_ga, _ga_*</b> (Google Analytics, până la 2 ani): numără vizitele. Se activează doar după ce apeși „Accept”.</li>
      <li><b>YouTube:</b> filmele se încarcă, împreună cu stocarea folosită de YouTube, doar când le pornești.</li>
    </ul>
    <p>Îți poți schimba alegerea oricând din „Setări cookie-uri”, în subsolul paginii.</p>
    <h2>Cine mai primește datele</h2><p>Furnizorii care fac site-ul să funcționeze: Vercel (găzduire), Resend (trimiterea mesajelor din formular) și, doar cu acordul tău, Google (statistici). Unii pot prelucra date în afara Spațiului Economic European, pe baza garanțiilor prevăzute de GDPR. Nu vând datele tale.</p>
    <h2>Cât timp le păstrez</h2><p>Mesajele care nu duc la o comandă: cel mult 12 luni. Fotografiile primite pentru comenzi: cel mult 12 luni după livrare, sau mai puțin dacă îmi ceri. Documentele fiscale: cât cere legea.</p>
    <h2>Drepturile tale</h2><p>Poți cere acces, rectificare, ștergere, restricționare, portabilitate, te poți opune prelucrării și îți poți retrage acordul oricând. Scrie la {mail}; răspund în cel mult o lună. Te poți adresa și Autorității Naționale de Supraveghere a Prelucrării Datelor cu Caracter Personal, <a href="https://www.dataprotection.ro/">dataprotection.ro</a>.</p>
  </article>
)
export const Terms = () => (
  <article className="legal">
    <h1>Termeni și condiții</h1><p>Actualizați la {SITE.updated}.</p>
    <h2>Cine oferă serviciile</h2><Operator />
    <h2>Servicii și ofertă</h2><p>Desenez caricaturi live la evenimente și caricaturi la comandă după fotografie. Prețul, termenul, tehnica și dimensiunea se stabilesc în oferta trimisă în scris. La evenimente, prețul depinde de numărul de ore, numărul de invitați și locație. Comanda devine fermă când confirmi oferta. Prețurile de pe site sunt orientative până la confirmare.</p>
    <h2>Fotografii</h2><p>Pentru o caricatură reușită am nevoie de poze clare. Garantezi că ai dreptul să folosești fotografiile trimise și acordul persoanelor din ele.</p>
    <h2>Plată și livrare</h2><p>Modalitatea de plată, eventualul avans, costul și termenul livrării sunt cele din oferta confirmată.</p>
    <h2>Anulare și retragere</h2><p>Caricaturile sunt realizate după specificațiile tale, personalizate în mod clar. Pentru astfel de produse, dreptul de retragere de 14 zile nu se aplică, conform art. 16 din OUG 34/2014. Pentru evenimente, condițiile de anulare sau reprogramare sunt cele din ofertă. Garanțiile legale rămân valabile.</p>
    <h2>Drepturi de autor</h2><p>Desenele sunt protejate de Legea 8/1996. Le poți folosi personal: le poți înrăma, dărui și publica pe conturile tale. Folosirea comercială se stabilește separat, în scris.</p>
    <h2>Reclamații și lege aplicabilă</h2><p>Scrie întâi la {mail}, ca să găsim o soluție. Se aplică legea română. Consumatorii se pot adresa și <a href="https://anpc.ro/">ANPC</a>.</p>
  </article>
)

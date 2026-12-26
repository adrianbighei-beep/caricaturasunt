import { useState } from 'react'
import { BOOTH, BOOTH_PICS } from '../offers'
import { SITE } from '../config'
import { Bill } from './Bill'
const EVENTS = ['Nuntă', 'Botez', 'Petrecere', 'Eveniment de firmă']
/** Alegi orele, banda foto primește câte un cadru pentru fiecare oră, iar prețul se calculează singur. */
export default function Booth() {
  const [h, setH] = useState(4), [ev, setEv] = useState(EVENTS[0])
  const total = h * BOOTH.rate
  const text = `Bună! Mă interesează cabina foto.\nEveniment: ${ev}\nDurata: ${h} ore\nPreț: ${total} € (${BOOTH.rate} € pe oră)\nData: \nOrașul: `
  return (
    <div className="order">
      <fieldset className="hours"><legend className="hide">Câte ore?</legend>
        {BOOTH.hours.map((n, k) => <label key={n}>
          <input type="radio" name="ore" value={n} checked={n === h} onChange={() => setH(n)} />
          <span className="film" aria-hidden="true">{Array.from({ length: n }, (_, i) => { const p = BOOTH_PICS[(i + k * 5) % BOOTH_PICS.length]; return <i key={i}>{p && <img src={`/oferte/${p[0]}.webp`} alt="" width={p[1]} height={p[2]} loading="lazy" />}</i> })}</span>
          <span className="tag"><b>{n} ore</b><Bill v={n * BOOTH.rate} /></span>
        </label>)}
      </fieldset>
      <div className="panel two">
        <fieldset className="kinds"><legend>Ce sărbătoriți?</legend>{EVENTS.map(x => <label key={x}><input type="radio" name="eveniment" checked={x === ev} onChange={() => setEv(x)} /><span>{x}</span></label>)}</fieldset>
        <div className="sum">
          <p>Cabina foto, {h} ore</p><p className="total" aria-live="polite"><Bill big key={total} v={total} /></p><p>{BOOTH.rate} € pe oră, între {BOOTH.hours[0]} și {BOOTH.hours.at(-1)} ore.</p>
          <a className="cta" href={`${SITE.whatsapp}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener" data-send>Rezervă pe WhatsApp</a>
          <a href="#contact" data-fill={text}>Trimite prin formular</a>
        </div>
      </div>
    </div>
  )
}

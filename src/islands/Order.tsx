import { useRef, useState, type CSSProperties } from 'react'
import { FRAMES, MODELS } from '../offers'
import { SITE } from '../config'
import { Bill } from './Bill'
const EMOJI = [...'😎🥳🤠👵🤓🧔👸👷🤴👴💃🕵🧙🦸👶🧑🎅👮🤡👽']
const WORD = [...'tare']
/** Configurator: model, personaje, cât de tare, ramă. Rezultatul devine mesaj de WhatsApp sau text în formular. */
export default function Order() {
  const [id, setId] = useState('color-personalizata'), [people, setPeople] = useState(1), [level, setLevel] = useState(5), [frame, setFrame] = useState('fara')
  const crowd = useRef<HTMLDivElement>(null)
  // Omulețul scos fuge din rând.
  const less = () => {
    const el = crowd.current?.lastElementChild
    if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const r = el.getBoundingClientRect(), c = el.cloneNode(true) as HTMLElement
      c.className = 'runaway'; Object.assign(c.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px` }); document.body.append(c)
      c.animate([{ transform: 'none' }, { transform: 'translate(30px, -70px) rotate(60deg)', offset: .35 }, { transform: 'translate(150px, 320px) rotate(420deg)', opacity: 0 }], { duration: 750, easing: 'ease-in' }).onfinish = () => c.remove()
    }
    setPeople(people - 1)
  }
  const m = MODELS.find(x => x.id === id)!, f = FRAMES.find(x => x.id === frame)!
  const total = `${m.price * people} €${f.lei ? ` + ramă ${f.lei} lei` : ''}`
  const who = people === 1 ? '1 personaj' : `${people} personaje`
  const text = `Bună, Adrian! Aș vrea o caricatură după fotografie.\nModel: ${m.name}, ${who}\nCât de tare: ${level} din 10\n${f.name}\nPreț: ${total}`
  return (
    <div className="order">
      <fieldset className="models"><legend className="hide">Modelul</legend>
        {MODELS.map(x => <label key={x.id}>
          <input type="radio" name="model" value={x.id} checked={x.id === id} onChange={() => setId(x.id)} />
          <img src={`/oferte/${x.img}.webp`} alt={x.alt} width={x.w} height={x.h} loading="lazy" />
          <span className="tag"><b>{x.name}</b><Bill v={x.price} /><small>pe personaj</small><span>{x.text}</span></span>
        </label>)}
      </fieldset>
      <div className="panel">
        <div className="louder">
          <label htmlFor="o-level">Cât de tare să fie caricaturizată persoana?</label>
          <p className="word" aria-hidden="true">{WORD.map((c, i) => { const k = (level - 1) / 9, mid = i === 1 ? 1 : i === 2 ? .55 : .15
            return <span key={i} style={{ marginInline: `${k * mid * .3}em`, transform: `scale(${1 + k * mid * 1.1}, ${1 + k * mid * 1.7}) rotate(${(i % 2 ? 1 : -1) * k * 9}deg)` } as CSSProperties}>{c}</span> })}<output>{level}</output></p>
          <input id="o-level" type="range" min="1" max="10" value={level} onChange={e => setLevel(+e.target.value)} aria-valuetext={`${level} din 10`} />
          <p className="ends" aria-hidden="true"><span>1, puțin</span><span>10, foarte tare</span></p>
        </div>
        <div className="picks">
          <div role="group" aria-labelledby="o-who"><p id="o-who">Câte personaje?</p>
            <div className="step"><button type="button" aria-label="Un personaj mai puțin" disabled={people < 2} onClick={less}>−</button><b aria-live="polite">{people}</b><button type="button" aria-label="Un personaj în plus" disabled={people > 19} onClick={() => setPeople(people + 1)}>+</button></div>
            <div className="crowd" ref={crowd} aria-hidden="true">{Array.from({ length: people }, (_, i) => <i key={i}>{EMOJI[i]}</i>)}</div></div>
          <fieldset><legend>Ramă</legend>{FRAMES.map(x => <label key={x.id}><input type="radio" name="rama" checked={x.id === frame} onChange={() => setFrame(x.id)} />{x.name}{x.lei > 0 && `, ${x.lei} lei`}</label>)}</fieldset>
        </div>
        <div className="sum">
          <p>{m.name}, {who}</p><p className="total" aria-live="polite"><Bill big key={m.price * people} v={(m.price * people).toLocaleString('ro-RO')} />{f.lei > 0 && <small> + ramă {f.lei} lei</small>}</p><p>Termenul și transportul se stabilesc după alegerea modelului.</p>
          <a className="cta" href={`${SITE.whatsapp}?text=${encodeURIComponent(text + '\nTrimit fotografia aici.')}`} target="_blank" rel="noopener" data-send>Comandă pe WhatsApp</a>
          <a href="#contact" data-fill={text}>Trimite prin formular</a>
        </div>
      </div>
    </div>
  )
}

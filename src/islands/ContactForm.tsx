import { useEffect, useRef, useState, type FormEvent } from 'react'
import { validate, type Errors, type Fields } from '../../shared/validate'
import { SITE } from '../config'
import { Icon } from '../social'
import { track } from '../consent'
import { toWhatsApp } from '../send'

export default function ContactForm() {
  const started = useRef(0)
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [failure, setFailure] = useState('')
  useEffect(() => { started.current = performance.now() }, [])

  const showErrors = (e: Errors) => {
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus()
  }
  const [chat, setChat] = useState('')
  // WhatsApp are nevoie doar de nume și mesaj; emailul și acordul contează numai la trimiterea prin site.
  function whatsapp(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const d = new FormData(ev.currentTarget), g = (k: string) => String(d.get(k) ?? '').trim()
    const e = validate({ name: g('name'), email: g('email') || 'a@b.ro', phone: g('phone'), message: g('message'), consent: true })
    setFailure(''); showErrors(e)
    if (Object.keys(e).length) return
    const url = `${SITE.whatsapp}?text=${encodeURIComponent([`Bună, Adrian! Sunt ${g('name')}.`, g('message'), g('phone') && `Telefon: ${g('phone')}`, g('email') && `Email: ${g('email')}`].filter(Boolean).join('\n'))}`
    void toWhatsApp(url, ev.currentTarget.querySelector('.cta')!).then(() => setChat(url))
  }
  async function submit() {
    if (state === 'sending' || !form.current) return
    const d = new FormData(form.current)
    const g = (k: string) => String(d.get(k) ?? '')
    const f: Fields = { name: g('name'), email: g('email'), phone: g('phone'), message: g('message'), consent: d.has('consent') }
    const e = validate(f)
    setFailure('')
    showErrors(e)
    if (Object.keys(e).length) return
    setState('sending')
    try {
      const r = await fetch('/api/contact/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, website: g('website'), elapsed: performance.now() - started.current }),
      })
      const body = await r.json().catch(() => ({}))
      if (r.ok && body.ok) { setState('sent'); track('generate_lead'); return }
      if (body.errors) showErrors(body.errors)
      else setFailure(body.error ?? 'Mesajul nu a putut fi trimis.')
    } catch { setFailure('Nu există conexiune la server.') }
    setState('idle')
  }
  if (state === 'sent') return <p className="sent" role="status">Mulțumesc! Mesajul a fost trimis și îți răspund pe email.</p>

  const aria = (k: keyof Fields) => ({ id: `f-${k}`, name: k, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined })
  const err = (k: keyof Fields) => errors[k] && <span className="error" id={`e-${k}`}>{errors[k]}</span>
  return (
    <form ref={form} onSubmit={whatsapp} noValidate>
      <div className="field"><label htmlFor="f-name">Nume</label><input {...aria('name')} autoComplete="name" required maxLength={80} />{err('name')}</div>
      <div className="field"><label htmlFor="f-email">Email (doar pentru răspuns pe email)</label><input {...aria('email')} type="email" autoComplete="email" maxLength={120} />{err('email')}</div>
      <div className="field"><label htmlFor="f-phone">Telefon (opțional)</label><input {...aria('phone')} type="tel" autoComplete="tel" maxLength={20} />{err('phone')}</div>
      <div className="field"><label htmlFor="f-message">Ce ai în minte?</label><textarea {...aria('message')} rows={5} required maxLength={3000} />{err('message')}</div>
      <div className="trap" aria-hidden="true"><label htmlFor="f-website">Lasă gol</label><input id="f-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button className="cta wa"><Icon name="whatsapp" />Trimite pe WhatsApp</button>
      {chat && <p role="status">Mesajul e gata scris în WhatsApp, mai trebuie doar trimis. <a href={chat} target="_blank" rel="noopener">Nu s-a deschis? Apasă aici.</a></p>}
      <p className="or">Preferi emailul?</p>
      <div className="field check"><input {...aria('consent')} type="checkbox" /><label htmlFor="f-consent">Sunt de acord ca datele mele să fie folosite pentru a primi un răspuns, conform <a href="/politica-de-confidentialitate/">politicii de confidențialitate</a>.</label>{err('consent')}</div>
      <button type="button" className="cta mail" disabled={state === 'sending'} onClick={() => void submit()}>{state === 'sending' ? 'Se trimite…' : 'Trimite prin email'}</button>
      <p role="alert" className="error">{failure && <>{failure} Scrie-mi la <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>}</p>
    </form>
  )
}

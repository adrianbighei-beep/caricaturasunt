import { useEffect, useState } from 'react'
import { getChoice, saveChoice, startAnalytics, type Choice } from '../consent'

export default function CookieBanner() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const c = getChoice()
    if (c === 'accepted') startAnalytics()
    if (!c) setOpen(true)
    const show = () => setOpen(true)
    window.addEventListener('cookie-settings', show)
    return () => window.removeEventListener('cookie-settings', show)
  }, [])
  if (!open) return null
  const pick = (c: Choice) => { saveChoice(c); setOpen(false) }
  return (
    <section className="cookies" aria-label="Setări cookie-uri">
      <p>Folosesc cookie-uri de statistică (Google Analytics) doar dacă ești de acord. Site-ul merge la fel și fără ele. <a href="/politica-de-confidentialitate/#cookie-uri">Detalii</a></p>
      <div>
        <button type="button" onClick={() => pick('rejected')}>Refuz</button>
        <button type="button" onClick={() => pick('accepted')}>Accept</button>
      </div>
    </section>
  )
}

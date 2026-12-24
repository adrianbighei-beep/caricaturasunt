// Aceleași reguli rulează în browser (feedback rapid) și pe server (sursa de adevăr).
export type Fields = { name: string; email: string; phone: string; message: string; consent: boolean }
export type Errors = Partial<Record<keyof Fields, string>>

export function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Scrie numele tău (minimum 2 litere).'
  else if (f.name.length > 80) e.name = 'Numele este prea lung (maximum 80 de caractere).'
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(f.email.trim()) || f.email.length > 120)
    e.email = 'Scrie o adresă de email validă, de exemplu ana@exemplu.ro.'
  if (f.phone.trim() && !/^\+?[\d\s().-]{7,20}$/.test(f.phone.trim()))
    e.phone = 'Numărul de telefon nu pare corect. Îl poți lăsa gol.'
  const m = f.message.trim()
  if (m.length < 10) e.message = 'Spune-mi câteva detalii (minimum 10 caractere).'
  else if (m.length > 3000) e.message = 'Mesajul este prea lung (maximum 3000 de caractere).'
  if (f.consent !== true) e.consent = 'Bifează acordul ca să îți pot răspunde.'
  return e
}

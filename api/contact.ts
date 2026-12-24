// Funcție de server. Cheia de email se citește doar aici și nu ajunge niciodată în browser.
import { validate, type Fields } from '../shared/validate.js'

const WINDOW = 10 * 60_000
const LIMIT = 5
const hits = new Map<string, number[]>()

const json = (status: number, body: unknown) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

function limited(ip: string) {
  const now = Date.now()
  for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k)
  const recent = (hits.get(ip) ?? []).filter(t => now - t < WINDOW)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  let originHost: string | null = null
  try { originHost = origin ? new URL(origin).host : null } catch { /* origine invalidă */ }
  if (!originHost || originHost !== host) return json(403, { error: 'Cerere refuzată.' })

  if (limited(request.headers.get('x-real-ip') ?? 'necunoscut'))
    return json(429, { error: 'Prea multe mesaje. Încearcă din nou peste 10 minute.' })

  const raw = await request.text()
  if (raw.length > 12_000) return json(413, { error: 'Mesajul este prea mare.' })
  let b: Record<string, unknown>
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') throw new Error()
    b = parsed
  } catch { return json(400, { error: 'Cerere invalidă.' }) }

  const s = (v: unknown) => (typeof v === 'string' ? v : '')
  const f: Fields = { name: s(b.name), email: s(b.email), phone: s(b.phone), message: s(b.message), consent: b.consent === true }

  // Capcană pentru roboți: câmp ascuns completat sau formular trimis în sub 3 secunde.
  if (s(b.website) || typeof b.elapsed !== 'number' || b.elapsed < 3000)
    return json(400, { error: 'Mesajul nu a putut fi verificat. Așteaptă câteva secunde și încearcă din nou.' })

  const errors = validate(f)
  if ((f.message.match(/https?:\/\//gi) ?? []).length > 2) errors.message = 'Mesajul poate conține cel mult două linkuri.'
  if (Object.keys(errors).length) return json(422, { errors })

  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env
  if (!key || !to || !from) {
    console.error('Formular neconfigurat: lipsesc RESEND_API_KEY, CONTACT_TO sau CONTACT_FROM.')
    return json(503, { error: 'Formularul nu este disponibil momentan.' })
  }
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [to], reply_to: f.email.trim(),
        subject: `Mesaj de pe site: ${f.name.trim().replace(/[\r\n]+/g, ' ')}`,
        text: `Nume: ${f.name}\nEmail: ${f.email}\nTelefon: ${f.phone || '-'}\n\n${f.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!r.ok) throw new Error(`status ${r.status}`)
  } catch (err) {
    console.error('Emailul nu a fost trimis:', err instanceof Error ? err.message : 'eroare')
    return json(502, { error: 'Mesajul nu a putut fi trimis.' })
  }
  return json(200, { ok: true })
}

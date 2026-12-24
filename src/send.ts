import { track } from './consent'
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
/** Animația, apoi WhatsApp. Dacă browserul blochează fereastra nouă, conversația se deschide în aceeași pagină. */
export async function toWhatsApp(url: string, from: Element) {
  if (!calm()) try { await (await import('./plane')).fly(from) } catch (e) { if ((e as Error).message === 'zboară deja') return }
  track('generate_lead')
  const w = window.open(url, '_blank')
  if (w) w.opener = null; else if (window === window.top) location.href = url
}
/** Prinde toate butoanele care trimit un mesaj pe WhatsApp. */
export function sendClicks(e: MouseEvent) {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-send]')
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return
  e.preventDefault(); void toWhatsApp(a.href, a)
}

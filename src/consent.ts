// Google Analytics se încarcă numai după acordul explicit.
export type Choice = 'accepted' | 'rejected'
const KEY = 'consent-v1'
// ID-ul Google Analytics existent al site-ului. Pornește doar pe domeniul real, ca testele să nu strice statisticile.
const GA = typeof location !== 'undefined' && /(^|\.)caricaturasunt\.eu$/.test(location.hostname) ? (import.meta.env.VITE_GA_ID ?? 'G-XWBNQJCCBT') : undefined
type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; [k: `ga-disable-${string}`]: boolean }

export function getChoice(): Choice | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return v && Date.now() - v.at < 180 * 864e5 ? v.choice : null
  } catch { return null }
}
export function saveChoice(choice: Choice) {
  try { localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() })) } catch { /* stocare blocată */ }
  if (choice === 'accepted') startAnalytics()
  else stopAnalytics()
}
export function startAnalytics() {
  if (!GA) return
  const w = window as unknown as W
  w[`ga-disable-${GA}`] = false
  if (w.gtag) return
  w.dataLayer = []
  // gtag cere obiectul `arguments`, nu un array.
  w.gtag = function () { w.dataLayer!.push(arguments) }
  w.gtag('js', new Date())
  w.gtag('config', GA)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA)}`
  document.head.append(s)
}
function stopAnalytics() {
  if (GA) (window as unknown as W)[`ga-disable-${GA}`] = true
  for (const c of document.cookie.split('; ')) {
    const n = c.split('=')[0]
    if (/^_ga/.test(n)) for (const d of ['', `; domain=.${location.hostname.replace(/^www\./, '')}`])
      document.cookie = `${n}=; Max-Age=0; path=/${d}`
  }
}
export const track = (name: string) => (window as unknown as W).gtag?.('event', name)

import { SITE } from './config'
import { ICONS } from './icons'
export const Icon = ({ name }: { name: string }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d={ICONS[name]} /></svg>
const NETS = [['WhatsApp', SITE.whatsapp, 'Scrie-mi acum'], ...SITE.social.map(([n, u]) => [n, u, { Facebook: 'Evenimente și noutăți', Instagram: 'Desene noi', TikTok: 'Reacții pe viu', YouTube: 'Filme de la evenimente' }[n]])] as [string, string, string][]
/** Butoane mari, colorate, deasupra subsolului fiecărei pagini. */
export const Social = () => (
  <aside className="socials" aria-label="Rețele sociale"><h2>Ne vedem și aici</h2>
    <ul>{NETS.map(([n, u, t]) => <li key={n}><a className={n.toLowerCase()} href={u} target="_blank" rel="noopener"><Icon name={n.toLowerCase()} /><span><b>{n}</b>{t}</span></a></li>)}</ul></aside>
)
/** Iconițe mereu la vedere pe marginea ecranului; pe telefon rămâne doar WhatsApp. */
export const Dock = () => <nav className="dock" aria-label="Contact rapid">{NETS.map(([n, u]) => <a key={n} className={n.toLowerCase()} href={u} target="_blank" rel="noopener" aria-label={n}><Icon name={n.toLowerCase()} /><span aria-hidden="true">{n}</span></a>)}</nav>

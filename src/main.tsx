import './fonts'
import type { ComponentType } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { sendClicks } from './send'
import { closeMenus, enhance, fill, videos } from './enhance'
// Paginile sunt HTML static; doar aceste bucăți devin interactive.
const load: Record<string, () => Promise<{ default: ComponentType<never> }>> = {
  form: () => import('./islands/ContactForm'), cookies: () => import('./islands/CookieBanner'), strip: () => import('./islands/Strip') as never,
  order: () => import('./islands/Order'), booth: () => import('./islands/Booth'), photos: () => import('./islands/PhotoStack'),
}
for (const el of document.querySelectorAll<HTMLElement>('[data-island]')) load[el.dataset.island!]().then(({ default: C }) => {
  const P = C as ComponentType<object>
  hydrateRoot(el, <P {...JSON.parse(el.dataset.props!)} />)
})
enhance(document); videos(document); document.addEventListener('click', closeMenus); document.addEventListener('click', fill); document.addEventListener('click', sendClicks)

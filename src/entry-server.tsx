import { renderToString } from 'react-dom/server'
import { allPages } from './pages'
import type { Data } from './types'
export { SITE } from './config'
export const build = (d: Data) => allPages(d).map(p => ({ ...p, body: undefined, html: renderToString(p.body) }))

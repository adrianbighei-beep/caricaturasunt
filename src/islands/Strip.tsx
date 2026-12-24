import { useEffect, useState } from 'react'
import LogoLoop from '../react-bits/Animations/LogoLoop/LogoLoop'
type Item = { src: string; alt: string; href: string }
/** Listă care se derulează manual; devine bandă animată (React Bits LogoLoop) doar dacă vizitatorul acceptă mișcarea. */
export default function Strip({ items }: { items: Item[] }) {
  const [move, setMove] = useState(false)
  useEffect(() => { setMove(!matchMedia('(prefers-reduced-motion: reduce)').matches) }, [])
  return (
    <>
      {move ? <LogoLoop logos={items} logoHeight={260} gap={20} speed={45} pauseOnHover ariaLabel="Vedete desenate" />
        : <ul className="still" tabIndex={0} aria-label="Vedete desenate">{items.map(i => <li key={i.href}><a href={i.href}><img src={i.src} alt={i.alt} height={260} loading="lazy" /></a></li>)}</ul>}
      <button type="button" onClick={() => setMove(!move)}>{move ? 'Oprește mișcarea' : 'Pornește mișcarea'}</button>
    </>
  )
}

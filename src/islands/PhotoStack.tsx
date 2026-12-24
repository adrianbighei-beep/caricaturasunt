import { useEffect, useState } from 'react'
import Stack from '../react-bits/Components/Stack/Stack'
import { PHOTOS } from '../offers'
/** Teanc de fotografii care se trag cu mâna (React Bits Stack). Fără JavaScript rămâne prima fotografie. */
export default function PhotoStack() {
  const [on, setOn] = useState(false)
  useEffect(() => { const t = setTimeout(() => setOn(true), 600); return () => clearTimeout(t) }, [])
  const pic = ([f, w, h, alt]: (typeof PHOTOS)[number], first: boolean) => <img key={f} src={`/oferte/${f}.webp`} alt={alt} width={w} height={h} draggable={false} fetchPriority={first ? 'high' : undefined} />
  return <div className="pile">{on ? <Stack cards={PHOTOS.map((p, i) => pic(p, !i))} layout="pile" spread={.75} visible={4} radius={10} frame={10} sendToBackOnClick /> : pic(PHOTOS[0], true)}</div>
}

import { useMemo } from 'react'
import ring from '../../assets/decor/ring.svg'
import petal from '../../assets/decor/petal.svg'
import pearl from '../../assets/decor/pearl.svg'
import star from '../../assets/decor/star.svg'
import heart from '../../assets/decor/heart.svg'
import flower from '../../assets/decor/flower.svg'

export const DECOR = { ring, petal, pearl, star, heart, flower }

function seeded(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Lightweight CSS-animated decorative particles.
 * layers: [{ kind: 'petal', count: 8, size: [10, 22], mode: 'fall'|'up'|'bob'|'twinkle', dur: [10, 18], opacity: .8 }]
 */
export default function Floaters({ layers, seed = 7, className = '' }) {
  const items = useMemo(() => {
    const r = seeded(seed)
    const out = []
    layers.forEach((L, li) => {
      const count = reduced ? Math.ceil(L.count / 3) : L.count
      for (let i = 0; i < count; i++) {
        const size = L.size[0] + r() * (L.size[1] - L.size[0])
        const dur = L.dur[0] + r() * (L.dur[1] - L.dur[0])
        const anim = { fall: 'fallDown', up: 'floatUp', bob: 'bob', twinkle: 'twinkle' }[L.mode]
        const isBob = L.mode === 'bob' || L.mode === 'twinkle'
        out.push({
          key: `${li}-${i}`,
          src: DECOR[L.kind],
          style: {
            width: size, height: size,
            left: L.edges ? `${r() < 0.5 ? r() * 7 : 90 + r() * 6}%` : `${r() * 100}%`,
            top: isBob ? `${8 + r() * 84}%` : L.mode === 'up' ? 'auto' : 0,
            bottom: L.mode === 'up' ? 0 : 'auto',
            opacity: isBob ? L.opacity ?? 0.8 : undefined,
            animation: `${anim} ${dur}s ${L.mode === 'bob' ? 'ease-in-out' : 'linear'} ${-r() * dur}s infinite`,
            filter: L.blur ? `blur(${L.blur}px)` : undefined,
            '--o': L.opacity ?? 0.8,
            '--dx': `${(r() - 0.5) * 120}px`,
            '--rot': `${(r() > 0.5 ? 1 : -1) * (120 + r() * 300)}deg`,
            '--r0': `${-6 - r() * 10}deg`,
            '--r1': `${6 + r() * 10}deg`,
            '--fall': L.fall || '115vh',
          },
        })
      }
    })
    return out
  }, [layers, seed])

  return (
    <div className={`floaters ${className}`} aria-hidden="true">
      {items.map((it) => (
        <div key={it.key} className="floater" style={it.style}>
          <img src={it.src} alt="" draggable="false" />
        </div>
      ))}
    </div>
  )
}

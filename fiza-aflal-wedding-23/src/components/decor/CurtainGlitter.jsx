import { useEffect, useRef } from 'react'

// Sparkling glitter over the closed curtains. When `opened` turns true the
// glitter drifts outwards with the curtains, falls and fades away.
const COLOURS = ['255,226,150', '255,244,214', '255,255,255', '246,196,120', '255,182,193']

export default function CurtainGlitter({ opened }) {
  const ref = useRef(null)
  const openedAt = useRef(null)

  useEffect(() => {
    if (opened && openedAt.current == null) openedAt.current = performance.now()
  }, [opened])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, parts = [], raf = 0

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(900, Math.round((w * h) / 650))
      parts = Array.from({ length: n }, () => {
        const x = Math.random() * w
        const big = Math.random() < 0.12
        return {
          x, y: Math.random() * h,
          r: big ? 1.6 + Math.random() * 1.6 : 0.5 + Math.random() * 1.1,
          star: big,
          c: COLOURS[(Math.random() * COLOURS.length) | 0],
          ph: Math.random() * Math.PI * 2,
          sp: 1.5 + Math.random() * 3.5,
          // scatter: outwards with its curtain, a little up, then gravity
          vx: (x < w / 2 ? -1 : 1) * (40 + Math.random() * 140),
          vy: -30 + Math.random() * 60,
          delay: Math.random() * 0.9,
          life: 1.4 + Math.random() * 1.4,
        }
      })
    }

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h)
      const t = now / 1000
      const since = openedAt.current == null ? -1 : (now - openedAt.current) / 1000
      let alive = 0
      for (const p of parts) {
        let x = p.x, y = p.y, a = 0.35 + 0.65 * Math.abs(Math.sin(t * p.sp + p.ph))
        if (since >= 0) {
          const k = Math.max(0, since - p.delay)
          const f = Math.min(1, k / p.life)
          if (f >= 1) continue
          if (!reduce) { x += p.vx * k; y += p.vy * k + 90 * k * k }
          a *= 1 - f * f
        }
        alive++
        ctx.fillStyle = `rgba(${p.c},${a})`
        if (p.star) {
          const s = p.r * (1.6 + Math.sin(t * p.sp + p.ph))
          ctx.beginPath()
          ctx.moveTo(x, y - s * 2.4); ctx.lineTo(x + s * 0.45, y - s * 0.45); ctx.lineTo(x + s * 2.4, y)
          ctx.lineTo(x + s * 0.45, y + s * 0.45); ctx.lineTo(x, y + s * 2.4); ctx.lineTo(x - s * 0.45, y + s * 0.45)
          ctx.lineTo(x - s * 2.4, y); ctx.lineTo(x - s * 0.45, y - s * 0.45); ctx.closePath(); ctx.fill()
        } else {
          ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill()
        }
      }
      if (since < 0 || alive > 0) raf = requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, w, h)
    }

    build()
    raf = requestAnimationFrame(draw)
    const onResize = () => { if (openedAt.current == null) build() }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} className="curtain-glitter" aria-hidden="true" />
}

import { useEffect, useRef } from 'react'

/** Canvas of drifting champagne-gold dust & twinkles. Pauses when off-screen. */
export default function GoldDust({ density = 0.00012, colors = ['#f6e2a8', '#d9b36a', '#fff8e6', '#e9c97c'], rise = 0.15, style, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, dpr = 1, parts = [], raf = 0, visible = false

    const resize = () => {
      const r = cv.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width; h = r.height
      cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(260, Math.round(w * h * density * (reduced ? 0.3 : 1)))
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() < 0.08 ? 1.4 + Math.random() * 1.6 : 0.4 + Math.random() * 1.1,
        vx: (Math.random() - 0.5) * 0.15, vy: -rise * (0.3 + Math.random()),
        ph: Math.random() * Math.PI * 2, sp: 0.01 + Math.random() * 0.04,
        c: colors[(Math.random() * colors.length) | 0],
      }))
    }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.ph += p.sp
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w }
        if (p.x < -5) p.x = w + 5; else if (p.x > w + 5) p.x = -5
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p.ph))
        ctx.globalAlpha = a
        ctx.fillStyle = p.c
        if (p.r > 1.3) { // star glint
          const s = p.r * 3 * a
          ctx.fillRect(p.x - s, p.y - 0.35, s * 2, 0.7)
          ctx.fillRect(p.x - 0.35, p.y - s, 0.7, s * 2)
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = visible ? requestAnimationFrame(draw) : 0
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(draw)
    })
    io.observe(cv)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [density, rise])
  return <canvas ref={ref} className={className} aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1, ...style }} />
}

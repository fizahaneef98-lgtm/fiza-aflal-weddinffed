import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { couple, event, venue, media } from '../config/wedding'
import GoldDust from './decor/GoldDust'
import CurtainGlitter from './decor/CurtainGlitter'
import ScriptName from './decor/ScriptName'
import './CoupleReveal.css'

const ease = [0.22, 1, 0.36, 1]

// how far the curtains travel: on wide screens they stop at the edge of the portrait stage
function useCurtainOpen() {
  const calc = () => {
    if (typeof window === 'undefined') return 86
    const w = window.innerWidth, h = window.innerHeight
    const stageW = w / h >= 9 / 15 ? (h * 9) / 16 : w
    const side = (w - stageW) / 2
    const curtainW = w * 0.51
    const visible = Math.max(curtainW * 0.14, side + 6)
    return Math.round((1 - visible / curtainW) * 100)
  }
  const [x, setX] = useState(calc)
  useEffect(() => {
    const on = () => setX(calc())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return x
}

function Curtain({ side, opened, openX }) {
  const isL = side === 'left'
  return (
    <motion.div
      className={`curtain curtain-${side}`}
      initial={false}
      animate={opened
        ? { x: isL ? `-${openX}%` : `${openX}%`, scaleX: 0.96, skewY: isL ? -0.6 : 0.6 }
        : { x: '0%', scaleX: 1, skewY: 0 }}
      transition={{ duration: 3.2, ease: [0.65, 0, 0.25, 1], delay: opened ? 0.25 : 0 }}
      style={{ transformOrigin: isL ? 'left top' : 'right top' }}
      aria-hidden="true"
    >
      <div className="curtain-fabric" />
      <div className="curtain-shade" />
      <div className="curtain-tieback" />
    </motion.div>
  )
}

export default function CoupleReveal({ opened }) {
  const openX = useCurtainOpen()
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90])

  const show = (delay) => ({
    initial: { opacity: 0, y: 18, filter: 'blur(8px)' },
    animate: opened ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 1.5, delay, ease },
  })
  const write = (delay) => ({
    initial: { clipPath: 'inset(-20% 100% -30% 0%)', opacity: 0 },
    animate: opened ? { clipPath: 'inset(-20% -5% -30% 0%)', opacity: 1 } : {},
    transition: { duration: 2.2, delay, ease: [0.45, 0, 0.2, 1] },
  })

  return (
    <section className="reveal" ref={sectionRef} aria-label="The couple">
      <div className="reveal-backdrop" style={{ backgroundImage: `url(${media.couplePhoto})` }} aria-hidden="true" />

      <motion.div className="reveal-stage" style={{ scale: stageScale, opacity: stageOpacity }}>
        <motion.img
          className="reveal-photo"
          src={media.couplePhoto}
          alt={`${couple.groom} and ${couple.bride}`}
          decoding="async"
          fetchpriority="high"
          initial={{ scale: 1.14 }}
          animate={opened ? { scale: 1 } : { scale: 1.14 }}
          transition={{ duration: 14, ease: [0.25, 0.1, 0.25, 1] }}
        />
        <div className="stage-grad" aria-hidden="true" />
        <motion.div className="light-beam" aria-hidden="true"
          initial={{ opacity: 0 }} animate={opened ? { opacity: [0, 0.9, 0.55] } : {}} transition={{ duration: 4, delay: 2 }} />
        <GoldDust density={0.00016} rise={0.12} style={{ zIndex: 3 }} />

        <motion.div className="reveal-text top" style={{ y: textY }}>
          <motion.p className="bismillah caps" {...show(1.6)}>
            In the name of Allah,<br />the Most Gracious, the Most Merciful
          </motion.p>
          <motion.p className="together" {...show(2.4)}>Together with their families</motion.p>
          <h2 className="names">
            <motion.span className="name script" {...write(2.8)}><ScriptName text={couple.groom} /></motion.span>
            <motion.span className="amp script" {...show(4.4)}>&amp;</motion.span>
            <motion.span className="name script" {...write(4.8)}>{couple.bride}</motion.span>
          </h2>
        </motion.div>

        <div className="reveal-text bottom">
          <motion.p className="request" {...show(6.6)}>
            Request the pleasure of your gracious presence and blessings as they celebrate their wedding.
          </motion.p>
          <motion.p className="when caps" {...show(7.4)}>{event.dateDots}</motion.p>
          <motion.p className="where" {...show(7.8)}>{venue.name}, {venue.city}</motion.p>
        </div>
      </motion.div>

      {/* velvet curtains + valance */}
      <Curtain side="left" opened={opened} openX={openX} />
      <Curtain side="right" opened={opened} openX={openX} />
      <CurtainGlitter opened={opened} />
      <motion.div className="curtain-seal" aria-hidden="true"
        initial={false} animate={opened ? { opacity: 0, scale: 1.4 } : { opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}>
        <span className="script"><ScriptName text={couple.short.groom[0]} /></span><i>&amp;</i><span className="script">{couple.short.bride[0]}</span>
      </motion.div>
      <div className="valance" aria-hidden="true"><div className="fringe" /></div>

      <motion.a href="#letter" className="scroll-cue" aria-label="Scroll to the invitation letter"
        initial={{ opacity: 0 }} animate={opened ? { opacity: 1 } : {}} transition={{ delay: 8.6, duration: 1.2 }}>
        <span className="caps">Open your invitation</span>
        <svg width="18" height="26" viewBox="0 0 18 26" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="1" y="1" width="16" height="24" rx="8" /><circle className="wheel" cx="9" cy="8" r="1.8" fill="currentColor" stroke="none" /></svg>
      </motion.a>
    </section>
  )
}

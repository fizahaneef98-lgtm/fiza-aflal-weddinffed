import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { couple, parents } from '../config/wedding'
import { Corners, Flourish } from './decor/Ornaments'
import Floaters from './decor/Floaters'
import ScriptName from './decor/ScriptName'
import './InvitationLetter.css'

const PETALS = [
  { kind: 'petal', count: 12, size: [12, 24], mode: 'fall', dur: [11, 19], opacity: 0.85 },
  { kind: 'flower', count: 3, size: [18, 28], mode: 'fall', dur: [16, 24], opacity: 0.7 },
]

function LaceDefs({ id }) {
  return (
    <defs>
      <pattern id={`${id}-lace`} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="26" height="26" fill="#5c0716" />
        <g fill="none" stroke="#9a1a30" strokeWidth="1">
          <circle cx="13" cy="13" r="6" />
          <path d="M13 3c3 3 3 7 0 10-3-3-3-7 0-10zM13 23c3-3 3-7 0-10-3 3-3 7 0 10zM3 13c3-3 7-3 10 0-3 3-7 3-10 0zM23 13c-3-3-7-3-10 0 3 3 7 3 10 0z" />
          <circle cx="0" cy="0" r="3" /><circle cx="26" cy="0" r="3" /><circle cx="0" cy="26" r="3" /><circle cx="26" cy="26" r="3" />
        </g>
        <circle cx="13" cy="13" r="1.6" fill="#b4283f" />
      </pattern>
      <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".45" />
      </linearGradient>
    </defs>
  )
}

const SCALLOP = { stroke: '#f3e6cf', strokeWidth: 7, strokeLinecap: 'round', strokeDasharray: '0 9', fill: 'none' }

export default function InvitationLetter() {
  const wrapRef = useRef(null)
  const cardRef = useRef(null)
  const inView = useInView(wrapRef, { amount: 0.45, once: true })
  const [open, setOpen] = useState(false)
  const [cardH, setCardH] = useState(560)

  useLayoutEffect(() => {
    const el = cardRef.current
    const ro = new ResizeObserver(() => setCardH(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || open) return
    const t = setTimeout(() => setOpen(true), 2200)
    return () => clearTimeout(t)
  }, [inView, open])

  const OVERLAP = 22
  const hiddenY = cardH - OVERLAP + 14

  return (
    <section id="letter" className="section letter-section" aria-label="Invitation letter">
      <div className="satin-bg" aria-hidden="true" />
      <Floaters layers={PETALS} seed={11} />

      <div className="letter-stage" ref={wrapRef}>
        <motion.div className="letter-prompt" animate={{ opacity: open ? 0 : 1, y: open ? -20 : 0 }} transition={{ duration: 0.8 }}>
          <span className="eyebrow">A letter for you</span>
          <p className="script gold-text">With love</p>
          <p className="prompt-sub italic">Tap the seal to open</p>
        </motion.div>

        <div className="letter-clip">
          <motion.article
            ref={cardRef}
            className="letter-card ivory-card"
            initial={false}
            animate={open
              ? { y: 0, rotateX: [10, 4, 0], scale: [0.94, 0.97, 1] }
              : { y: hiddenY, rotateX: 10, scale: 0.94 }}
            transition={{ duration: open ? 2.4 : 0, delay: open ? 0.9 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <Corners />
            <p className="letter-salute caps">Dear Family and Friends</p>
            <Flourish width={150} style={{ margin: '6px auto 14px', color: 'var(--gold-antique)' }} />
            <p className="letter-body">
              We have been waiting for this beautiful day, and it would mean so much to us to celebrate it with the people we hold closest.
            </p>
            <p className="letter-body">
              With the blessings of our families, we invite you to join us as we begin our journey together.
            </p>
            <div className="letter-names">
              <span className="script"><ScriptName text={couple.groom} /></span>
              <span className="amp script">&amp;</span>
              <span className="script">{couple.bride}</span>
            </div>
            <div className="letter-parents">
              <div>
                <p className="label caps">Parents of the Groom</p>
                {parents.groom.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="sep" aria-hidden="true" />
              <div>
                <p className="label caps">Parents of the Bride</p>
                {parents.bride.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          </motion.article>

          {/* envelope */}
          <div className="envelope" style={{ marginTop: -OVERLAP }} aria-hidden="true">
            <svg className="env-back" viewBox="0 0 320 190" preserveAspectRatio="none">
              <LaceDefs id="eb" />
              <rect x="0" y="0" width="320" height="190" rx="6" fill="url(#eb-lace)" />
              <rect x="0" y="0" width="320" height="190" rx="6" fill="url(#eb-shade)" />
            </svg>
            <motion.svg className="env-flap" viewBox="0 0 320 120" preserveAspectRatio="none"
              initial={false}
              animate={open ? { rotateX: 180, zIndex: [6, 6, 0] } : { rotateX: 0, zIndex: 6 }}
              transition={{ duration: open ? 1.1 : 0, ease: [0.6, 0, 0.3, 1], zIndex: { duration: open ? 1.1 : 0, times: [0, 0.5, 0.51] } }}>
              <LaceDefs id="ef" />
              <path d="M0 0H320L170 112Q160 119 150 112Z" fill="url(#ef-lace)" />
              <path d="M2 2L150 110Q160 117 170 110L318 2" {...SCALLOP} />
            </motion.svg>
            <svg className="env-pocket" viewBox="0 0 320 190" preserveAspectRatio="none">
              <LaceDefs id="ep" />
              <path d="M0 8L150 96Q160 102 170 96L320 8V184Q320 190 314 190H6Q0 190 0 184Z" fill="url(#ep-lace)" />
              <path d="M0 8L150 96Q160 102 170 96L320 8V190H0Z" fill="url(#ep-shade)" opacity=".7" />
              <path d="M3 10L150 95Q160 101 170 95L317 10" {...SCALLOP} />
            </svg>
          </div>
        </div>

        <motion.button className="wax-seal" onClick={() => setOpen(true)}
          animate={open ? { opacity: 0, scale: 0.6, y: 20 } : { opacity: 1, scale: [1, 1.05, 1] }}
          transition={open ? { duration: 0.6 } : { duration: 2.4, repeat: Infinity }}
          style={{ pointerEvents: open ? 'none' : 'auto' }}
          aria-label="Open the invitation letter">
          <span className="script"><ScriptName text={couple.short.groom[0]} /><i>&amp;</i>{couple.short.bride[0]}</span>
        </motion.button>
      </div>
    </section>
  )
}

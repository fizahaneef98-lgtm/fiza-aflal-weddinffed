import { motion } from 'framer-motion'
import { couple } from '../config/wedding'
import ringsPair from '../assets/decor/rings-pair.svg'
import GoldDust from './decor/GoldDust'
import Floaters from './decor/Floaters'
import Reveal from './decor/Reveal'
import ScriptName from './decor/ScriptName'
import './Closing.css'

const SPARK = [
  { kind: 'star', count: 14, size: [5, 13], mode: 'twinkle', dur: [2.5, 5], opacity: 1 },
  { kind: 'heart', count: 5, size: [8, 14], mode: 'up', dur: [14, 22], opacity: 0.55 },
]

export default function Closing() {
  return (
    <section className="section closing-section" aria-label="Closing">
      <div className="closing-glow" aria-hidden="true" />
      <GoldDust density={0.0002} rise={0.25} />
      <Floaters layers={SPARK} seed={99} />
      <div className="inner">
        <motion.div className="closing-rings"
          initial={{ opacity: 0, scale: 0.7, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
          <div className="rings-halo" aria-hidden="true" />
          <img src={ringsPair} alt="Two golden wedding rings" width="220" height="170" />
        </motion.div>
        <Reveal delay={0.2}><h2 className="closing-title caps gold-text">WE CAN’T WAIT TO CELEBRATE WITH YOU.</h2></Reveal>
        <Reveal delay={0.4}><p className="closing-sub italic">Thank you for being part of our beautiful beginning.</p></Reveal>
        <Reveal delay={0.6} className="closing-sign">
          <span className="italic">With love,</span>
          <span className="script gold-text"><ScriptName text={couple.short.groom} /> &amp; {couple.short.bride}</span>
        </Reveal>
        <Reveal delay={0.8}>
          <a className="back-top" href="#top">Back to the beginning ↑</a>
        </Reveal>
      </div>
    </section>
  )
}

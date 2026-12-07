import { motion } from 'framer-motion'
import Reveal from './decor/Reveal'
import Floaters from './decor/Floaters'
import './DressCode.css'

// bright, joyful shades: every colour is welcome
const COLOURS = ['#e0115f', '#ff4f8b', '#ff7a1a', '#ffc21a', '#ffe14d', '#3ccf6e', '#00b3a4', '#1e90ff', '#7b4dff', '#c13dd8']

const PETALS = [{ kind: 'petal', count: 6, size: [10, 18], mode: 'fall', dur: [14, 22], opacity: 0.6 }]

function Ribbon() {
  return (
    <svg className="ribbon" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="rib" x1="0" x2="1">
          <stop offset="0" stopColor="#d9b36a" stopOpacity="0" /><stop offset=".2" stopColor="#f6e2a8" /><stop offset=".5" stopColor="#b8862f" /><stop offset=".8" stopColor="#f6e2a8" /><stop offset="1" stopColor="#d9b36a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d="M0 80 C 120 10, 240 120, 400 60 S 680 10, 800 70" fill="none" stroke="url(#rib)" strokeWidth="2.2"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.6, ease: 'easeInOut' }} />
      <motion.path d="M0 88 C 130 22, 250 126, 400 70 S 690 22, 800 80" fill="none" stroke="url(#rib)" strokeWidth=".8" strokeOpacity=".7"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 3, delay: 0.3, ease: 'easeInOut' }} />
    </svg>
  )
}

export default function DressCode() {
  return (
    <section className="section dress-section" aria-label="Dress to celebrate">
      <Floaters layers={PETALS} seed={41} />
      <Ribbon />
      <div className="inner">
        <Reveal><span className="eyebrow dress-eyebrow">The style edit</span></Reveal>
        <Reveal delay={0.1}><h2 className="section-title dress-title">DRESS TO CELEBRATE</h2></Reveal>
        <Reveal delay={0.2}>
          <p className="dress-main script">Wear whatever color you want</p>
        </Reveal>
        <Reveal delay={0.25}>
          <p className="dress-bright caps">Preferably something bright</p>
        </Reveal>

        <div className="colour-row" aria-hidden="true">
          {COLOURS.map((c, i) => (
            <motion.span key={c} className="colour-dot" style={{ '--c': c }}
              initial={{ opacity: 0, y: 24, scale: 0.6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.07, ease: [0.22, 1, 0.36, 1] }} />
          ))}
        </div>

        <Reveal delay={0.3} className="dress-quote">
          <p className="italic">Come in the brightest, happiest colours you love. There is no strict dress code; your presence is what matters most to us.</p>
        </Reveal>
      </div>
    </section>
  )
}

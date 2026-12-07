import { motion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 28, className, style, as = 'div', amount = 0.3 }) {
  const M = motion[as]
  return (
    <M className={className} style={style}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </M>
  )
}

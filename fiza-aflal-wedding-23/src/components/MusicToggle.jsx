import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { isPlaying, onMusicChange, toggleMusic } from '../lib/music'

export default function MusicToggle() {
  const [playing, setPlaying] = useState(isPlaying())
  useEffect(() => onMusicChange(setPlaying), [])
  return (
    <motion.button
      className={`music-toggle ${playing ? 'playing' : ''}`}
      onClick={toggleMusic}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
      initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 0.6 }}
    >
      <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
      {!playing && <span className="mute-line" aria-hidden="true" />}
    </motion.button>
  )
}

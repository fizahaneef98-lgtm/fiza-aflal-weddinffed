import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { event, venue } from '../config/wedding'
import Floaters from './decor/Floaters'
import Reveal from './decor/Reveal'
import { Divider } from './decor/Ornaments'
import './WeddingDay.css'

const TARGET = new Date(event.isoStart).getTime()

function useCountdown() {
  const calc = () => {
    const diff = Math.max(0, TARGET - Date.now())
    return {
      done: diff === 0,
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

const RINGS = [
  { kind: 'ring', count: 4, size: [22, 34], mode: 'bob', dur: [6, 10], opacity: 0.85, edges: true },
  { kind: 'star', count: 10, size: [5, 11], mode: 'twinkle', dur: [2.5, 5], opacity: 1 },
]

function Unit({ value, label }) {
  const v = String(value).padStart(2, '0')
  return (
    <div className="cd-unit">
      <div className="cd-num" aria-hidden="true">
        <motion.span key={v} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45 }}>{v}</motion.span>
      </div>
      <div className="cd-label caps">{label}</div>
    </div>
  )
}

export default function WeddingDay() {
  const t = useCountdown()
  return (
    <section className="section wine day-section" aria-label="The wedding day">
      <div className="light-streak" style={{ top: '22%' }} aria-hidden="true" />
      <div className="light-streak" style={{ top: '68%', animationDelay: '-4s' }} aria-hidden="true" />
      <Floaters layers={RINGS} seed={5} />

      <div className="inner">
        <Reveal><span className="eyebrow">The celebration</span></Reveal>
        <Reveal delay={0.1}><h2 className="section-title">THE WEDDING DAY</h2></Reveal>

        <Reveal delay={0.2} className="day-editorial">
          <div className="de-side de-left">
            <span className="caps">{event.weekday}</span>
          </div>
          <div className="de-center">
            <span className="de-month caps">December</span>
            <span className="de-day gold-text">{event.day}</span>
            <span className="de-year caps">{event.year}</span>
          </div>
          <div className="de-side de-right">
            <span className="caps">{event.time}</span>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="day-line caps">{event.weekday.toUpperCase()} · {event.dateLong.toUpperCase()}</p>
          <Divider icon="rings" />
          <p className="day-venue caps">{venue.name.toUpperCase()}</p>
          <p className="day-city caps">{venue.city.toUpperCase()}, KERALA</p>
        </Reveal>

        <Reveal delay={0.3} className="countdown-wrap">
          {t.done ? (
            <p className="cd-done script gold-text">Today we celebrate!</p>
          ) : (
            <>
              <p className="cd-title italic">Counting every moment until we say “forever”</p>
              <div className="countdown" role="timer" aria-live="off"
                aria-label={`${t.days} days, ${t.hours} hours, ${t.minutes} minutes and ${t.seconds} seconds to go`}>
                <Unit value={t.days} label="Days" />
                <span className="cd-colon" aria-hidden="true">:</span>
                <Unit value={t.hours} label="Hours" />
                <span className="cd-colon" aria-hidden="true">:</span>
                <Unit value={t.minutes} label="Minutes" />
                <span className="cd-colon" aria-hidden="true">:</span>
                <Unit value={t.seconds} label="Seconds" />
              </div>
            </>
          )}
        </Reveal>
      </div>
    </section>
  )
}

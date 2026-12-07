import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { couple, event } from '../config/wedding'
import { googleCalendarUrl, icsUrl } from '../lib/calendar'
import Floaters from './decor/Floaters'
import GoldDust from './decor/GoldDust'
import Reveal from './decor/Reveal'
import './SaveTheDate.css'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const PAGES = [8, 9, 10, 11] // Sep → Dec 2026

const PEARLS = [
  { kind: 'pearl', count: 9, size: [8, 16], mode: 'bob', dur: [5, 9], opacity: 0.9 },
  { kind: 'star', count: 8, size: [6, 12], mode: 'twinkle', dur: [2.5, 5], opacity: 1 },
]

function monthGrid(year, m) {
  const first = new Date(year, m, 1).getDay()
  const days = new Date(year, m + 1, 0).getDate()
  const cells = Array(first).fill(null)
  for (let d = 1; d <= days; d++) cells.push(d)
  while (cells.length % 7) cells.push(null)
  return cells
}

function Page({ m, highlight, flipping }) {
  const cells = monthGrid(event.year, m)
  return (
    <div className="cal-page">
      <div className="cal-month">{MONTHS[m]}</div>
      <div className="cal-year caps">{event.year}</div>
      <div className="cal-grid" role="grid" aria-label={`${MONTHS[m]} ${event.year}`}>
        {WEEK.map((w, i) => <span key={`w${i}`} className="cal-wd" aria-hidden="true">{w}</span>)}
        {cells.map((d, i) => {
          const isDay = highlight && d === event.day
          return (
            <span key={i} className={`cal-day ${isDay ? 'is-day' : ''}`} role="gridcell" aria-label={isDay ? `${d} ${MONTHS[m]} — our wedding day` : undefined}>
              {d || ''}
              {isDay && !flipping && (
                <>
                  <svg className="day-ring" viewBox="0 0 44 44" aria-hidden="true">
                    <motion.circle cx="22" cy="22" r="18.5" fill="none" stroke="url(#ringGold)" strokeWidth="1.6"
                      initial={{ pathLength: 0, rotate: -90 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.4, ease: 'easeInOut' }} />
                    <motion.circle cx="22" cy="22" r="21" fill="none" stroke="url(#ringGold)" strokeWidth=".6" strokeDasharray="1 3"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} />
                  </svg>
                  <motion.svg className="day-heart" viewBox="0 0 26 26" initial={{ scale: 0, y: 4 }} animate={{ scale: 1, y: 0 }} transition={{ delay: 1.8, type: 'spring' }} aria-hidden="true">
                    <path d="M13 22S3.5 16 3.5 9.6C3.5 6.5 5.8 4.6 8.3 4.6c2 0 3.6 1.2 4.7 3 1.1-1.8 2.7-3 4.7-3 2.5 0 4.8 1.9 4.8 5 0 6.4-9.5 12.4-9.5 12.4z" fill="#b8862f" />
                  </motion.svg>
                </>
              )}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function PearlStrand() {
  const pts = []
  for (let i = 0; i <= 26; i++) {
    const t = i / 26
    // a hanging loop
    const x = 14 + Math.sin(t * Math.PI * 2) * 9 * t
    const y = 4 + t * 150 + Math.sin(t * Math.PI) * 6
    pts.push([x, y])
  }
  return (
    <svg className="pearl-strand" viewBox="0 0 40 170" aria-hidden="true">
      <defs>
        <radialGradient id="pg" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#f6efe3" /><stop offset="1" stopColor="#c9b498" /></radialGradient>
      </defs>
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 26 ? 4.5 : 3} fill="url(#pg)" />)}
    </svg>
  )
}

export default function SaveTheDate() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.5, once: true })
  const [idx, setIdx] = useState(0)
  const last = PAGES.length - 1

  useEffect(() => {
    if (!inView || idx >= last) return
    const t = setTimeout(() => setIdx((i) => i + 1), idx === 0 ? 900 : 800)
    return () => clearTimeout(t)
  }, [inView, idx, last])

  const replay = () => { if (idx === last) setIdx(0) }

  return (
    <section className="section velvet std-section" aria-label="Save the date">
      <GoldDust density={0.00008} rise={0.1} />
      <Floaters layers={PEARLS} seed={23} />
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs><linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e2a8" /><stop offset=".5" stopColor="#b8862f" /><stop offset="1" stopColor="#e9c97c" /></linearGradient></defs>
      </svg>

      <div className="inner">
        <Reveal><span className="eyebrow">Mark your calendar</span></Reveal>
        <Reveal delay={0.1}><h2 className="section-title gold-text">SAVE THE DATE</h2></Reveal>
        <Reveal delay={0.2}><p className="section-sub">Turn the pages to our special day</p></Reveal>

        <Reveal delay={0.3} className="cal-wrap">
          <div className="calendar" ref={ref} onClick={replay}>
            <div className="cal-head caps">{couple.monogram}</div>
            <div className="cal-rings" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>
            <div className="cal-stack">
              {/* the December page waits underneath */}
              <Page m={PAGES[last]} highlight flipping={idx !== last} />
              <AnimatePresence initial={false}>
                {idx < last && PAGES.slice(idx, last).reverse().map((m) => (
                  <motion.div key={m} className="cal-sheet"
                    exit={{ rotateX: 115, opacity: 0, transition: { duration: 0.75, ease: [0.55, 0, 0.35, 1] } }}>
                    <Page m={m} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <PearlStrand />
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="std-date">
            <span className="script gold-text">{event.weekday}</span>
            <span className="caps">{event.dateLong}</span>
            <span className="italic">{event.time} · Indian Standard Time</span>
          </p>
        </Reveal>
        <Reveal delay={0.3} className="btn-row">
          <a className="btn-gold" href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>
          <a className="btn-ghost" href={icsUrl} download="Aflal-Fiza-Wedding.ics">Apple / Outlook</a>
        </Reveal>
      </div>
    </section>
  )
}

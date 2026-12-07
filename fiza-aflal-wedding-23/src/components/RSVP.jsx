import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { couple, event, rsvp } from '../config/wedding'
import Floaters from './decor/Floaters'
import Reveal from './decor/Reveal'
import { Corners, Divider } from './decor/Ornaments'
import './RSVP.css'

const HEARTS = [
  { kind: 'heart', count: 9, size: [10, 20], mode: 'up', dur: [12, 20], opacity: 0.7 },
  { kind: 'star', count: 8, size: [5, 10], mode: 'twinkle', dur: [2.5, 5], opacity: 1 },
]

function RSVPForm({ onClose }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | setup
  const [attending, setAttending] = useState('yes')
  const [errorMsg, setErrorMsg] = useState('')
  const firstRef = useRef(null)

  useEffect(() => { setTimeout(() => firstRef.current?.focus({ preventScroll: true }), 350) }, [])

  async function submit(e) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('_honey')) return
    const name = String(f.get('name') || '').trim()
    if (!name) { setErrorMsg('Please tell us your name.'); return }
    setErrorMsg('')
    setStatus('sending')
    const yes = attending === 'yes'
    const payload = {
      'Guest name': name,
      'Attendance': yes ? 'Joyfully accepts' : 'Regretfully declines',
      'Number of attendees': yes ? String(f.get('guests')) : '0',
      'Message': String(f.get('message') || '').trim() || '—',
      _subject: `${rsvp.subject}: ${name} (${yes ? 'Attending' : 'Not attending'})`,
      _template: 'table',
      _captcha: 'false',
    }
    try {
      const res = await fetch(rsvp.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => ({}))
      const ok = res.ok && (data.success === true || data.success === 'true')
      if (ok) setStatus('sent')
      else if (/activat/i.test(data.message || '')) setStatus('setup')
      else throw new Error(data.message || `HTTP ${res.status}`)
    } catch (err) {
      console.warn('RSVP failed', err)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rsvp-thanks">
        <svg viewBox="0 0 26 26" className="thanks-heart" aria-hidden="true"><path d="M13 22S3.5 16 3.5 9.6C3.5 6.5 5.8 4.6 8.3 4.6c2 0 3.6 1.2 4.7 3 1.1-1.8 2.7-3 4.7-3 2.5 0 4.8 1.9 4.8 5 0 6.4-9.5 12.4-9.5 12.4z" fill="#b8862f" /></svg>
        <p className="script">Thank you</p>
        <p>Your reply has been sent to {couple.short.groom} &amp; {couple.short.bride}.</p>
        <button className="btn-gold" onClick={onClose}>Back to the invitation</button>
      </div>
    )
  }

  return (
    <form className="rsvp-form" onSubmit={submit} noValidate>
      <p className="form-kicker caps">Kindly reply</p>
      <h3 className="script">Will you join us?</h3>
      <p className="form-meta italic">{event.dateLong} · {event.time}</p>

      <label className="field">
        <span className="caps">Guest name</span>
        <input ref={firstRef} name="name" type="text" autoComplete="name" placeholder="Your full name" required maxLength={80} />
      </label>

      <fieldset className="field attend">
        <legend className="caps">Attendance</legend>
        <div className="attend-opts">
          <label className={attending === 'yes' ? 'on' : ''}>
            <input type="radio" name="attending" value="yes" checked={attending === 'yes'} onChange={() => setAttending('yes')} />
            Joyfully accepts
          </label>
          <label className={attending === 'no' ? 'on' : ''}>
            <input type="radio" name="attending" value="no" checked={attending === 'no'} onChange={() => setAttending('no')} />
            Regretfully declines
          </label>
        </div>
      </fieldset>

      {attending === 'yes' && (
        <label className="field">
          <span className="caps">Number of attendees</span>
          <select name="guests" defaultValue="1">
            {Array.from({ length: rsvp.maxGuests }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'guest' : 'guests'}</option>)}
          </select>
        </label>
      )}

      <label className="field">
        <span className="caps">Message for the couple <em>(optional)</em></span>
        <textarea name="message" rows={2} maxLength={600} placeholder="Your wishes and blessings…" />
      </label>

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />

      {errorMsg && <p className="form-error" role="alert">{errorMsg}</p>}
      {status === 'error' && <p className="form-error" role="alert">We couldn’t send your reply just now. Please check your connection and try again.</p>}
      {status === 'setup' && <p className="form-error" role="alert">The couple’s RSVP inbox is still being set up. Please try again a little later.</p>}

      <button className="btn-gold submit" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send my reply'}
      </button>
    </form>
  )
}

export default function RSVP() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  return (
    <section className="section velvet rsvp-section" aria-label="RSVP">
      <Floaters layers={HEARTS} seed={77} />
      <div className="inner">
        <Reveal><span className="eyebrow">RSVP</span></Reveal>
        <Reveal delay={0.1}><h2 className="section-title rsvp-title gold-text">WE WOULD LOVE TO CELEBRATE WITH YOU</h2></Reveal>
        <Reveal delay={0.2}><Divider icon="heart" /></Reveal>
        <Reveal delay={0.25}><p className="section-sub rsvp-msg">Your presence and blessings would make our special day even more meaningful.</p></Reveal>
        <Reveal delay={0.35}>
          <button className="btn-gold rsvp-btn" onClick={() => setOpen(true)}>Reply to the invitation</button>
        </Reveal>
      </div>

      {createPortal(<AnimatePresence>
        {open && (
          <motion.div className="rsvp-overlay" onClick={() => setOpen(false)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="rsvp-sheet ivory-card" role="dialog" aria-modal="true" aria-label="Reply to the invitation"
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 80, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <Corners />
              <button className="rsvp-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
              <RSVPForm onClose={() => setOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}
    </section>
  )
}

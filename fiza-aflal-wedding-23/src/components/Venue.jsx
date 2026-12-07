import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { event, venue } from '../config/wedding'
import Floaters from './decor/Floaters'
import Reveal from './decor/Reveal'
import { Corners, Divider } from './decor/Ornaments'
import './Venue.css'

const STARS = [{ kind: 'star', count: 12, size: [5, 12], mode: 'twinkle', dur: [2.5, 5.5], opacity: 1 }]

function VenueQR() {
  const ref = useRef(null)
  const [png, setPng] = useState('')
  useEffect(() => {
    // Real, scannable QR generated from the venue link (error-correction H, 4-module quiet zone)
    const opts = { errorCorrectionLevel: 'H', margin: 4, width: 720, color: { dark: '#3a0510', light: '#fbf6ea' } }
    QRCode.toCanvas(ref.current, venue.placeUrl, opts).catch(() => {})
    QRCode.toDataURL(venue.placeUrl, opts).then(setPng).catch(() => {})
  }, [])
  return (
    <div className="qr-card ivory-card">
      <Corners />
      <p className="qr-title caps">Scan to find our venue</p>
      <div className="qr-frame">
        <canvas ref={ref} className="qr-canvas" role="img" aria-label={`QR code that opens ${venue.name} in Google Maps`} />
        <div className="qr-badge" aria-hidden="true">
          <svg viewBox="0 0 26 26" fill="none" stroke="#b08a43" strokeWidth="1.5"><circle cx="10" cy="14" r="6" /><circle cx="16" cy="14" r="6" /></svg>
        </div>
      </div>
      <p className="qr-note italic">Point your phone camera at the code</p>
      {png && <a className="qr-save" href={png} download="Lotus-Convention-Center-QR.png">Save QR image</a>}
    </div>
  )
}

export default function Venue() {
  return (
    <section className="section velvet venue-section" aria-label="Venue">
      <Floaters layers={STARS} seed={31} />
      <div className="inner">
        <Reveal><span className="eyebrow">Where we celebrate</span></Reveal>
        <Reveal delay={0.1}><h2 className="section-title gold-text">THE VENUE</h2></Reveal>

        <Reveal delay={0.15} className="venue-card ivory-card">
          <Corners />
          <svg className="venue-lotus" viewBox="0 0 80 44" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
            <path d="M40 40C30 30 30 14 40 4c10 10 10 26 0 36z" />
            <path d="M40 40c-8-4-18-10-20-24 10 0 17 8 20 24zM40 40c8-4 18-10 20-24-10 0-17 8-20 24z" />
            <path d="M40 40C30 40 12 36 4 26c12-4 26 4 36 14zM40 40c10 0 28-4 36-14-12-4-26 4-36 14z" strokeOpacity=".7" />
          </svg>
          <h3 className="venue-name caps">{venue.name}</h3>
          <p className="venue-city italic">{venue.city}, Kerala</p>
          <Divider style={{ color: 'var(--gold-antique)', margin: '14px auto' }} />
          <p className="venue-when caps">{event.dateLong}</p>
          <p className="venue-time caps">{event.time}</p>
        </Reveal>

        <div className="venue-grid">
          <Reveal delay={0.1} className="map-frame">
            <div className="map-placeholder" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
              <span className="caps">{venue.name}</span>
              <span className="italic">{venue.city}, Kerala</span>
            </div>
            <iframe
              title={`Map showing ${venue.name}, ${venue.city}`}
              src={venue.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="map-open" href={venue.placeUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
          </Reveal>
          <Reveal delay={0.2}><VenueQR /></Reveal>
        </div>

        <Reveal delay={0.2}>
          <a className="btn-gold directions-btn" href={venue.directionsUrl} target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
            GET DIRECTIONS
          </a>
        </Reveal>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────
//  ALL WEDDING DETAILS LIVE HERE. Edit this one file to change
//  any name, date, venue link or the RSVP e-mail.
// ─────────────────────────────────────────────────────────────

export const couple = {
  bride: 'Fiza Haneef TP',
  groom: 'Mohammed Aflal P',
  short: { bride: 'Fiza', groom: 'Aflal' },
  monogram: 'A & F',
}

export const parents = {
  bride: ['Abu Haneefa TP', 'Shoukeela PP'],
  groom: ['Ali Musliyar', 'Asmathunisa'],
}

// 23 December 2026, 11:00 AM Indian Standard Time (UTC+05:30)
export const event = {
  isoStart: '2026-12-23T11:00:00+05:30',
  year: 2026,
  monthIndex: 11, // December (0-based)
  day: 23,
  dateLong: '23 December 2026',
  dateDots: '23 · 12 · 2026',
  weekday: 'Wednesday',
  time: '11:00 AM',
  timezoneLabel: 'IST',
}

// Pin taken from the Google Maps link supplied by the couple:
// "Lotus Wedding & Banquet Hall, Railway Station Rd, Pallithazhe, Lotus Rd,
//  Thalassery, Kerala 670104"  →  11.7548125, 75.4938125
const LAT = 11.7548125
const LNG = 75.4938125

export const venue = {
  name: 'Lotus Convention Center',
  city: 'Thalassery',
  region: 'Kerala, India',
  lat: LAT,
  lng: LNG,
  // Opens the venue pin (used for the QR code)
  placeUrl: `https://www.google.com/maps/search/?api=1&query=${LAT}%2C${LNG}`,
  // Opens turn-by-turn directions from the guest's own location
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${LAT}%2C${LNG}`,
  // Key-less Google Maps embed
  embedUrl: `https://maps.google.com/maps?q=${LAT},${LNG}&z=16&hl=en&output=embed`,
}

// RSVP replies are e-mailed through FormSubmit (https://formsubmit.co).
// The very first submission sends an "Activate Form" e-mail to this address –
// click it once and every reply after that arrives in the inbox.
export const rsvp = {
  email: 'fizahaneef98@gmail.com',
  endpoint: 'https://formsubmit.co/ajax/fizahaneef98@gmail.com',
  subject: 'Wedding RSVP – Aflal & Fiza',
  maxGuests: 10,
}

export const media = {
  couplePhoto: '/media/couple-photo.jpg',
  music: '/audio/wedding-waltz.mp3',
}

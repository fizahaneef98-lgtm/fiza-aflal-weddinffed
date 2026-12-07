// Generates public/wedding.ics — run: node scripts/make-ics.mjs
import fs from 'fs'
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
const dir = 'https://www.google.com/maps/dir/?api=1&destination=11.7548125%2C75.4938125'
const L = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Aflal and Fiza//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  'BEGIN:VEVENT', 'UID:fiza-aflal-wedding-20261223@invitation', 'DTSTAMP:20261207T000000Z',
  'DTSTART:20261223T053000Z', 'DTEND:20261223T053000Z', // 11:00 AM IST
  'SUMMARY:' + esc('Wedding of Mohammed Aflal P & Fiza Haneef TP'),
  'LOCATION:' + esc('Lotus Convention Center, Thalassery, Kerala, India'),
  'GEO:11.7548125;75.4938125',
  'DESCRIPTION:' + esc(`Together with their families, Mohammed Aflal P & Fiza Haneef TP request the pleasure of your presence.\n23 December 2026 · 11:00 AM (IST)\nDirections: ${dir}`),
  'URL:' + dir,
  'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Aflal & Fiza wedding tomorrow', 'TRIGGER:-P1D', 'END:VALARM',
  'END:VEVENT', 'END:VCALENDAR',
]
const fold = (l) => { let o = ''; while (Buffer.byteLength(l) > 74) { let i = 74; while (Buffer.byteLength(l.slice(0, i)) > 74) i--; o += l.slice(0, i) + '\r\n '; l = l.slice(i) } return o + l }
fs.writeFileSync('public/wedding.ics', L.map(fold).join('\r\n') + '\r\n')
console.log('wrote public/wedding.ics')

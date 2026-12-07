import { couple, event, venue } from '../config/wedding'

// 11:00 IST = 05:30 UTC. No end time was specified, so the entry is a
// point-in-time event (start = end) rather than inventing a duration.
const START_UTC = '20261223T053000Z'
const END_UTC = '20261223T053000Z'

const title = `Wedding of ${couple.groom} & ${couple.bride}`
const location = `${venue.name}, ${venue.city}, ${venue.region}`
const details = `Together with their families, ${couple.groom} & ${couple.bride} request the pleasure of your presence.\n${event.dateLong} · ${event.time} (IST)\nDirections: ${venue.directionsUrl}`

export function googleCalendarUrl() {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${START_UTC}/${END_UTC}`,
    ctz: 'Asia/Kolkata',
    location,
    details,
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

// Static .ics lives in /public/wedding.ics (works best inside WhatsApp / iOS)
export const icsUrl = '/wedding.ics'

import { formatCardText } from './config.js'

function eventDetails(config) {
  const date = config.date.countdownAt.slice(0, 10)
  const [year, month, day] = date.split('-').map(Number)
  if (!year || !month || !day) throw new Error('Invalid date.countdownAt in card config')
  const nextDate = new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10)
  const values = config.people
  return {
    start: date.replaceAll('-', ''),
    end: nextDate.replaceAll('-', ''),
    title: formatCardText(config.calendar.eventTitle, values),
    description: formatCardText(config.calendar.eventDescription, values),
    location: formatCardText(config.calendar.eventLocation, values),
  }
}

export function googleCalendarUrl(config) {
  const event = eventDetails(config)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.start}/${event.end}`,
    details: event.description,
    location: event.location,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

function escapeIcs(value) {
  return value.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')
}

function foldIcsLine(line) {
  const lines = []
  let current = ''
  const encoder = new TextEncoder()
  for (const character of line) {
    if (encoder.encode(current + character).length > 75) {
      lines.push(current)
      current = ' ' + character
    } else current += character
  }
  lines.push(current)
  return lines.join('\r\n')
}

export function calendarIcs(config) {
  const event = eventDetails(config)
  const timestamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//InvitedCard//Christmas Date//ZH-TW',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:christmas-date-${event.start}@invitedcard`,
    `DTSTAMP:${timestamp}`,
    `DTSTART;VALUE=DATE:${event.start}`,
    `DTEND;VALUE=DATE:${event.end}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `DESCRIPTION:${escapeIcs(event.description)}`,
    `LOCATION:${escapeIcs(event.location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.map(foldIcsLine).join('\r\n') + '\r\n'
}

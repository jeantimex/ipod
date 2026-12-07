import type { Menu } from './display'

const regions = {
  Africa: ['Africa/Cairo', 'Africa/Johannesburg'],
  Americas: ['America/Chicago', 'America/New_York', 'America/Los_Angeles', 'America/Toronto'],
  Asia: ['Asia/Hong_Kong', 'Asia/Kolkata', 'Asia/Shanghai', 'Asia/Tokyo'],
  Europe: ['Europe/Berlin', 'Europe/London', 'Europe/Paris'],
  Pacific: ['Pacific/Auckland', 'Australia/Sydney'],
}
const sanJose = 'America/Los_Angeles'
const label = (zone: string) =>
  zone === sanJose ? 'San Jose' : zone.split('/')[1].replaceAll('_', ' ')
const key = 'ipod.worldClocks'

export function makeClockMenu() {
  const supported = new Set(Object.values(regions).flat())
  let zones = [sanJose, 'Australia/Sydney', 'Asia/Tokyo']
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (Array.isArray(saved)) zones = saved.filter((zone) => supported.has(zone))
  } catch {
    /* Storage is optional in private browsing. */
  }
  const clock: Menu = { name: 'Clock' }

  function save(index: number) {
    try {
      localStorage.setItem(key, JSON.stringify(zones))
    } catch {
      /* Keep this session's clocks. */
    }
    rebuild()
    return index
  }
  function picker(name: string, replace?: number): Menu {
    return {
      name,
      heading: 'Region',
      children: Object.entries(regions).map(([region, cities]) => ({
        name: region,
        heading: 'City',
        children: [...cities]
          .sort((a, b) => label(a).localeCompare(label(b)))
          .map((zone) => ({
            name: label(zone),
            clockAction() {
              const index = replace ?? zones.length
              zones[index] = zone
              return save(index)
            },
          })),
      })),
    }
  }
  function rebuild() {
    clock.children = zones.map((zone, index) => ({
      name: label(zone),
      zone,
      children: [
        picker('Change City', index),
        {
          name: 'Delete This Clock',
          clockAction() {
            zones.splice(index, 1)
            return save(Math.min(index, zones.length))
          },
        },
      ],
    }))
    clock.children.push(picker('New Clock'))
  }
  rebuild()
  return clock
}

const formatters = new Map<string, Intl.DateTimeFormat>()

// Twelve separate arcs keep the placeholder aligned with the twelve hour marks
// at every LCD scale.
function clockFace(hourAngle: number, minuteAngle: number, night: boolean, placeholder = false) {
  const face = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  face.setAttribute('class', 'lcd-clock-face')
  face.setAttribute('viewBox', '0 0 100 100')
  face.setAttribute('width', '88')
  face.setAttribute('height', '88')
  face.setAttribute('aria-hidden', 'true')
  const ink = placeholder ? '#adb1b5' : night ? '#f3f4f5' : '#333638'
  const mark = placeholder
    ? '<path d="M45.3 3.25 A47 47 0 0 1 54.7 3.25" fill="none" stroke-width="5.5"/>'
    : '<path d="M50 2.5v5.5" fill="none" stroke-width="2.4"/>'
  const marks = Array.from(
    { length: 12 },
    (_, i) => `<g transform="rotate(${i * 30} 50 50)">${mark}</g>`,
  ).join('')
  face.innerHTML = `
    ${placeholder ? '' : `<circle cx="50" cy="50" r="49" fill="${night ? '#22272d' : '#f5f5f1'}" stroke="#989fa5"/>`}
    <g stroke="${ink}">${marks}</g>
    <g fill="${ink}">
      <rect transform="rotate(${hourAngle} 50 50)" x="46.6" y="22.7" width="6.8" height="27.3" rx="3.4"/>
      <rect transform="rotate(${minuteAngle} 50 50)" x="47.7" y="11.4" width="4.6" height="38.6" rx="2.3"/>
    </g>`
  return face
}

export function drawClockRow(row: HTMLElement, item: Menu, now: Date, hour24 = false) {
  const zone = item.zone
  if (!zone) {
    row.replaceChildren(clockFace(46, 314, false, true), item.name)
    return
  }
  let formatter = formatters.get(zone)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    formatters.set(zone, formatter)
  }
  const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]))
  const hour = (Number(parts.hour) % 12) + (parts.dayPeriod === 'PM' ? 12 : 0)
  const minute = Number(parts.minute)
  row.replaceChildren(clockFace(hour * 30 + minute / 2, minute * 6, hour < 6 || hour >= 18))
  const city = document.createElement('span')
  const time = hour24
    ? `${String(hour).padStart(2, '0')}:${parts.minute}`
    : `${parts.hour}:${parts.minute} ${parts.dayPeriod}`
  city.textContent = `${time}\n${item.name}`
  const date = document.createElement('span')
  date.className = 'lcd-clock-date'
  date.textContent = `${parts.weekday}\n${parts.month} ${parts.day} ${parts.year}`
  row.append(city, date)
}

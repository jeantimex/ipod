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

interface Alarm {
  enabled: boolean
  hour: number
  minute: number
  sound: string
  lastDay: string
}

function newAlarm(): Alarm {
  return { enabled: false, hour: 7, minute: 0, sound: 'Beep', lastDay: '' }
}

export function makeClockMenu(
  sounds: string[],
  hour24: () => boolean,
  onScheduleChange: () => void,
  sleepMenu: Menu,
) {
  const supported = new Set(Object.values(regions).flat())
  let clocks = [sanJose, 'Australia/Sydney', 'Asia/Tokyo'].map((zone) => ({
    zone,
    alarm: newAlarm(),
  }))
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (Array.isArray(saved))
      clocks = saved.flatMap((item) => {
        // Earlier versions persisted only the city names.
        const zone = typeof item === 'string' ? item : item?.zone
        if (!supported.has(zone)) return []
        const alarm = newAlarm(),
          stored = item?.alarm
        if (stored) {
          alarm.enabled = stored.enabled === true
          if (Number.isInteger(stored.hour) && stored.hour >= 0 && stored.hour < 24)
            alarm.hour = stored.hour
          if (Number.isInteger(stored.minute) && stored.minute >= 0 && stored.minute < 60)
            alarm.minute = stored.minute
          if (sounds.includes(stored.sound)) alarm.sound = stored.sound
          if (typeof stored.lastDay === 'string') alarm.lastDay = stored.lastDay
        }
        return [{ zone, alarm }]
      })
  } catch {
    /* Storage is optional in private browsing. */
  }
  const clock: Menu = { name: 'Clock' }
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(clocks))
    } catch {
      /* Keep this session's clocks. */
    }
  }
  function save(index: number) {
    persist()
    rebuild()
    return index
  }
  function alarmMenu(alarm: Alarm): Menu {
    const hourLabel = (hour: number) =>
      hour24() ? String(hour).padStart(2, '0') : String(hour % 12 || 12)
    const period = (hour: number) => (hour24() ? '' : hour < 12 ? ' AM' : ' PM')
    const minutes = (n: number) => String(n).padStart(2, '0')
    function picker(
      name: string,
      choices: () => string[],
      index: () => number,
      set: (i: number) => void,
    ): Menu {
      const menu: Menu = {
        name,
        value: () => choices()[index()],
        children: [],
        initialIndex: index,
        prepare() {
          menu.children = choices().map((name, i) => ({
            name,
            action() {
              const changedTime = menu.name !== 'Sound' && index() !== i
              set(i)
              if (changedTime) alarm.lastDay = ''
              persist()
              if (changedTime) onScheduleChange()
              return 'back'
            },
          }))
        },
      }
      return menu
    }
    return {
      name: 'Alarm Clock',
      children: [
        {
          name: 'Alarm',
          value: () => (alarm.enabled ? 'On' : 'Off'),
          action() {
            alarm.enabled = !alarm.enabled
            alarm.lastDay = ''
            persist()
            onScheduleChange()
            return 'stay'
          },
        },
        {
          name: 'Time',
          value: () => hourLabel(alarm.hour) + ':' + minutes(alarm.minute) + period(alarm.hour),
          children: [
            picker(
              'Hour',
              () => Array.from({ length: 24 }, (_, i) => hourLabel(i) + period(i)),
              () => alarm.hour,
              (i) => (alarm.hour = i),
            ),
            picker(
              'Minute',
              () => Array.from({ length: 60 }, (_, i) => minutes(i)),
              () => alarm.minute,
              (i) => (alarm.minute = i),
            ),
          ],
        },
        picker(
          'Sound',
          () => sounds,
          () => sounds.indexOf(alarm.sound),
          (i) => (alarm.sound = sounds[i]),
        ),
      ],
    }
  }
  const alarmFormats = new Map<string, Intl.DateTimeFormat>()
  function checkAlarms(now: Date, ring: (city: string, sound: string) => void) {
    for (const { zone, alarm } of clocks) {
      if (!alarm.enabled) continue
      let format = alarmFormats.get(zone)
      if (!format) {
        format = new Intl.DateTimeFormat('en-US', {
          timeZone: zone,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        })
        alarmFormats.set(zone, format)
      }
      const parts = Object.fromEntries(format.formatToParts(now).map((p) => [p.type, p.value]))
      const day = [parts.year, parts.month, parts.day].join('-')
      if (
        Number(parts.hour) !== alarm.hour ||
        Number(parts.minute) !== alarm.minute ||
        alarm.lastDay === day
      )
        continue
      // The local date also prevents a second alarm during the autumn DST overlap.
      alarm.lastDay = day
      persist()
      ring(label(zone), alarm.sound)
    }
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
              const index = replace ?? clocks.length
              if (replace === undefined) clocks.push({ zone, alarm: newAlarm() })
              else if (zone !== clocks[index].zone) {
                clocks[index].zone = zone
                clocks[index].alarm.lastDay = ''
              }
              const selected = save(index)
              onScheduleChange()
              return selected
            },
          })),
      })),
    }
  }
  function rebuild() {
    clock.children = clocks.map(({ zone, alarm }, index) => ({
      name: label(zone),
      zone,
      alarmEnabled: () => alarm.enabled,
      children: [
        alarmMenu(alarm),
        sleepMenu,
        picker('Change City', index),
        {
          name: 'Delete This Clock',
          clockAction() {
            clocks.splice(index, 1)
            return save(Math.min(index, clocks.length))
          },
        },
      ],
    }))
    clock.children.push(picker('New Clock'))
  }
  rebuild()
  return { clock, checkAlarms }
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

export function drawClockRow(
  row: HTMLElement,
  item: Menu,
  now: Date,
  hour24 = false,
  translate: (text: string) => string = (text) => text,
  locale = 'en',
) {
  const zone = item.zone
  if (!zone) {
    row.replaceChildren(clockFace(46, 314, false, true), item.name)
    return
  }
  const formatterKey = locale + ':' + zone
  let formatter = formatters.get(formatterKey)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, {
      timeZone: zone,
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    formatters.set(formatterKey, formatter)
  }
  const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]))
  const hour = (Number(parts.hour) % 12) + (parts.dayPeriod === 'PM' ? 12 : 0)
  const minute = Number(parts.minute)
  row.replaceChildren(clockFace(hour * 30 + minute / 2, minute * 6, hour < 6 || hour >= 18))
  const city = document.createElement('span')
  const time = hour24
    ? `${String(hour).padStart(2, '0')}:${parts.minute}`
    : `${parts.hour}:${parts.minute} ${parts.dayPeriod}`
  city.textContent = `${time}\n${translate(item.name)}`
  const date = document.createElement('span')
  date.className = 'lcd-clock-date'
  date.textContent = `${parts.weekday}\n${parts.month} ${parts.day} ${parts.year}`
  row.append(city)
  if (item.alarmEnabled?.()) {
    const bell = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    bell.setAttribute('viewBox', '0 0 24 24')
    bell.setAttribute('width', '24')
    bell.setAttribute('height', '24')
    bell.setAttribute('aria-label', 'Alarm on')
    bell.innerHTML =
      '<path fill="currentColor" d="M10 3a2 2 0 014 0c3 .9 5 3.5 5 7v4l2 3v1H3v-1l2-3v-4c0-3.5 2-6.1 5-7zm-1 17h6a3 3 0 01-6 0z"/>'
    row.append(bell)
  }
  row.append(date)
}

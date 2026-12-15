import type { Menu } from './display'
import type { Settings } from './settings'
import continents from '../assets/continents.svg?raw'

type Canvas = CanvasRenderingContext2D
const land = new Path2D(continents.match(/ d="([^"]+)"/)![1])
// Longitude and latitude for the cities offered by world-clock.ts.
const locations: Record<string, [number, number]> = {
  'Africa/Cairo': [31, 30],
  'Africa/Johannesburg': [28, -26],
  'America/Chicago': [-88, 42],
  'America/New_York': [-74, 41],
  'America/Los_Angeles': [-122, 37],
  'America/Toronto': [-79, 44],
  'Asia/Hong_Kong': [114, 22],
  'Asia/Kolkata': [88, 23],
  'Asia/Shanghai': [121, 31],
  'Asia/Tokyo': [140, 36],
  'Europe/Berlin': [13, 52],
  'Europe/London': [0, 51],
  'Europe/Paris': [2, 49],
  'Pacific/Auckland': [175, -37],
  'Australia/Sydney': [151, -34],
}
function shade(c: Canvas, top: number, bottom: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, top, 0, bottom)
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}
function disk(c: Canvas, x: number, y: number, r: number, fill: string | CanvasGradient) {
  c.fillStyle = fill
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
}
function box(
  c: Canvas,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string | CanvasGradient,
) {
  c.fillStyle = fill
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
function text(
  c: Canvas,
  str: string,
  x: number,
  y: number,
  size = 16,
  width = 148,
  color = 'white',
) {
  c.fillStyle = color
  c.font = 'bold ' + size + 'px Arial'
  c.textAlign = 'center'
  c.fillText(str, x, y, width)
}
function dial(
  c: Canvas,
  date: Date,
  zone: string,
  r: number,
  alarm = false,
  stopwatch = false,
  ms = 0,
) {
  c.save()
  c.scale(r / 48, r / 48)
  const [h, m] = date
    .toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone })
    .split(':')
    .map(Number)
  const dark = alarm || (r < 40 && (h < 6 || h >= 18))
  const ink = dark ? 'white' : '#101726'
  if (alarm)
    for (const x of [-26, 26]) disk(c, x, -36, 19, shade(c, -55, -18, 'white', '#535d66', '#eee'))
  if (stopwatch) box(c, -9, -60, 18, 14, 3, '#ccd3dd')
  disk(
    c,
    0,
    0,
    48,
    shade(
      c,
      -48,
      48,
      ...(alarm ? ['#ff8354', '#bf210c', '#6d0a02'] : ['#fff', '#818d9d', '#d3d9e1']),
    ),
  )
  c.shadowBlur = c.shadowOffsetY = 0
  disk(c, 0, 0, 44, '#475163')
  disk(c, 0, 0, 42, dark ? '#191a20' : '#f8f9fc')
  for (let i = 1; i <= 12; i++) {
    const a = (i * Math.PI) / 6
    text(c, String(stopwatch ? i * 5 : i), 33 * Math.sin(a), 4 - 33 * Math.cos(a), 10, 17, ink)
  }
  for (const [a, w, len] of [
    [alarm ? 45 : stopwatch ? ms / 10000 : h * 30 + m / 2, 4, 21],
    [alarm ? 135 : stopwatch ? ms * 0.006 : m * 6, 2, 29],
  ]) {
    c.save()
    c.rotate((a * Math.PI) / 180)
    box(c, -w / 2, -len, w, len + 6, 1, ink)
    c.restore()
  }
  disk(c, 0, 0, 3, ink)
  disk(c, 0, 0, 1.5, '#ccd4dd')
  c.restore()
}
function map(c: Canvas, x: number, y: number, scale: number, zone?: string) {
  c.save()
  c.translate(x, y)
  c.scale(scale, scale)
  c.fillStyle = zone ? '#e0eefafa' : '#e0edf856'
  c.fill(land)
  if (zone && locations[zone]) {
    const [lon, lat] = locations[zone]
    disk(c, 180 + lon, 90 - lat, 6, '#fff')
    disk(c, 180 + lon, 90 - lat, 4, '#ee3925')
  }
  c.restore()
}
export function drawWorldClock(c: Canvas, row: Menu, p: Settings) {
  const date = p.now(),
    zone = row.zone ?? p.zone
  c.save()
  box(c, 0, 0, 320, 240, 0, shade(c, 72, 240, '#688cac', '#172941'))
  map(c, 7, 83, 0.85, zone)
  box(c, 0, 0, 320, 80, 0, shade(c, 0, 80, '#74d2ff', '#2389d0', '#1a599b'))
  c.translate(160, 40)
  dial(c, date, zone, 35)
  c.translate(-160, -40)
  text(c, p.label(row.name), 61, 33, 16, 114)
  text(
    c,
    date.toLocaleTimeString(p.locale, {
      timeZone: zone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: !p.hour24,
    }),
    61,
    56,
    15,
    114,
  )
  text(c, date.toLocaleDateString(p.locale, { timeZone: zone, weekday: 'long' }), 258, 33, 15, 112)
  text(
    c,
    date.toLocaleDateString(p.locale, {
      timeZone: zone,
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    258,
    55,
    14,
    114,
  )
  c.restore()
}
function dice(c: Canvas) {
  for (const side of [1, -1]) {
    c.save()
    c.translate(side * 25 - 6, -side * 9)
    c.rotate(side * 0.13)
    c.save()
    c.transform(1, 0, -0.28, 0.3, 7, -27.8)
    box(c, -28, -26, 55, 55, 6, '#f33d49')
    for (const x of [-14, 16]) disk(c, x, 0, 5, '#fff')
    c.restore()
    c.save()
    c.transform(0.28, -0.3, 0, 1, 33, -2)
    box(c, -26, -26, 52, 52, 6, '#92051d')
    for (const y of [-16, 0, 16]) disk(c, 0, y, 5, '#eee')
    c.restore()
    box(c, -28, -20, 55, 52, 7, shade(c, -20, 32, '#ff6460', '#c40922', '#810416'))
    box(c, -24, -22, 52, 4, 2, '#ffc3ac')
    for (const [x, y] of [
      [-14, -8],
      [14, -8],
      [-14, 18],
      [14, 18],
      ...(side === 1 ? [[0, 5]] : []),
    ]) {
      disk(c, x, y, 5, '#851026')
      disk(c, x, y + 1, 4, 'white')
    }
    c.restore()
  }
}
export function drawExtra(c: Canvas, row: Menu, p: Settings) {
  const { name } = row,
    date = p.now()
  c.save()
  box(c, 160, 0, 160, 240, 0, shade(c, 0, 240, '#87b9e1', '#365b84', '#0b1b32'))
  let caption = p.label(name)
  const clock = name === 'Extras' || name === 'Clocks'
  if (clock) {
    map(c, -36, 42, 1.04)
    caption = date
      .toLocaleDateString(p.locale, {
        timeZone: p.zone,
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
      .replace(',', '')
  }
  c.save()
  c.translate(240, 114)
  c.shadowColor = '#0009'
  c.shadowBlur = 8
  c.shadowOffsetY = 7
  if (clock || name === 'Alarms' || name === 'Stopwatch') {
    dial(c, date, p.zone, clock ? 48 : 51, name === 'Alarms', name === 'Stopwatch')
    if (name === 'Alarms') caption = ''
  } else if (name === 'Games') {
    dice(c)
    caption = (row.children?.length ?? 0) + ' ' + caption
  } else if (name === 'Calendars' || name === 'All Calendars' || name === 'To Do’s') {
    caption = date.toLocaleDateString(p.locale, { weekday: 'long', timeZone: p.zone })
    text(
      c,
      date.toLocaleTimeString(p.locale, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: !p.hour24,
        timeZone: p.zone,
      }),
      0,
      -78,
      16,
    )

    box(c, -48, -45, 96, 97, 9, '#fff')
    box(c, -48, -45, 96, 25, 6, shade(c, -45, -20, '#ff6753', '#b10c06'))
    c.shadowColor = 'transparent'
    text(c, date.toLocaleDateString(p.locale, { month: 'short', timeZone: p.zone }), 0, -27, 13, 90)
    text(
      c,
      date.toLocaleDateString(p.locale, { day: 'numeric', timeZone: p.zone }),
      0,
      35,
      50,
      84,
      '#19191d',
    )
  } else if (name === 'Notes' || name === 'Contacts') {
    if (name === 'Notes') {
      c.rotate(-0.07)
      box(c, -38, -53, 76, 106, 4, shade(c, -53, 53, '#ffffeb', '#fff1b0', '#b29152'))
      c.shadowColor = 'transparent'
      for (let x = -32; x <= 32; x += 6) box(c, x, -57, 2, 9, 1, '#333')
      c.rotate(0.4)
      c.shadowColor = '#0007'
      box(c, -25, -29, 10, 108, 3, shade(c, -29, 79, '#fff', '#e3b845', '#ffec99'))
      box(c, -25, -13, 10, 4, 1, '#353a44')
    } else {
      const count = row.children?.length ?? 0
      caption = count ? count + ' ' + p.label('Contacts') : p.label('No Contacts')
      c.transform(0.9, 0, 0, 0.98, 0, 0)
      box(c, -43, -55, 87, 110, 5, '#3c2b22')
      box(c, -38, -54, 84, 106, 4, '#fff9e2')
      box(c, -42, -50, 85, 106, 4, shade(c, -50, 56, '#b89471', '#835839', '#52341d'))
      box(c, -37, -49, 3, 104, 1, '#453329')
      text(c, '@', 5, 16, 44, 62, '#422c23')
    }
  } else if (name === 'Screen Lock') {
    c.lineWidth = 12
    c.strokeStyle = shade(c, -50, 0, 'white', '#697a89')
    c.beginPath()
    c.arc(0, -21, 29, Math.PI, 2 * Math.PI)
    c.lineTo(29, 0)
    c.moveTo(-29, -21)
    c.lineTo(-29, 0)
    c.stroke()
    box(c, -44, -10, 88, 63, 8, shade(c, -10, 53, '#fff1a0', '#c08821'))
    disk(c, 0, 14, 8, '#463110')
    box(c, -4, 14, 8, 21, 2, '#463110')
  } else if (name === 'Voice Memos') {
    c.strokeStyle = '#ddd'
    c.lineWidth = 6
    c.beginPath()
    c.arc(0, 0, 31, 0, Math.PI)
    c.stroke()
    box(c, -20, -50, 40, 72, 20, shade(c, -50, 22, '#fff', '#748694'))
    box(c, -4, 30, 8, 20, 3, '#eee')
    box(c, -28, 48, 56, 6, 3, '#ccc')
  }
  c.restore()
  text(c, caption, 240, 214)
  c.restore()
}

export function drawStopwatch(c: Canvas, ms: number, total: string, running: boolean) {
  c.save()
  box(c, 160, 0, 160, 240, 0, shade(c, 0, 240, '#87b9e1', '#365b84', '#0b1b32'))
  c.translate(240, 120)
  dial(c, new Date(0), 'UTC', 56, false, true, ms)
  c.restore()
  text(c, (running ? '▶ ' : 'Ⅱ ') + total, 240, 219, 17)
}

import { mediaUrl } from './library'
import { mediaTime } from './video-timeline'
import type { makeScreenLock } from './screen-lock'
import type { makeStopwatch } from './stopwatch'
import { drawExtra, drawWorldClock, drawStopwatch } from './classic-extras'
import { appleMark } from './apple-mark'
import { equalizers, type Settings } from './settings'
import type { Menu } from './display'
import type { makeLcdSurface } from './lcd-surface'
const videoSections = [
  'Videos',
  'Movies',
  'Music Videos',
  'TV Shows',
  'Video Podcasts',
  'Video Playlists',
]

function mediaIcon(c: Canvas, name: string, caption: string) {
  c.save()
  c.fillStyle = gradient(c, 0, 240, '#8dbaca', '#366175', '#102631')
  c.fillRect(160, 0, 160, 240)
  c.translate(240, 102)
  c.shadowColor = '#001a34aa'
  c.shadowBlur = 4
  c.shadowOffsetY = 2
  c.strokeStyle = c.fillStyle = '#f3fdff'
  c.lineWidth = 5
  c.lineCap = 'round'
  if (name === 'Music') {
    label(c, '♫', 0, 32, 112, 108, '#edf6ff')
  } else if (name === 'Podcasts' || name === 'Video Podcasts') {
    for (const radius of [20, 33, 46]) {
      c.beginPath()
      c.arc(0, -5, radius, Math.PI * 0.64, Math.PI * 2.36)
      c.stroke()
    }
    c.beginPath()
    c.arc(0, -5, 10, 0, 2 * Math.PI)
    c.fill()
    c.fill(new Path2D('M-12 15 Q-13 8 0 8 Q13 8 12 15 L8 43 Q0 49 -8 43Z'))
  } else if (name === 'TV Shows') {
    c.lineWidth = 9
    c.strokeRect(-45, -35, 90, 65)
    c.strokeRect(-18, 39, 36, 1)
  } else {
    c.strokeRect(-45, -36, 90, 72)
    for (const x of [-37, 31]) for (let y = -29; y < 30; y += 13) c.fillRect(x, y, 6, 7)
    c.fill(new Path2D('M-10 -17 L16 0 L-10 17Z'))
  }
  label(c, caption, 0, 76, 146, 15, 'white')
  c.restore()
}

type Canvas = CanvasRenderingContext2D
type Direction = 'forward' | 'back' | undefined

// Rasterize only when the cover changes. Both LCD renderers get the same
// perspective and reflection, even without CSS 3D transform support.
export function classicRecord(image: HTMLImageElement, onChange: () => void) {
  const canvas = document.createElement('canvas')
  canvas.width = 222
  canvas.height = 294
  // A nested canvas can be clipped when drawing the LCD's HTML subtree.
  const record = new Image()
  record.alt = ''
  record.className = 'classic-record'
  record.onload = onChange
  image.after(record)
  const c = canvas.getContext('2d')!
  const angle = (19 * Math.PI) / 180
  const depth = Math.sin(angle) * 0.35
  let painted = ''
  return () => {
    const src = image.complete && image.naturalWidth ? image.currentSrc : ''
    if (src === painted) return
    painted = src
    c.clearRect(0, 0, canvas.width, canvas.height)
    if (!src) {
      record.removeAttribute('src')
      return
    }

    // Mirror the lower edge in album space before projecting it. This keeps
    // the reflection attached to the receding edge across the entire cover.
    const plane = document.createElement('canvas')
    plane.width = 240
    plane.height = 304
    const p = plane.getContext('2d')!
    p.drawImage(image, 0, 0, 240, 240)
    p.save()
    p.translate(0, 480)
    p.scale(1, -1)
    p.drawImage(image, 0, 0, 240, 240)
    p.restore()
    p.beginPath()
    p.rect(0, 240, 240, 64)
    p.clip()
    p.globalCompositeOperation = 'destination-in'
    p.fillStyle = gradient(p, 240, 59, 'rgba(0,0,0,.2)', 'transparent')
    p.fillRect(0, 240, 240, 64)

    const size = 221
    const width = size * Math.cos(angle)
    const project = (u: number) => (width * u) / (1 + depth * u)
    const left = project(-0.5)
    const start = Math.round((canvas.width - (project(0.5) - left)) / 2)
    const source = (x: number) => x / (width - depth * x) + 0.5
    for (let x = 0; x < project(0.5) - left; x++) {
      const u = source(left + x)
      const h = size / (1 + depth * (u - 0.5))
      c.drawImage(
        plane,
        u * 240,
        0,
        (source(left + x + 1) - u) * 240,
        plane.height,
        start + x,
        118 - h / 2,
        1,
        h * (plane.height / plane.width),
      )
    }
    record.src = canvas.toDataURL()
  }
}

// Both entry points browse the same lazy collection, including loading and retry rows.
export function coverFlowMenu(albums: Menu): Menu {
  return {
    name: 'Cover Flow',
    coverFlow: true,
    get children() {
      return albums.children
    },
    prepare() {
      albums.prepare?.()
    },
  }
}

function gradient(c: Canvas, y: number, h: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, y, 0, y + h)
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
  return g
}
function label(
  c: Canvas,
  value: string,
  x: number,
  y: number,
  width: number,
  size: number,
  color: string,
  align: CanvasTextAlign = 'center',
  bold = true,
) {
  c.fillStyle = color
  c.textAlign = align
  c.font = (bold ? 'bold ' : '') + size + 'px Arial, sans-serif'
  if (c.measureText(value).width > width) {
    let end = Math.min(value.length, Math.ceil((width / size) * 2))
    while (end > 0 && c.measureText(value.slice(0, end) + '…').width > width) end--
    value = value.slice(0, end) + '…'
  }
  c.fillText(value, x, y, width)
}

function header(c: Canvas, title: string, indicator: HTMLElement, width = 320, dark = false) {
  const { state, hold } = indicator.dataset
  if (dark) {
    c.fillStyle = gradient(c, 0, 20, '#283c60', '#08162e')
    c.fillRect(0, 0, 320, 20)
    label(c, title, 160, 15, 210, 14, 'white')
  } else {
    c.fillStyle = gradient(c, 0, 20, '#fff', '#e6e7e8', '#a1a6ac')
    c.fillRect(0, 0, width, 20)
    c.fillStyle = '#686e74'
    c.fillRect(0, 19, width, 1)
    label(
      c,
      title,
      6,
      15,
      width - (state === 'idle' && hold !== 'true' ? 40 : 68),
      13.5,
      '#111',
      'left',
    )
  }
  c.save()
  c.translate(width - 320, 0)
  c.fillStyle = '#434b52'
  c.fillRect(290, 5, 20, 10)
  c.fillRect(310, 8, 2, 4)
  c.fillStyle = dark ? '#f3f8ff' : gradient(c, 6, 8, '#c4f389', '#50a029')
  c.fillRect(291, 6, 18, 8)
  if (hold === 'true') {
    c.fillStyle = c.strokeStyle = '#51575e'
    c.lineWidth = 1.5
    c.beginPath()
    c.arc(265, 8, 3, Math.PI, 2 * Math.PI)
    c.stroke()
    c.fillRect(261, 8, 8, 7)
  }
  c.fillStyle = dark ? '#fff' : gradient(c, 4, 12, '#87d7ff', '#007dc4')
  if (state === 'playing') c.fill(new Path2D('M274 4L285 10L274 16Z'))
  if (state === 'paused') {
    c.fillRect(274, 4, 4, 12)
    c.fillRect(281, 4, 4, 12)
  }
  c.restore()
}

function artwork(c: Canvas, img: HTMLImageElement | undefined, x: number, y: number, size: number) {
  if (img?.naturalWidth) c.drawImage(img, x, y, size, size)
  else {
    c.fillStyle = gradient(c, y, size, '#e2e7ec', '#8394a5')
    c.fillRect(x, y, size, size)
    label(c, '♫', x + size / 2, y + size * 0.65, size, size * 0.5, 'white')
  }
}

// Project the cover and its mirror as one surface so every column shares
// the same contact point, even while the album turns or changes size.
function flowArtwork(img?: HTMLImageElement) {
  const plane = document.createElement('canvas')
  const size = 288
  plane.width = size
  plane.height = size * 1.25
  const c = plane.getContext('2d')!
  c.save()
  c.translate(0, size * 2)
  c.scale(1, -1)
  artwork(c, img, 0, 0, size)
  c.restore()
  c.globalCompositeOperation = 'destination-in'
  c.fillStyle = gradient(c, size, size / 4, '#0006', '#0002', '#0000')
  c.fillRect(0, size, size, size / 4)
  c.globalCompositeOperation = 'source-over'
  artwork(c, img, 0, 0, size)
  return plane
}

// Project a square rotated around its vertical axis onto the LCD. Each strip
// shares a rounded pixel boundary with its neighbour to avoid hairline gaps.
function cover(c: Canvas, plane: HTMLCanvasElement, distance: number) {
  const turn = Math.max(-1, Math.min(1, distance))
  const angle = turn * 1.06
  const x = 160 + turn * 58 + distance * 28
  const size = 128 - 21 * Math.abs(turn)
  const y = 104
  const aspect = plane.height / plane.width
  const project = (u: number) => {
    const scale = 1 / (1 - u * Math.sin(angle) * 0.37)
    return { x: Math.round((x + size * u * Math.cos(angle) * scale) * 2) / 2, h: size * scale }
  }
  if (!turn) {
    c.drawImage(plane, x - size / 2, y - size / 2, size, size * aspect)
    return
  }
  let left = project(-0.5)
  for (let i = 1; i <= 160; i++) {
    const right = project(i / 160 - 0.5)
    const w = right.x - left.x
    if (w > 0) {
      const top = y - left.h / 2
      c.drawImage(
        plane,
        ((i - 1) * plane.width) / 160,
        0,
        plane.width / 160,
        plane.height,
        left.x,
        top,
        w,
        left.h * aspect,
      )
    }
    left = right
  }
}

function highlight(c: Canvas, y: number, height: number, width: number) {
  c.fillStyle = gradient(c, y, height, '#44bdfc', '#2299e0', '#2871b2')
  c.fillRect(0, y, width, Math.ceil(height))
}
function chevron(c: Canvas, right: number, mid: number) {
  c.beginPath()
  c.moveTo(right - 14, mid - 5)
  c.lineTo(right - 9, mid)
  c.lineTo(right - 14, mid + 5)
  c.lineWidth = 2.5
  c.strokeStyle = 'white'
  c.stroke()
}
function scrollbar(c: Canvas, x: number, top: number, rows: number, count: number, first: number) {
  const h = 240 - top
  c.fillStyle = '#e0e6ec'
  c.fillRect(x, top, 12, h)
  const thumb = Math.max(10, (h * rows) / count)
  c.fillStyle = '#87add2'
  c.fillRect(x + 1, top + ((h - thumb) * first) / (count - rows), 10, thumb)
}

function settingsBackground(c: Canvas) {
  const light = c.createRadialGradient(195, -30, 5, 220, 0, 257)
  light.addColorStop(0, '#83b8f2')
  light.addColorStop(0.58, '#274c86')
  light.addColorStop(1, '#091934')
  c.fillStyle = light
  c.fillRect(160, 0, 160, 240)
  c.shadowColor = '#081321aa'
  c.shadowBlur = 3
  c.shadowOffsetY = 1
}

const capacity = 80e9
const mediaBytes = __AUDIO_BYTES__ + __VIDEO_BYTES__ + __PHOTO_BYTES__ + __OTHER_BYTES__
function devicePreview(c: Canvas) {
  label(c, 'iPod', 240, 37, 144, 17, 'white')
  c.save()
  c.translate(198, 63)
  c.scale(3.5, 3.5)
  c.shadowBlur = 6
  c.shadowOffsetY = 3
  c.fillStyle = gradient(c, 0, 23, '#fff', '#f6fcff', '#b1c8da', '#eaf6ff')
  c.fill(appleMark)
  c.restore()
  c.beginPath()
  c.roundRect(175, 169, 130, 12, 6)
  c.fillStyle = gradient(c, 169, 12, '#030d1a', '#192e45', '#34526a')
  c.fill()
  c.shadowColor = 'transparent'
  c.clip()
  c.fillStyle = gradient(c, 169, 12, '#fff', '#aad9ff', '#3a92c9')
  c.fillRect(175, 169, Math.max(4, (130 * mediaBytes) / capacity), 12)
}

const settingIcons: Record<string, string> = {
  'Slideshow Settings':
    'M-26 -19 H26 V19 H-26 Z M-25 14 L-10 -2 L-1 7 L8 -5 L25 14 M-9 -10 A3 3 0 1 1 -9.1 -10',
  Compilations:
    'M-24 -14 H14 V24 H-24 Z M-18 -21 H21 V17 M-13 11 V-2 L4 -6 V8 M-13 11 h-5 M4 8 h-5',
  Fullscreen: 'M-27 -16 H27 V16 H-27 Z M-16 -7 H16 V7 H-16 Z',
  Widescreen: 'M-27 -16 H27 V16 H-27 Z',
  Shuffle:
    'M-26 -15 H-19 C-4 -15 3 15 15 15 H26 M18 7 L26 15 L18 23 M-26 15 H-19 Q-13 15 -7 7 M6 -7 Q11 -15 16 -15 H26 M18 -23 L26 -15 L18 -7',
  Repeat:
    'M-24 5 V-4 Q-24 -16 -12 -16 H22 L14 -24 M22 -16 L14 -8 M24 -5 V4 Q24 16 12 16 H-22 L-14 24 M-22 16 L-14 8',
  'Sort By': 'M-24 -18 H4 M-24 -5 H-4 M-24 8 H-12 M15 -18 V20 M6 11 L15 20 L24 11',
  'Sound Check': 'M-25 0 L-18 0 -13 -14 -6 16 1 -22 7 21 13 -11 18 0 H25',
  Clicker:
    'M0 -25 A25 25 0 1 1 -0.1 -25 M0 -9 A9 9 0 1 1 -0.1 -9 M-20 0 H-16 M16 0 H20 M-3 -17 H3 M-3 17 H3',
  Contacts: 'M0 -22 A10 10 0 1 1 -0.1 -22 M-20 20 Q-20 3 0 3 Q20 3 20 20 Z',
  Legal: 'M-16 -23 H6 L16 -13 V23 H-16 Z M-8 -6 H8 M-8 3 H8 M-8 12 H3',
  'Reset Settings': 'M0 -24 A24 24 0 1 0 17 -17 M16 -7 L15 -18 L26 -20 M0 -2 A2 2 0 1 0 0.1 -2',
}
function settingTile(c: Canvas, name: string, preferences: Settings, value: string) {
  const wide = name === 'EQ'
  c.beginPath()
  c.roundRect(wide ? -68 : -40, -40, wide ? 136 : 80, 80, 6)
  c.clip()
  c.fillStyle = gradient(c, -40, 80, '#53678c', '#0d1a34', '#05091a')
  c.fillRect(-68, -40, 136, 80)
  c.lineWidth = 4
  c.lineJoin = c.lineCap = 'round'
  c.strokeStyle = c.fillStyle = gradient(c, -27, 54, '#fff', '#e4f5ff', '#88b7d6')
  if (name === 'Backlight Timer' || name === 'Date & Time') {
    c.beginPath()
    c.arc(0, 0, 24, 0, Math.PI * 2)
    c.stroke()
    if (name === 'Backlight Timer') {
      const seconds = value === 'Always On' ? 60 : parseInt(value) || 0
      c.beginPath()
      c.moveTo(0, 0)
      c.arc(0, 0, 24, -Math.PI / 2, Math.PI * (seconds / 30 - 0.5))
      c.fill()
    } else {
      const [h, m] = preferences
        .now()
        .toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: preferences.zone,
        })
        .split(':')
        .map(Number)
      const hour = ((h + m / 60) * Math.PI) / 6
      c.beginPath()
      c.moveTo(0, 0)
      c.lineTo(13 * Math.sin(hour), -13 * Math.cos(hour))
      c.stroke()
      const minute = (m * Math.PI) / 30
      c.beginPath()
      c.moveTo(0, 0)
      c.lineTo(20 * Math.sin(minute), -20 * Math.cos(minute))
      c.stroke()
    }
  } else if (name === 'Brightness') {
    c.beginPath()
    c.arc(0, 0, 14, 0, Math.PI * 2)
    c.fill()
    for (let i = 0; i < 12; i++) {
      c.rotate(Math.PI / 6)
      c.fillRect(-1.5, -27, 3, 7)
    }
  } else if (name === 'Main Menu' || name === 'Music Menu') {
    for (let i = -1; i <= 1; i++) {
      c.fillStyle = gradient(c, i * 19 - 5, 10, 'white', '#9cc2e8')
      c.beginPath()
      c.roundRect(-25, i * 19 - 5, 50, 10, 2)
      c.fill()
      c.fillStyle = '#273e60'
      c.fill(new Path2D('M17 ' + (i * 19 - 3) + ' l3 3 -3 3 h2 l3 -3 -3 -3Z'))
    }
  } else if (name === 'EQ') {
    // Interpolate the player's three EQ bands across the eight display bars.
    const [low, mid, high] = equalizers[value] ?? equalizers.Off
    for (let i = 0; i < 8; i++) {
      const gain = i < 4 ? low + ((mid - low) * i) / 3 : mid + ((high - mid) * (i - 4)) / 3
      const height = 25 + gain * 3
      c.fillRect(i * 15 - 58, 23 - height, 12, height)
    }
  } else if (name === 'Volume Limit') {
    c.fill(
      new Path2D('M-29 -7 H-22 L-7 -24 V24 L-22 7 H-29 Z M12 17 V-7 H6 L16 -20 L26 -7 H20 V17 Z'),
    )
    c.beginPath()
    c.ellipse(-6, 0, 8, 23, 0, 0, Math.PI * 2)
    c.fillStyle = '#233456'
    c.fill()
    c.lineWidth = 3
    c.stroke()
  } else if (name === 'Audiobooks') {
    c.fill(new Path2D('M-17 -21 L12 -16 V23 L-17 17 Z M-15 -23 L21 -23 V15 L16 20 V-19 Z'))
  } else if (name === 'Apple Music') {
    label(c, '♫', 0, 18, 65, 57, 'white')
  } else if (settingIcons[name]) {
    if (name === 'Shuffle' || name === 'Reset Settings') c.lineWidth = 7
    c.stroke(new Path2D(settingIcons[name]))
  }
  c.fillStyle = gradient(c, -40, 40, '#fff3', '#fff1')
  c.fillRect(-68, -40, 136, 40)
}

// Fade the mirrored icon on its own surface so the pane gradient remains visible.
const tile = document.createElement('canvas')
tile.width = 272
tile.height = 160
const tileContext = tile.getContext('2d')!
function drawSettingIcon(c: Canvas, name: string, preferences: Settings, value: string) {
  const t = tileContext
  t.clearRect(0, 0, tile.width, tile.height)
  t.save()
  t.translate(136, 80)
  t.scale(2, 2)
  settingTile(t, name, preferences, value)
  t.restore()
  c.drawImage(tile, 172, 80, 136, 80)
  t.save()
  t.globalCompositeOperation = 'destination-in'
  t.fillStyle = gradient(t, 76, 84, '#0000', '#0006')
  t.fillRect(0, 0, tile.width, tile.height)
  t.restore()
  c.save()
  c.shadowColor = 'transparent'
  c.translate(172, 160)
  c.scale(1, -1)
  c.drawImage(tile, 0, -80, 136, 80)
  c.restore()
}

function settingsPreview(c: Canvas, row: Menu, preferences: Settings, choice?: string) {
  c.save()
  settingsBackground(c)
  const { name } = row
  if (name === 'About' || name === 'Settings') {
    c.save()
    devicePreview(c)
    c.restore()
    const free = ((capacity - mediaBytes) / 2 ** 30).toFixed(1)
    label(c, free + ' GB ' + preferences.label('Free'), 240, 214, 150, 16, 'white')
  } else if (name === 'Language') {
    const welcome = preferences.label('Welcome')
    const words = ['Bienvenue', '欢迎', 'Willkommen', 'ようこそ', 'Welcome'].filter(
      (word) => word !== welcome,
    )
    c.shadowColor = 'transparent'
    c.fillStyle = '#e1eaff55'
    c.textAlign = 'left'
    c.font = '21px Georgia, serif'
    c.fillText(words[0], 176, 47)
    c.fillText(words[2], 230, 184)
    c.font = '34px serif'
    c.fillText(words[1], 254, 93)
    label(c, welcome, 244, 128, 150, 22, 'white')
  } else {
    label(c, preferences.label(name), 240, 37, 150, 16, 'white')
    let value = row.value?.() ?? ''
    if (choice) value = choice
    else if (name === 'Backlight Timer') value = preferences.light
    else if (name === 'Slideshow Settings') value = row.children?.[0].value?.() ?? ''
    else if (name === 'Brightness') value = Math.round(preferences.brightness * 100) + '%'
    else if (name === 'Date & Time')
      value = preferences.now().toLocaleTimeString(preferences.locale, {
        hour: 'numeric',
        minute: '2-digit',
        hour12: !preferences.hour24,
        timeZone: preferences.zone,
      })
    else if (name === 'Main Menu' || name === 'Music Menu') value = 'Customize'
    else if (name === 'Apple Music') value = row.children?.[0]?.name ?? ''
    else if (name === 'Reset Settings') value = 'Reset All Settings'
    else if (row.initialIndex) value = row.children?.[row.initialIndex()]?.name ?? ''
    else if (name === 'Contacts') value = row.children?.[0]?.value?.() ?? ''
    drawSettingIcon(c, name, preferences, value)
    if (name === 'Volume Limit' || (name === 'Shuffle' && value !== 'Off')) {
      const caption = preferences.label(
        name === 'Volume Limit'
          ? 'Set or Lock Volume Limit'
          : value === 'Albums'
            ? 'Shuffle Albums in Playlist'
            : 'Shuffle All Songs',
      )
      c.font = 'bold 14px Arial'
      let split = caption.length
      while (split && c.measureText(caption.slice(0, split)).width > 145) split--
      const space = caption.lastIndexOf(' ', split)
      if (space > 0 && split < caption.length) split = space
      label(c, caption.slice(0, split), 240, split === caption.length ? 214 : 206, 150, 14, 'white')
      label(c, caption.slice(split).trim(), 240, 222, 150, 14, 'white')
    } else {
      const caption = preferences.label(name === 'Audiobooks' ? value + ' Playback' : value)
      label(c, caption, 240, 214, 150, caption.length > 14 ? 14 : 16, 'white')
    }
  }
  c.restore()
}

function gameIcon(c: Canvas, name: string) {
  c.fillStyle = gradient(c, 0, 240, '#52657a', '#172537')
  c.fillRect(-76, -76, 152, 152)
  c.save()
  if (name === 'Brick') {
    for (let j = 0; j < 5; j++) {
      c.fillStyle = ['#ef6061', '#ff9842', '#f6d766', '#8bce68', '#53acde'][j]
      for (let k = 0; k < 6; k++) if (j < 3 || k !== 3) c.fillRect(k * 21 - 62, j * 11 - 58, 19, 9)
    }
    c.fillStyle = '#fff'
    c.fillRect(-32, 52, 50, 6)
    c.beginPath()
    c.arc(8, 20, 5, 0, Math.PI * 2)
    c.fill()
  } else if (name === 'Solitaire') {
    for (let i = -1; i <= 1; i++) {
      c.save()
      c.translate(i * 30, 0)
      c.rotate(i * 0.31)
      c.fillStyle = 'white'
      c.shadowColor = '#0008'
      c.shadowBlur = 8
      c.beginPath()
      c.roundRect(-32, -46, 64, 92, 5)
      c.fill()
      c.shadowBlur = 0
      label(c, 'A', -21, -28, 18, 16, i ? '#b61931' : '#111')
      label(c, ['♥', '♠', '♦'][i + 1], 0, 11, 52, 36, i ? '#b61931' : '#111')
      c.restore()
    }
  } else if (name === 'Music Quiz') {
    label(c, '♫', -13, 24, 100, 92, '#fafcff')
    label(c, '?', 33, -9, 50, 53, '#80cfff')
  } else if (name === 'Parachute') {
    c.translate(0, -10)
    c.strokeStyle = '#d9e7f5'
    c.lineWidth = 2
    for (let i = 0; i < 4; i++) {
      const x = -56 + 28 * i
      c.fillStyle = i % 2 ? '#fff4e2' : '#f56149'
      c.beginPath()
      c.moveTo(x, 0)
      c.quadraticCurveTo(x * 0.62, -52, 0, -52)
      c.quadraticCurveTo((x + 28) * 0.62, -52, x + 28, 0)
      c.quadraticCurveTo(x + 14, -10, x, 0)
      c.fill()
    }
    for (const x of [-56, -28, 28, 56]) {
      c.beginPath()
      c.moveTo(x, 0)
      c.lineTo(0, 40)
      c.stroke()
    }
    c.fillStyle = '#dca05d'
    c.fillRect(-11, 39, 22, 20)
  } else {
    Array.from(name).forEach((symbol, i) => {
      const x = (i % 2) * 48 - 24,
        y = Math.floor(i / 2) * 48 - 24
      c.fillStyle = i % 2 ? '#b34337' : '#2979c6'
      c.beginPath()
      c.roundRect(x - 22, y - 22, 44, 44, 7)
      c.fill()
      label(c, symbol, x, y + 10, 40, 29, 'white')
    })
  }
  c.restore()
}

export function makeClassicScreen(
  lcd: ReturnType<typeof makeLcdSurface>,
  title: HTMLElement,
  state: HTMLElement,
) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const images = new Map<string, HTMLImageElement>()
  const planes = new WeakMap<HTMLImageElement, HTMLCanvasElement>()
  // Decode only the visible rows or current preview. No MusicKit media is sampled.
  const metadata = new Map<string, { duration?: number; still?: HTMLCanvasElement }>()
  function localMedia(file: string, video: boolean) {
    const cached = metadata.get(file)
    if (cached) return cached
    const result: { duration?: number; still?: HTMLCanvasElement } = {}
    metadata.set(file, result)
    if (metadata.size > 64) metadata.delete(metadata.keys().next().value!)
    const media = document.createElement(video ? 'video' : 'audio')
    media.preload = 'metadata'
    media.muted = true
    media.onloadedmetadata = () => {
      if (!Number.isFinite(media.duration)) return
      result.duration = media.duration
      lcd.requestPaint()
      if (media instanceof HTMLVideoElement) {
        media.onseeked = () => {
          const size = Math.min(media.videoWidth, media.videoHeight)
          if (!size) return
          const tile = document.createElement('canvas')
          tile.height = 320
          tile.width = Math.max(1, Math.round((media.videoWidth * 320) / media.videoHeight))
          tile.getContext('2d')!.drawImage(media, 0, 0, tile.width, tile.height)
          result.still = tile
          media.removeAttribute('src')
          media.load()
          lcd.requestPaint()
        }
        media.currentTime = Math.min(media.duration * 0.25, 7)
      } else {
        media.removeAttribute('src')
        media.load()
      }
    }
    media.src = mediaUrl(file)
    return result
  }
  const placeholder = flowArtwork()
  function flowPlane(img?: HTMLImageElement) {
    if (!img?.naturalWidth) return placeholder
    let plane = planes.get(img)
    if (!plane) {
      plane = flowArtwork(img)
      planes.set(img, plane)
    }
    return plane
  }
  let frame = 0,
    timer = 0,
    position = 0
  let previous: Menu[] | undefined
  function image(url?: string) {
    if (!url) return
    let img = images.get(url)
    if (!img) {
      if (images.size >= 24) images.delete(images.keys().next().value!)
      img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        if (images.get(url) === img) lcd.requestPaint()
      }
      img.src = url
      images.set(url, img)
    }
    return img
  }
  function art(album?: Menu) {
    const local = album?.book?.cover ?? album?.songs?.[0]?.cover
    return image(local ? mediaUrl(local) : album?.artwork)
  }
  function stop() {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    lcd.setRenderer()
  }
  function carousel(c: Canvas, albums: Menu[], position: number, back: boolean) {
    c.fillStyle = gradient(c, 20, 220, '#fff', '#edf2f5', '#fff')
    c.fillRect(0, 0, 320, 240)
    const entries = []
    for (
      let i = Math.max(0, Math.round(position) - 4);
      i <= Math.min(albums.length - 1, Math.round(position) + 4);
      i++
    )
      entries.push({ img: art(albums[i]), d: i - position })
    entries.sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
    for (const item of entries) if (!back || item.d !== 0) cover(c, flowPlane(item.img), item.d)
  }
  function flow(albums: Menu[], index: number, direction: Direction) {
    const start = performance.now()
    const from = previous === albums && !direction && !motion.matches ? position : index
    previous = albums
    lcd.setRenderer((c) => {
      const t = Math.min(1, (performance.now() - start) / 230)
      position = index + (from - index) * (1 - t) ** 3
      carousel(c, albums, position, false)
      const album = albums[index]
      label(c, album.name, 160, 204, 304, 17, '#101316')
      label(c, album.artist ?? album.songs?.[0]?.artist ?? '', 160, 223, 304, 16, '#101316')
      header(c, title.textContent ?? '', state)
      cancelAnimationFrame(frame)
      if (t < 1 && from !== index) frame = requestAnimationFrame(() => lcd.requestPaint())
    })
    lcd.requestPaint(direction === 'back' ? 'unflip' : direction)
  }
  function searchList(
    menu: Menu,
    index: number,
    first: number,
    keyboard: { query: string; cursor: number; keys: string[] } | undefined,
    p: Settings,
    direction: Direction,
  ) {
    const items = menu.children!
    lcd.setRenderer((c) => {
      c.fillStyle = '#fff'
      c.fillRect(0, 0, 320, 240)
      header(c, menu.heading ?? p.label('Search'), state)
      const right = items.length > 4 && !keyboard ? 308 : 320
      for (let i = first; i < Math.min(first + 4, items.length); i++) {
        const row = items[i]
        const y = 20 + 55 * (i - first)
        const active = !keyboard && i === index
        if (active) highlight(c, y, 55, right)
        c.fillStyle = active ? '#ffffff22' : gradient(c, y, 55, '#ebf2f8', '#d7e1ed')
        c.fillRect(0, y, 55, 55)
        c.save()
        c.translate(27, y + 27)
        c.strokeStyle = c.fillStyle = active ? 'white' : '#9eafc2'
        c.lineWidth = 4
        if (!i) {
          c.beginPath()
          c.arc(-4, -4, 11, 0, Math.PI * 2)
          c.moveTo(4, 4)
          c.lineTo(17, 17)
          c.stroke()
        } else if (row.category === 'artist') {
          c.beginPath()
          c.arc(0, -9, 9, 0, Math.PI * 2)
          c.fill()
          c.fill(new Path2D('M-16 17 Q-16 -9 0 2 Q16 -9 16 17Z'))
        } else
          label(
            c,
            row.category === 'album' ? '▣' : row.category === 'playlist' ? '☷' : '♫',
            0,
            12,
            45,
            37,
            active ? 'white' : '#9eafc2',
          )
        c.restore()
        label(
          c,
          i ? row.name : p.label('Search'),
          64,
          y + 23,
          right - 71,
          16,
          active ? 'white' : '#151b21',
          'left',
        )
        const count = row.children?.length
        const detail =
          row.category === 'artist' && count
            ? count + ' ' + p.label(count === 1 ? 'Album' : 'Albums')
            : (row.artist ?? row.songs?.[0]?.artist ?? '')
        label(c, detail, 64, y + 40, right - 71, 14, active ? 'white' : '#48576b', 'left', false)
      }
      if (right < 320) scrollbar(c, right, 20, 4, items.length, first)
      if (!keyboard) return
      const { query, cursor, keys } = keyboard
      c.save()
      c.shadowColor = '#0006'
      c.shadowBlur = 9
      c.shadowOffsetY = 6
      c.fillStyle = gradient(c, 172, 48, '#627584', '#111e2e', '#030a14')
      c.beginPath()
      c.roundRect(18, 172, 284, 48, 5)
      c.fill()
      c.shadowColor = 'transparent'
      c.fillStyle = '#f6fbff'
      c.beginPath()
      c.roundRect(26, 182, 66, 25, 4)
      c.fill()
      c.font = 'bold 16px Arial'
      c.textAlign = 'right'
      c.save()
      c.clip()
      c.fillStyle = '#141c2a'
      const end = Math.min(87, 31 + c.measureText(query).width)
      c.fillText(query, end, 200)
      c.fillRect(end + 1, 185, 1, 18)
      c.restore()
      c.save()
      c.beginPath()
      c.rect(96, 174, 204, 42)
      c.clip()
      const offset = Math.max(0, cursor - 10)
      for (let i = offset; i < Math.min(keys.length, offset + 13); i++) {
        const x = 107 + (i - offset) * 17
        const done = keys[i] === 'DONE'
        if (i === cursor) {
          c.fillStyle = gradient(c, 181, 28, '#7ec2ff', '#115aaf')
          c.fillRect(x - 8, 181, done ? 29 : 16, 28)
        }
        label(c, done ? '✓' : keys[i].toUpperCase(), x, 200, 16, 16, 'white')
      }
      c.restore()
      c.restore()
    })
    lcd.requestPaint(direction)
  }
  function libraryList(
    menu: Menu,
    index: number,
    first: number,
    rows: number,
    back: boolean,
    direction: Direction,
    flashing: boolean,
    preferences: Settings,
  ) {
    const count = menu.children?.length ?? menu.songs?.length ?? 0
    lcd.setRenderer((c) => {
      const top = back ? 71 : 20
      const height = (240 - top) / rows
      const right = (back ? 256 : 320) - (count > rows ? 12 : 0)
      c.fillStyle = 'white'
      c.fillRect(0, 0, 320, 240)
      header(c, title.textContent ?? '', state)
      c.save()
      if (back) {
        if (previous) carousel(c, previous, previous.indexOf(menu), true)
        header(c, 'Cover Flow', state)
        c.translate(32, 0)
        c.shadowBlur = 9
        c.shadowColor = '#0007'
        c.fillStyle = '#fff'
        c.fillRect(0, 28, 256, 212)
        c.shadowBlur = 0
        c.fillStyle = gradient(c, 28, 43, '#708fae', '#527699')
        c.fillRect(0, 28, 256, 43)
        label(c, menu.name, 8, 48, 240, 17, 'white', 'left')
        label(c, menu.artist ?? menu.songs?.[0]?.artist ?? '', 8, 64, 240, 13, 'white', 'left')
      }
      for (let i = first; i < Math.min(count, first + rows); i++) {
        const child = menu.children?.[i]
        const song = menu.songs?.[i]
        const y = Math.round(top + height * (i - first))
        const selected = index === i && !flashing
        const main = selected ? 'white' : '#111'
        const sub = selected ? '#f0f7ff' : '#596068'
        if (selected) highlight(c, y, height, right)
        const arrow = child && (child.children || child.songs)
        let x = 6
        const game = child?.launches !== undefined
        const movie = child?.video || (child?.category === 'track' && menu.name === 'Music Videos')
        if (game && child) {
          c.save()
          c.beginPath()
          c.rect(0, y, height, height)
          c.clip()
          c.translate(height / 2, y + height / 2)
          c.scale(height / 150, height / 150)
          gameIcon(c, child.name)
          c.restore()
          x = height + 7
        } else if (
          !back &&
          child &&
          (movie || child.category === 'album' || child.book || child.artwork)
        ) {
          const still = child.video ? localMedia(child.video, true).still : undefined
          if (still) {
            const side = Math.min(still.width, still.height)
            c.drawImage(
              still,
              (still.width - side) / 2,
              (still.height - side) / 2,
              side,
              side,
              0,
              y,
              height,
              height,
            )
          } else artwork(c, art(child), 0, y, height)
          x = height + 7
        }
        const artist =
          song?.artist ?? child?.artist ?? child?.book?.artist ?? child?.songs?.[0]?.artist
        let duration = child?.duration
        if (back && song) duration = localMedia(song.previewUrl ?? song.file, false).duration
        if (child?.video) duration = localMedia(child.video, true).duration
        const translated = preferences.label
        let second = artist
        if (back) second = ''
        else if (child?.genreCounts) {
          const [artists, albums] = child.genreCounts
          second =
            artists +
            ' ' +
            translated(artists === 1 ? 'Artist' : 'Artists') +
            ', ' +
            albums +
            ' ' +
            translated(albums === 1 ? 'Album' : 'Albums')
        } else if (child?.launches !== undefined) {
          const plays = child.launches
          second = translated(
            plays === 0 ? 'Never Played' : plays === 1 ? 'Played Once' : 'Played # Times',
          ).replace('#', String(plays))
        } else if (movie && duration) second = mediaTime(duration)
        else if (child?.songs?.[0]?.kind === 'podcast')
          second =
            child.songs.length + ' ' + translated(child.songs.length === 1 ? 'Episode' : 'Episodes')
        else if (child?.category === 'playlist' && child.songs)
          second = child.songs.length + ' ' + translated('Songs')
        const text = song?.title ?? child?.name ?? ''
        if (back && duration)
          label(c, mediaTime(duration), right - 7, y + height / 2 + 5, 54, 13, main, 'right')
        if (movie) {
          c.strokeStyle = main
          c.lineWidth = 1.5
          c.strokeRect(right - 19, y + height / 2 - 5, 12, 8)
          c.fillStyle = main
          c.fillRect(right - 16, y + height / 2 + 5, 6, 1)
        }
        const max = right - x - (back ? 61 : arrow || movie ? 23 : 7)
        label(
          c,
          child?.category === 'playlist' || child?.action ? preferences.label(text) : text,
          x,
          y + (second ? height / 2 - 2 : height / 2 + 5),
          max,
          15,
          main,
          'left',
        )
        if (second) label(c, second, x, y + height / 2 + 15, max, 13, sub, 'left', false)
        if (arrow && selected) chevron(c, right, y + height / 2)
      }
      if (count > rows) scrollbar(c, right, top, rows, count, first)
      c.restore()
    })
    lcd.requestPaint(back && direction === 'forward' ? 'flip' : direction)
  }
  function status(message: string, phase: 'error' | 'loading', direction: Direction) {
    lcd.setRenderer((c) => {
      c.fillStyle = 'white'
      c.fillRect(0, 0, 320, 240)
      header(c, title.textContent ?? '', state)
      if (phase === 'loading') {
        c.save()
        c.translate(160, 110)
        if (!motion.matches) {
          c.rotate((Math.floor(performance.now() / 90) * Math.PI) / 6)
          clearTimeout(timer)
          timer = window.setTimeout(() => lcd.requestPaint(), 90)
        }
        for (let i = 1; i <= 12; i++) {
          c.rotate(Math.PI / 6)
          c.globalAlpha = i / 12
          c.fillStyle = '#415263'
          c.fillRect(-1, -14, 2, 6)
        }
        c.restore()
      } else label(c, '!', 160, 118, 40, 25, '#5b6e81')
      label(c, message, 160, 148, 300, 15, '#37404b')
    })
    lcd.requestPaint(direction)
  }
  function panel(heading: string, direction: Direction, paint: (c: Canvas) => void) {
    lcd.setRenderer((c) => {
      c.fillStyle = gradient(c, 20, 220, '#669de7', '#365b92', '#142541')
      c.fillRect(0, 20, 320, 220)
      header(c, heading, state, 320, true)
      paint(c)
    })
    lcd.requestPaint(direction)
  }
  function editor(
    title: string,
    fields: (readonly [string, string])[],
    active: number,
    direction: Direction,
  ) {
    panel(title, direction, (c) => {
      fields.forEach(([name, value], i) => {
        const x = 160 + (i - (fields.length - 1) / 2) * 98
        label(c, name, x, 95, 92, 15, 'white')
        c.fillStyle = i === active ? gradient(c, 108, 44, '#80ccff', '#1270cc') : '#162e51'
        c.beginPath()
        c.roundRect(x - 44, 108, 88, 44, 6)
        c.fill()
        label(c, value.padStart(2, '0'), x, 138, 80, 24, 'white')
      })
    })
  }
  function deviceInfo(
    entries: [string, string][],
    page: number,
    preferences: Settings,
    direction: Direction,
  ) {
    panel('iPod', direction, (c) => {
      c.fillStyle = gradient(c, 53, 45, '#152d5433', '#16346077')
      c.fillRect(0, 53, 320, 45)
      c.save()
      c.translate(128, 44)
      c.scale(2.65, 2.65)
      c.fillStyle = gradient(c, 0, 23, '#fff', '#bacfe7', '#fff')
      c.fill(appleMark)
      c.restore()
      const used = (mediaBytes / 2 ** 30).toFixed(1) + ' GB ' + preferences.label('Used')
      const free =
        ((capacity - mediaBytes) / 2 ** 30).toFixed(1) + ' GB ' + preferences.label('Free')
      label(c, used, 63, 80, 118, 14, 'white')
      label(c, free, 257, 80, 118, 14, 'white')
      if (page === 0) {
        c.fillStyle = gradient(c, 127, 24, '#bbcee1', '#fff', '#a2b9cf')
        c.beginPath()
        c.roundRect(14, 127, 292, 24, 12)
        c.fill()
        c.save()
        c.clip()
        let x = 14
        for (const [bytes, color] of [
          [__AUDIO_BYTES__, '#339bf6'],
          [__VIDEO_BYTES__, '#67b5af'],
          [__PHOTO_BYTES__, '#99c349'],
          [__OTHER_BYTES__, '#d29279'],
        ] as const) {
          const width = (bytes * 292) / capacity
          c.fillStyle = color
          c.fillRect(x, 127, width, 24)
          x += width
        }
        c.restore()
        ;['Audio', 'Video', 'Photos', 'Other'].forEach((text, i) => {
          c.fillStyle = ['#339bf6', '#67b5af', '#99c349', '#d29279'][i]
          c.fillRect(9 + i * 77, 173, 11, 11)
          label(c, preferences.label(text), 23 + i * 77, 184, 60, 13, 'white', 'left')
        })
      } else if (page === 1) {
        entries.forEach(([key, value], i) => {
          const x = i < 3 ? 10 : 171,
            y = 141 + (i % 3) * 24
          label(c, key, x, y, 100, 14, 'white', 'left')
          label(c, value, x + 138, y, 65, 14, 'white', 'right')
        })
      } else {
        ;[
          ['Version', __APP_VERSION__],
          ['Serial Number', '—'],
          ['Model', 'A1238'],
        ].forEach(([key, value], i) => {
          label(c, preferences.label(key), 25, 138 + i * 25, 160, 15, 'white', 'left')
          label(c, value, 295, 138 + i * 25, 100, 15, 'white', 'right')
        })
      }
      for (let i = 0; i < 3; i++) {
        c.fillStyle = page === i ? 'white' : '#0b193c'
        c.beginPath()
        c.arc(145 + i * 15, 222, 4, 0, 2 * Math.PI)
        c.fill()
      }
    })
  }
  function level(menu: Menu, p: Settings, direction: Direction) {
    const volume = menu === p.volume
    panel(p.label(menu.name), direction, (c) => {
      c.fillStyle = gradient(c, 114, 39, '#395071', '#0a1427', '#182c49')
      c.beginPath()
      c.roundRect(21, 114, 278, 39, 6)
      c.fill()
      for (const x of [44, 276]) {
        c.save()
        c.translate(x, 133)
        c.fillStyle = c.strokeStyle = '#edf4ff'
        c.lineWidth = 2
        if (volume) {
          c.fill(new Path2D('M-9 -4 H-5 L1 -10 V10 L-5 4 H-9 Z'))
          if (x > 160) c.stroke(new Path2D('M4 -4 Q8 0 4 4 M8 -7 Q15 0 8 7'))
        } else {
          c.font = (x > 160 ? 26 : 16) + 'px Arial'
          c.textAlign = 'center'
          c.fillText('☀', 0, 7)
        }
        c.restore()
      }
      const fraction = menu.level!() / 100
      c.fillStyle = '#091021'
      c.fillRect(66, 128, 188, 9)
      c.fillStyle = gradient(c, 129, 6, '#d8f3ff', '#6bb7fa')
      c.fillRect(67, 129, 186 * (volume ? p.playbackVolume : fraction), 6)
      if (volume) {
        const x = 67 + 186 * fraction
        c.fillStyle = '#fff'
        c.beginPath()
        c.moveTo(x, 138)
        c.lineTo(x - 5, 145)
        c.lineTo(x + 5, 145)
        c.fill()
        label(c, p.label('Press Play to Lock Volume Limit'), 160, 213, 300, 16, 'white')
      }
    })
  }
  function combination(
    lock: ReturnType<typeof makeScreenLock>['display'],
    p: Settings,
    direction: Direction,
  ) {
    panel(
      p.label(
        lock.mode === 'locked'
          ? 'Screen Lock'
          : lock.mode === 'verify'
            ? 'Confirm Combination'
            : 'Enter Combination',
      ),
      direction,
      (c) => {
        c.save()
        if (lock.mode === 'locked') c.translate(95, 10)
        c.lineWidth = 11
        c.strokeStyle = gradient(c, 53, 55, '#fbfdff', '#8ca3bf', '#334761')
        c.beginPath()
        c.arc(65, 91, 31, Math.PI, 2 * Math.PI)
        c.lineTo(96, 118)
        c.moveTo(34, 91)
        c.lineTo(34, 118)
        c.stroke()
        const metal = c.createLinearGradient(18, 0, 112, 0)
        metal.addColorStop(0, '#78838a')
        metal.addColorStop(0.44, '#e8e7d7')
        metal.addColorStop(1, '#8d9794')
        c.fillStyle = metal
        c.beginPath()
        c.roundRect(19, 101, 92, 75, 6)
        c.fill()
        if (lock.mode === 'locked') {
          c.fillStyle = '#32363f'
          c.beginPath()
          c.arc(65, 130, 9, 0, 2 * Math.PI)
          c.fill()
          c.fillRect(61, 130, 8, 27)
        }
        c.restore()
        if (lock.mode === 'locked') return
        c.fillStyle = gradient(c, 112, 42, '#273b5d', '#040e23', '#182b4c')
        c.fillRect(111, 112, 188, 42)
        lock.digits.forEach((digit, i) => {
          const x = 135 + 46 * i
          if (lock.mode !== 'confirm' && i === lock.cursor) {
            c.fillStyle = gradient(c, 113, 40, '#1a407e', '#579fff', '#143567')
            c.fillRect(x - 20, 113, 40, 40)
          }
          label(c, String(digit), x, 144, 35, 30, lock.incorrect ? '#ff7c78' : 'white')
        })
        const text = lock.incorrect
          ? p.label('Incorrect combination')
          : lock.mode === 'confirm'
            ? p.label(lock.cancel ? 'Cancel' : 'Lock')
            : lock.message
        label(c, text, 160, 213, 300, 16, 'white')
      },
    )
  }
  let previewRow: Menu | undefined
  let previewStart = 0
  function timerScreen(watch: ReturnType<typeof makeStopwatch>, p: Settings, direction: Direction) {
    panel(p.label('Stopwatch'), direction, (c) => {
      const snapshot = watch.snapshot()
      label(c, snapshot.total, 160, 89, 302, 46, 'white')
      snapshot.laps.forEach(([lap, duration], i) => {
        const y = 130 + i * 34
        label(c, lap, 26, y, 115, 17, '#dceaff', 'left')
        label(c, duration, 294, y, 155, 19, 'white', 'right')
      })
    })
  }
  function worldClock(row: Menu, preferences: Settings, direction: Direction) {
    lcd.setRenderer((c) => drawWorldClock(c, row, preferences))
    lcd.requestPaint(direction)
  }
  function split(
    kind: 'menu' | 'extras' | 'settings' | 'account' | 'picker',
    rows: Menu[],
    index: number,
    first: number,
    albums: Menu[],
    preferences: Settings,
    direction: Direction,
    preview?: { picker: Menu } | { watch: ReturnType<typeof makeStopwatch> },
  ) {
    const picker = preview && 'picker' in preview ? preview.picker : undefined
    const watch = preview && 'watch' in preview ? preview.watch : undefined
    const isSettings = kind === 'settings' || kind === 'picker'
    const selected = rows[index]
    const photos = selected.name === 'Photos' || selected.name === 'Photo Library'
    const video = videoSections.includes(selected.name)
    const podcast = selected.name === 'Podcasts'
    const categories = selected.name === 'Videos' ? (selected.children ?? []) : [selected]
    const clips = video
      ? categories.flatMap((category) =>
          category.name === 'Video Playlists'
            ? (category.children?.flatMap((list) => list.children ?? []) ?? [])
            : (category.children ?? []),
        )
      : []
    const frames = Array.from(
      new Map(
        clips
          .filter((clip) => clip.video || clip.artwork)
          .map((clip) => [clip.video ?? clip.artwork, clip]),
      ).values(),
    )
    const count = video ? frames.length : podcast ? 0 : albums.length
    const settings = selected.name.includes('Settings')
    const shuffle = selected.name === 'Shuffle Songs'
    const moving =
      !watch &&
      !shuffle &&
      kind === 'menu' &&
      !motion.matches &&
      !settings &&
      selected.name !== 'Now Playing' &&
      count > 0
    if (previewRow !== selected) {
      previewRow = selected
      previewStart = performance.now()
    }
    lcd.setRenderer((c) => {
      const elapsed = moving ? performance.now() - previewStart : 0
      const offset = count ? Math.floor(elapsed / 8000) % count : 0
      const phase =
        count === 1 && video
          ? (1 - Math.cos((elapsed * Math.PI) / 8000)) / 2
          : (elapsed % 8000) / 8000
      if (selected.name === 'Date & Time') {
        clearTimeout(timer)
        timer = window.setTimeout(
          () => lcd.requestPaint(),
          60000 - (preferences.now().getTime() % 60000),
        )
      }
      if (moving) {
        clearTimeout(timer)
        timer = window.setTimeout(() => lcd.requestPaint(), document.hidden ? 1000 : 65)
      }
      c.fillStyle = '#fff'
      c.fillRect(0, 0, 320, 240)
      c.save()
      c.beginPath()
      c.rect(160, 0, 160, 240)
      c.clip()
      if (watch) {
        const { ms, total, running } = watch.snapshot()
        drawStopwatch(c, ms, total, running)
        if (running) {
          clearTimeout(timer)
          timer = window.setTimeout(() => lcd.requestPaint(), document.hidden ? 1000 : 66)
        }
      } else if (picker) settingsPreview(c, picker, preferences, selected.name)
      else if (selected === preferences.videoSettings) {
        settingsPreview(c, selected.children![2], preferences)
      } else if (
        kind === 'settings' ||
        selected.name === 'Settings' ||
        selected.name === 'Slideshow Settings'
      )
        settingsPreview(c, selected, preferences)
      else if (kind === 'account') {
        c.fillStyle = gradient(c, 0, 240, '#ff6a78', '#e51e44')
        c.fillRect(160, 0, 160, 240)
        label(c, '♫', 240, 126, 120, 74, 'white')
        label(c, 'Apple Music', 240, 160, 146, 17, 'white')
      } else if (selected.name === 'Video Settings') {
        settingsPreview(c, selected.children![0], preferences)
      } else if (kind === 'extras') {
        drawExtra(c, selected, preferences)
        clearTimeout(timer)
        timer = window.setTimeout(
          () => lcd.requestPaint(),
          60000 - (preferences.now().getTime() % 60000),
        )
      } else if (shuffle) {
        settingsBackground(c)
        label(c, 'iPod', 240, 37, 145, 17, 'white')
        c.save()
        c.translate(240, 117)
        c.scale(1.36, 1.36)
        c.lineWidth = 8
        c.strokeStyle = gradient(c, -26, 52, '#f7fdff', '#a7c6e3')
        c.stroke(new Path2D(settingIcons.Shuffle))
        c.restore()
        label(c, albums[0].value!() + ' ' + preferences.label('Songs'), 240, 214, 145, 16, 'white')
      } else if (!count && !video && !podcast && !photos) {
        mediaIcon(c, 'Music', preferences.label('No Music'))
      } else if (podcast || (video && !count)) {
        const total = podcast
          ? selected.children?.length
          : clips.filter((item) => item.video || item.category === 'track').length
        const message =
          clips.find((item) => item.status)?.name ??
          (total
            ? total + ' ' + preferences.label(selected.name)
            : preferences.label('No ' + selected.name))
        mediaIcon(c, selected.name, message)
      } else {
        const album = albums[offset]
        const previewAt = (i: number) => {
          if (!video) return art(albums[i])
          const clip = frames[i]
          return clip.video ? localMedia(clip.video, true).still : image(clip.artwork)
        }
        function drawPreview(i: number, progress: number) {
          const preview = previewAt(i)
          const size = 240 + progress * 18
          if (!video && !photos) {
            artwork(
              c,
              preview instanceof HTMLImageElement ? preview : undefined,
              116 + progress * 22,
              120 - size / 2,
              size,
            )
            return
          }
          if (!preview?.width) {
            c.fillStyle = '#000'
            c.fillRect(160, 0, 160, 240)
            return
          }
          const scale = Math.max(160 / preview.width, size / preview.height)
          const w = preview.width * scale
          const h = preview.height * scale
          c.drawImage(preview, 160 + (160 - w) * (0.55 - progress * 0.1), (240 - h) / 2, w, h)
        }
        drawPreview(offset, phase)
        if (moving && count > 1 && phase > 0.7) {
          const nextIndex = (offset + 1) % count
          const next = previewAt(nextIndex)
          if (next?.width && phase > 0.78) {
            c.globalAlpha = (phase - 0.78) / 0.22
            drawPreview(nextIndex, 0)
            c.globalAlpha = 1
          }
        }
        if (selected.name === 'Now Playing' && album && !album.action) {
          c.fillStyle = gradient(c, 162, 78, '#0000', '#0009', '#000d')
          c.fillRect(160, 162, 160, 78)
          label(c, album.name, 240, 211, 146, 14, 'white')
          label(c, album.artist ?? album.songs?.[0]?.artist ?? '', 240, 228, 146, 12, '#eee')
        }
      }
      c.restore()
      const divider = c.createLinearGradient(160, 0, 178, 0)
      divider.addColorStop(0, '#0006')
      divider.addColorStop(1, '#0000')
      c.fillStyle = divider
      c.fillRect(160, 0, 18, 240)
      const right = !isSettings && rows.length > 9 ? 148 : 160
      for (let i = first; i < Math.min(first + 9, rows.length); i++) {
        const y = 20 + Math.round((220 * (i - first)) / 9)
        if (i === index) {
          highlight(c, y, 220 / 9, right)
          if (
            rows[i].children ||
            rows[i].songs ||
            rows[i].level ||
            rows[i].notice ||
            rows[i].pages ||
            ['Now Playing', 'About'].includes(rows[i].name)
          )
            chevron(c, right, y + 12)
        }
        const value = picker ? '' : rows[i].value?.()
        const color = i === index ? 'white' : isSettings ? '#192034' : '#101114'
        const suffix = value ? preferences.label(value) : ''
        const space = suffix ? Math.min(66, suffix.length * (kind === 'settings' ? 9 : 7) + 5) : 0
        label(
          c,
          preferences.label(rows[i].name),
          picker ? 10 : 5,
          y + 17,
          right - (isSettings ? 16 : 22) - space,
          isSettings ? 14.5 : 15,
          color,
          'left',
        )
        if (suffix)
          label(
            c,
            suffix,
            right - (kind === 'settings' ? 7 : 18),
            y + 17,
            space,
            kind === 'settings' ? 14 : 12,
            kind === 'settings' && i !== index ? '#14529f' : color,
            'right',
            kind === 'settings',
          )
      }
      if (right < 160) scrollbar(c, right, 20, 9, rows.length, first)
      header(c, title.textContent ?? '', state, 160)
    }, 'split')
    lcd.requestPaint(direction)
  }
  return {
    split,
    worldClock,
    timerScreen,
    searchList,
    libraryList,
    editor,
    deviceInfo,
    combination,
    level,
    status,
    flow,
    stop,
    reset() {
      stop()
      previewRow = undefined
      images.clear()
      previous = undefined
    },
  }
}

import type { Settings } from './settings'
import type { Menu } from './display'
import type { makeLcdSurface } from './lcd-surface'
import photo from '../assets/photos/breakdance-blue.webp'
import film from '../assets/photos/campaign-pink.webp'
import rock from '../assets/photos/rock-yellow.webp'
import hipHop from '../assets/photos/hip-hop-green.webp'
import stereo from '../assets/photos/stereo-rock-jump.webp'
import saturday from '../assets/photos/saturday-blue.webp'

const filmPosters: Record<string, string[]> = {
  Videos: [film, rock, hipHop, stereo, saturday],
  Movies: [rock, hipHop, photo, stereo, saturday],
  'Music Videos': [stereo, film, hipHop],
  'TV Shows': [saturday, photo, rock],
  'Video Podcasts': [hipHop, stereo, saturday],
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

function header(c: Canvas, title: string, indicator: HTMLElement, width = 320) {
  const { state, hold } = indicator.dataset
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
  c.save()
  c.translate(width - 320, 0)
  c.fillStyle = '#434b52'
  c.fillRect(290, 5, 20, 10)
  c.fillRect(310, 8, 2, 4)
  c.fillStyle = gradient(c, 6, 8, '#c4f389', '#50a029')
  c.fillRect(291, 6, 18, 8)
  if (hold === 'true') {
    c.fillStyle = c.strokeStyle = '#51575e'
    c.lineWidth = 1.5
    c.beginPath()
    c.arc(265, 8, 3, Math.PI, 2 * Math.PI)
    c.stroke()
    c.fillRect(261, 8, 8, 7)
  }
  c.fillStyle = gradient(c, 4, 12, '#87d7ff', '#007dc4')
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
  const x = 160 + turn * 84 + distance * 28
  const size = 138 - 30 * Math.abs(turn)
  const y = 103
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

function gear(c: Canvas) {
  c.save()
  c.translate(242, 127)
  c.fillStyle = gradient(c, -60, 120, '#e9eef1', '#899298', '#c9d1da')
  c.strokeStyle = '#707987'
  c.lineWidth = 1
  c.beginPath()
  for (let i = 0; i < 64; i++) {
    const angle = (i * Math.PI) / 32
    const r = i % 4 < 2 ? 60 : 50
    c.lineTo(r * Math.cos(angle), r * Math.sin(angle))
  }
  c.closePath()
  c.moveTo(24, 0)
  c.arc(0, 0, 24, 0, 2 * Math.PI)
  c.shadowColor = '#0006'
  c.shadowBlur = 10
  c.shadowOffsetY = 5
  c.fill('evenodd')
  c.stroke()
  c.restore()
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

const hints: Record<string, string> = {
  About: 'View the model and library details.',
  'Apple Music': 'Sign in to use your Apple Music library. Sign out to return to local music.',
  'Main Menu': 'Choose the items shown on the main menu.',
  Shuffle: 'Play songs or albums in random order.',
  Repeat: 'Repeat one song or the entire list.',
  'Volume Limit': 'Set the maximum playback volume.',
  'Backlight Timer': 'Choose how long the backlight stays on.',
  Brightness: 'Adjust the brightness of the display.',
  Audiobooks: 'Change the playback speed for audiobooks.',
  EQ: 'Choose an equalizer preset for music.',
  Compilations: 'Show compilations in the Music menu.',
  'Sound Check': 'Use track gain to even out volume.',
  Clicker: 'Turn the Click Wheel sound on or off.',
  'Date & Time': 'Set the clock, time zone and time format.',
  Contacts: 'Choose the order of contact names.',
  Language: 'Choose a language for the menus.',
  Legal: 'View trademark and license information.',
  'Reset All Settings': 'Restore the default settings.',
}
const chineseHints: Record<string, string> = {
  About: '查看机型和资料库信息。',
  'Apple Music': '登录后使用 Apple Music 资料库。退出后恢复本地音乐和视频。',
  'Main Menu': '选择要在主菜单中显示的项目。',
  Shuffle: '随机播放歌曲或专辑。',
  Repeat: '重复播放一首歌或整个列表。',
  'Volume Limit': '限制播放时的最大音量。',
  'Backlight Timer': '设置背光保持点亮的时间。',
  Brightness: '调节屏幕亮度。',
  Audiobooks: '调整有声书的播放速度。',
  EQ: '为音乐选择均衡器预设。',
  Compilations: '在音乐菜单中显示精选集。',
  'Sound Check': '平衡不同歌曲的音量。',
  Clicker: '打开或关闭点按轮的声音。',
  'Date & Time': '设置时钟、时区和时间格式。',
  Contacts: '选择联系人姓名的显示顺序。',
  Language: '选择菜单使用的语言。',
  Legal: '查看商标和许可信息。',
  'Reset All Settings': '恢复默认设置。',
}
function help(c: Canvas, row: Menu, preferences: Settings) {
  c.fillStyle = gradient(c, 0, 240, '#f9fafb', '#d7dee5')
  c.fillRect(160, 0, 160, 240)
  c.save()
  c.translate(240, 66)
  c.scale(0.58, 0.58)
  c.translate(-242, -127)
  gear(c)
  c.restore()
  label(c, preferences.label(row.name), 240, 128, 144, 15, '#2c3641')
  const value = row.value?.()
  const chinese = preferences.locale === 'zh-CN'
  const detail = chinese
    ? chineseHints[row.name]
    : preferences.locale === 'en'
      ? hints[row.name]
      : undefined
  if (value) label(c, preferences.label(value), 240, 148, 142, 14, '#505f6c')
  if (!detail) return
  c.font = '13px Arial'
  let line = '',
    y = value ? 171 : 154
  for (const word of detail.split(chinese ? '' : ' ')) {
    if (c.measureText(line + word).width > 134) {
      c.fillText(line.trim(), 240, y)
      line = ''
      y += 16
    }
    line += word + (chinese ? '' : ' ')
  }
  c.fillText(line.trim(), 240, y)
}
function gamePreview(c: Canvas, name: string, caption: string) {
  c.fillStyle = gradient(c, 0, 240, '#52657a', '#172537')
  c.fillRect(160, 0, 160, 240)
  c.save()
  c.translate(240, 114)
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
  } else {
    c.rotate(-0.24)
    c.fillStyle = 'white'
    c.beginPath()
    c.roundRect(-40, -40, 80, 80, 15)
    c.fill()
    c.fillStyle = '#252634'
    for (const [x, y] of [
      [-22, -22],
      [22, -22],
      [0, 0],
      [-22, 22],
      [22, 22],
    ]) {
      c.beginPath()
      c.arc(x, y, 7, 0, Math.PI * 2)
      c.fill()
    }
  }
  c.restore()
  label(c, caption, 240, 203, 144, 15, 'white')
}

export function makeClassicScreen(
  lcd: ReturnType<typeof makeLcdSurface>,
  title: HTMLElement,
  state: HTMLElement,
) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const images = new Map<string, HTMLImageElement>()
  const planes = new WeakMap<HTMLImageElement, HTMLCanvasElement>()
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
    return image(local ? import.meta.env.BASE_URL + local : album?.artwork)
  }
  function stop() {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
    lcd.setRenderer()
  }
  function flow(albums: Menu[], index: number, direction: Direction) {
    const start = performance.now()
    const from = previous === albums && !direction && !motion.matches ? position : index
    previous = albums
    lcd.setRenderer((c) => {
      const t = Math.min(1, (performance.now() - start) / 230)
      position = index + (from - index) * (1 - t) ** 3
      c.fillStyle = gradient(c, 20, 220, '#111418', '#35393c', '#050506', '#000')
      c.fillRect(0, 0, 320, 240)
      const entries = []
      for (
        let i = Math.max(0, Math.round(position) - 4);
        i <= Math.min(albums.length - 1, Math.round(position) + 4);
        i++
      )
        entries.push({ img: art(albums[i]), d: i - position })
      entries.sort((a, b) => Math.abs(b.d) - Math.abs(a.d))
      for (const item of entries) cover(c, flowPlane(item.img), item.d)
      const album = albums[index]
      label(c, album.name, 160, 208, 304, 16, 'white')
      label(c, album.artist ?? album.songs?.[0]?.artist ?? '', 160, 228, 304, 14, '#c6cbd0')
      header(c, title.textContent ?? '', state)
      cancelAnimationFrame(frame)
      if (t < 1 && from !== index) frame = requestAnimationFrame(() => lcd.requestPaint())
    })
    lcd.requestPaint(direction === 'back' ? 'unflip' : direction)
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
      const top = back ? 60 : 20
      const height = (240 - top) / rows
      const right = count > rows ? 308 : 320
      c.fillStyle = 'white'
      c.fillRect(0, 0, 320, 240)
      header(c, title.textContent ?? '', state)
      if (back) {
        c.fillStyle = gradient(c, 20, 40, '#6585ad', '#789ab3')
        c.fillRect(0, 20, 320, 40)
        label(c, menu.name, 8, 37, 304, 15, 'white', 'left')
        label(c, menu.artist ?? menu.songs?.[0]?.artist ?? '', 8, 53, 304, 12, 'white', 'left')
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
        if (!back && child && (child.category === 'album' || child.book || child.artwork)) {
          artwork(c, art(child), 4, y + 2, height - 4)
          x = height + 7
        }
        const artist =
          song?.artist ?? child?.artist ?? child?.book?.artist ?? child?.songs?.[0]?.artist
        const second = back
          ? ''
          : child?.category === 'playlist' && child.songs
            ? child.songs.length + ' ' + preferences.label('Songs')
            : menu.name === 'Songs'
              ? [artist, song?.album ?? child?.albumTitle].filter(Boolean).join(' · ')
              : artist
        const text = song?.title ?? child?.name ?? ''
        const max = right - x - (arrow ? 21 : 7)
        label(
          c,
          child?.category === 'playlist' || child?.action ? preferences.label(text) : text,
          x,
          y + (second ? 18 : height / 2 + 5),
          max,
          15,
          main,
          'left',
        )
        if (second) label(c, second, x, y + 34, max, 13, sub, 'left', false)
        if (arrow && selected) chevron(c, right, y + height / 2)
      }
      if (count > rows) scrollbar(c, right, top, rows, count, first)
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
  function deviceInfo(entries: [string, string][], direction: Direction) {
    lcd.setRenderer((c) => {
      c.fillStyle = 'white'
      c.fillRect(0, 0, 320, 240)
      header(c, title.textContent ?? '', state)
      label(c, 'iPod classic', 160, 55, 300, 20, '#252932')
      label(c, '80 GB  ·  2007  ·  A1238', 160, 76, 300, 13, '#5a6470')
      entries.forEach(([key, value], i) => {
        const y = 92 + i * 28
        c.fillStyle = i % 2 ? '#fff' : '#eef2f5'
        c.fillRect(0, y, 320, 28)
        label(c, key, 10, y + 19, 142, 14, '#222', 'left')
        label(c, value, 310, y + 19, 155, 14, '#505c67', 'right')
      })
    })
    lcd.requestPaint(direction)
  }
  let previewRow: Menu | undefined
  let previewStart = 0
  function split(
    kind: 'menu' | 'settings' | 'games' | 'account',
    rows: Menu[],
    index: number,
    first: number,
    albums: Menu[],
    preferences: Settings,
    direction: Direction,
  ) {
    const selected = rows[index]
    const photos = selected.name === 'Photos' || selected.name === 'Photo Library'
    const posters = filmPosters[selected.name]
    const video = !!posters
    const covers = video ? albums.flatMap((item) => (item.artwork ? [item.artwork] : [])) : []
    const frames =
      selected.name === 'Videos' && covers.length
        ? [film, ...covers, ...posters.slice(1)]
        : covers.length
          ? covers
          : posters
    const count = video ? frames.length : albums.length
    const settings = selected.name.includes('Settings')
    const extras = ['Extras', 'Clock', 'Stopwatch', 'Calendar'].includes(selected.name)
    const moving =
      kind === 'menu' &&
      !motion.matches &&
      !settings &&
      !extras &&
      selected.name !== 'Games' &&
      selected.name !== 'Now Playing' &&
      (photos || count > 0)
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
      if (kind === 'settings') help(c, selected, preferences)
      else if (kind === 'games' || selected.name === 'Games')
        gamePreview(c, selected.name, preferences.label(selected.name))
      else if (kind === 'account') {
        c.fillStyle = gradient(c, 0, 240, '#ff6a78', '#e51e44')
        c.fillRect(160, 0, 160, 240)
        label(c, '♫', 240, 126, 120, 74, 'white')
        label(c, 'Apple Music', 240, 160, 146, 17, 'white')
      } else if (settings) gear(c)
      else if (extras) {
        const now = preferences.now()
        const [hours, minutes] = now
          .toLocaleTimeString('en-GB', {
            timeZone: preferences.zone,
            hour: '2-digit',
            minute: '2-digit',
          })
          .split(':')
          .map(Number)
        clearTimeout(timer)
        timer = window.setTimeout(() => lcd.requestPaint(), 60000 - (now.getTime() % 60000))
        c.translate(240, 130)
        c.strokeStyle = '#333b45'
        c.lineWidth = 5
        c.beginPath()
        c.arc(0, 0, 65, 0, 2 * Math.PI)
        c.stroke()
        for (let i = 0; i < 12; i++) {
          c.rotate(Math.PI / 6)
          c.fillStyle = '#31353a'
          c.fillRect(-1, -59, 2, 7)
        }
        c.save()
        c.rotate(((hours + minutes / 60) * Math.PI) / 6)
        c.fillRect(-2, -35, 4, 41)
        c.restore()
        c.rotate((minutes * Math.PI) / 30)
        c.fillRect(-1.5, -50, 3, 56)
      } else {
        const album = albums[offset]
        const previewAt = (i: number) =>
          photos ? image(photo) : video ? image(frames[i]) : art(albums[i])
        function drawPreview(i: number, progress: number) {
          const preview = previewAt(i)
          const size = 240 + progress * 18
          if (!preview?.naturalWidth || !(video || photos)) {
            artwork(c, preview, 116 + progress * 22, 120 - size / 2, size)
            return
          }
          // Crop to the pane without stretching. Keep the campaign poster's footer out of view.
          const campaign = video && frames[i] === film
          const scale = Math.max(
            160 / preview.naturalWidth,
            (campaign ? size + 22 : size) / preview.naturalHeight,
          )
          const w = preview.naturalWidth * scale
          const h = preview.naturalHeight * scale
          const focus = (campaign ? 0.68 : 0.55) - progress * 0.1
          c.drawImage(preview, 160 + (160 - w) * focus, campaign ? 0 : (240 - h) / 2, w, h)
        }
        drawPreview(offset, phase)
        if (moving && !photos && count > 1 && phase > 0.7) {
          const nextIndex = (offset + 1) % count
          const next = previewAt(nextIndex)
          if (next?.naturalWidth && phase > 0.78) {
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
      const right = rows.length > 9 ? 148 : 160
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
        const value = rows[i].value?.()
        const color = i === index ? 'white' : '#101114'
        const suffix = value ? preferences.label(value) : ''
        const space = suffix ? Math.min(60, suffix.length * 7 + 5) : 0
        label(c, preferences.label(rows[i].name), 5, y + 17, right - 22 - space, 15, color, 'left')
        if (suffix) label(c, suffix, right - 18, y + 17, space, 12, color, 'right', false)
      }
      if (right < 160) scrollbar(c, right, 20, 9, rows.length, first)
      header(c, title.textContent ?? '', state, 160)
    })
    lcd.requestPaint(direction)
  }
  return {
    split,
    libraryList,
    deviceInfo,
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

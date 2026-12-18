import * as T from 'three'
import { body } from './case-geometry'
import { artwork } from './materials'
import { appleMark } from './apple-mark'
import fontUrl from '../assets/ChicagoKare-Regular.woff2?url'
export type Playback = {
  track: { name: string; artistName: string; albumName: string }
  position: string
  elapsed: number
  duration: number
  scrubbing: boolean
  volume?: number
  paused: boolean
  error: string
}

function time(value: number) {
  return Math.floor(value / 60) + ':' + String(Math.floor(value % 60)).padStart(2, '0')
}
export function originalLCD(refresh: () => void) {
  const map = artwork(640, 512, () => {})
  const c = (map.image as HTMLCanvasElement).getContext('2d')!
  c.scale(4, 4)
  const screen = new T.Mesh(
    new T.PlaneGeometry(body.lcdWidth, body.lcdWidth * 0.81),
    new T.MeshPhysicalMaterial({
      color: 0x040404,
      emissive: 0xffffff,
      emissiveMap: map,
      roughness: 0.34,
      clearcoat: 0.12,
      toneMapped: false,
    }),
  )
  const font = new FontFace('ScrollLCD', 'url("' + fontUrl + '")')
  ;(document.fonts as FontFaceSet & Set<FontFace>).add(font)
  void font
    .load()
    .then(refresh)
    .catch(() => {})
  const announce = document.createElement('span')
  announce.className = 'lcd-announcement'
  announce.setAttribute('role', 'status')
  document.body.append(announce)
  let ink = '',
    paper = ''
  function text(
    s: string,
    x: number,
    y: number,
    align: CanvasTextAlign = 'left',
    width = 142,
    size = 14.75,
  ) {
    c.textAlign = align
    c.font = size + 'px ScrollLCD, sans-serif'
    if (c.measureText(s).width > width) {
      const chars = Array.from(s)
      while (chars.length && c.measureText(chars.join('') + '...').width > width) chars.pop()
      s = chars.join('') + '...'
    }
    c.save()
    c.strokeStyle = c.fillStyle
    c.lineWidth = 0.27
    c.strokeText(s, x, y)
    c.fillText(s, x, y)
    c.restore()
  }
  function begin(lit: boolean) {
    ink = lit ? '#4c5260' : '#413f40'
    paper = lit ? '#cee1fa' : '#bab9b1'
    const gradient = c.createLinearGradient(0, 0, 160, 72)
    gradient.addColorStop(0, lit ? '#adbfd5' : '#a5a49a')
    gradient.addColorStop(0.72, paper)
    gradient.addColorStop(1, lit ? '#e5f2ff' : '#cbc9c3')
    c.fillStyle = gradient
    c.fillRect(0, 0, 160, 128)
    c.lineWidth = 1
    c.strokeStyle = c.fillStyle = ink
  }
  function header(title: string, state: string, locked: boolean) {
    text(title, 80, 15, 'center', 102)
    if (locked) {
      c.strokeRect(10, 6, 5, 6)
      c.fillRect(8, 9, 9, 6)
    } else if (state === 'pause') {
      c.fillRect(9, 6, 3, 9)
      c.fillRect(14, 6, 3, 9)
    } else if (state === 'play') c.fill(new Path2D('M9 5L18 10L9 15Z'))
    // The outline steps around a hollow terminal. Leave a gap after the fourth bar.
    c.save()
    c.translate(135.5, 6.5)
    c.stroke(new Path2D('M0 0H17.5V3H18.75V6H17.5V9H0Z'))
    for (let i = 0; i < 4; i++) c.fillRect(1.5 + 3.85 * i, 1.5, 2.85, 6)
    c.restore()
    c.fillRect(3, 19.5, 154, 1)
  }
  function row(i: number, label: string, selected: boolean, value?: string, arrow = false) {
    const y = 22 + i * 17.4
    if (selected) {
      c.fillRect(3, y, 154, 17.5)
      c.fillStyle = paper
    }
    text(label, 9.5, y + 13, 'left', arrow ? 128 : value ? 135 - c.measureText(value).width : 141)
    if (value) text(value, 149, y + 13, 'right')
    if (arrow) {
      c.save()
      c.strokeStyle = c.fillStyle
      c.lineWidth = 1.8
      c.translate(144, y + 4.2)
      c.stroke(new Path2D('M0 0L4 4.5L0 9'))
      c.restore()
    }
    c.fillStyle = ink
  }
  function playing(player: Playback, shuffle: boolean, repeat: number) {
    const song = player.track
    text(player.position, 9, 33, 'left', 90, 11.5)
    c.save()
    c.translate(139, 26)
    c.lineWidth = 1.5
    if (shuffle) {
      c.stroke(new Path2D('M0 2H2L8 7H10 M0 7H2L8 2H10'))
      c.fill(new Path2D('M8 0L11.5 2L8 4Z M8 5L11.5 7L8 9Z'))
      c.translate(-14, 0)
    }
    if (repeat) {
      c.stroke(new Path2D('M1 4Q1 2 3 2H9 M10 4Q10 7 8 7H3'))
      c.fill(new Path2D('M7 0L10 2L7 4Z M4 5L1 7L4 9Z'))
      if (repeat === 1) {
        c.beginPath()
        c.arc(2.5, 6.8, 2.6, 0, Math.PI * 2)
        c.fill()
        c.fillStyle = paper
        c.fillRect(2, 5.25, 1, 3)
      }
    }
    c.restore()
    text(song.name, 80, 50, 'center')
    text(song.artistName, 80, 67, 'center')
    text(player.error || song.albumName, 80, 83, 'center')
    const volume = player.volume !== undefined
    const x = volume ? 19 : 9,
      y = volume ? 105 : 99,
      w = volume ? 118 : 142
    c.save()
    c.beginPath()
    c.roundRect(x, y, w, 8, 4)
    c.lineWidth = 0.7
    c.stroke()
    c.clip()
    const end = w * (volume ? player.volume! : player.elapsed / (player.duration || 1))
    if (player.scrubbing) {
      c.translate(x + 4 + (end * (w - 8)) / w, y + 4)
      c.rotate(Math.PI / 4)
      c.fillRect(-3, -3, 6, 6)
    } else c.fillRect(x, y, end, 8)
    c.restore()
    if (volume) {
      c.fill(new Path2D('M9 107h2l3 -3v10l-3 -3H9Z M141 107h2l3 -3v10l-3 -3h-2Z'))
      c.stroke(new Path2D('M148 106q3 3 0 6 M150 104q5 5 0 10'))
    } else {
      text(time(player.elapsed), 9, 122)
      text('-' + time(Math.max(0, Math.ceil(player.duration - player.elapsed))), 151, 122, 'right')
    }
  }
  function end(message: string) {
    for (const [x, y, u, v] of [
      [0, 0, 7, 0],
      [0, 0, 0, 7],
      [160, 0, 154, 0],
      [0, 128, 0, 122],
    ]) {
      const g = c.createLinearGradient(x, y, u, v)
      g.addColorStop(0, 'rgba(40,38,40,.38)')
      g.addColorStop(1, 'rgba(40,38,40,0)')
      c.fillStyle = g
      c.fillRect(0, 0, 160, 128)
    }
    if (announce.textContent !== message) announce.textContent = message
    map.needsUpdate = true
  }
  function boot() {
    c.save()
    c.translate(62, 46)
    c.scale(1.5, 1.5)
    c.fill(appleMark)
    c.restore()
  }
  return { screen, begin, boot, header, row, playing, text, end }
}

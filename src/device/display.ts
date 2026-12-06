import * as T from 'three'
import type { PlaceMesh } from './materials'
import { makeLcdSurface } from './lcd-surface'
import { playWheelTick } from './wheel-audio'
import './lcd.css'

// The reference LCD fits nine menu rows below the title bar.
const visibleRows = 9
const sections: Record<string, string[]> = {
  iPod: ['Music', 'Photos', 'Videos', 'Extras', 'Settings', 'Shuffle Songs', 'Now Playing'],
  Music: ['Playlists', 'Artists', 'Albums', 'Songs', 'Genres', 'Composers'],
  Artists: [
    'Air',
    'Alicia Keys',
    'Beck',
    'Björk',
    'Boards of Canada',
    'Cat Power',
    'Daft Punk',
    'David Bowie',
    'De La Soul',
    'Elliott Smith',
    'Feist',
    'Gorillaz',
    'Interpol',
    'J Dilla',
    'Kate Bush',
    'Lauryn Hill',
    'Massive Attack',
    'Miles Davis',
    'Nina Simone',
    'OutKast',
    'Portishead',
    'Radiohead',
    'Sade',
    'Zero 7',
  ],
  Photos: ['Photo Library'],
  Videos: ['Movies', 'Music Videos', 'TV Shows', 'Video Podcasts'],
  Extras: ['Clock', 'Calendars', 'Contacts', 'Notes', 'Games'],
  Settings: ['About'],
}

export function addDisplay(
  place: PlaceMesh,
  sy: number,
  faceZ: number,
  faceplate: T.MeshPhysicalMaterial,
  onPaint: () => void,
) {
  const root = document.createElement('div')
  root.className = 'ipod-lcd'
  const header = document.createElement('header')
  const title = document.createElement('span'),
    battery = document.createElement('i')
  header.append(title, battery)
  const list = document.createElement('ul')
  const body = document.createElement('div')
  body.className = 'lcd-menu-body'
  const track = document.createElement('div')
  track.className = 'lcd-scroll-track'
  track.setAttribute('aria-hidden', 'true')
  const thumb = document.createElement('div')
  track.append(thumb)
  body.append(list, track)
  root.append(header, body)
  const lcd = makeLcdSurface(root, onPaint)
  const display = new T.MeshPhysicalMaterial({
    color: 0,
    emissive: 0xffffff,
    emissiveMap: lcd.texture,
    toneMapped: false,
    ior: faceplate.ior,
    roughness: faceplate.roughness,
  })
  place(new T.Mesh(new T.PlaneGeometry(5.04, 3.78), display), 0, sy, faceZ)
  const history = [{ name: 'iPod', index: 0, first: 0 }]
  const current = () => history[history.length - 1]
  const announce = document.createElement('span')
  announce.className = 'lcd-announcement'
  announce.setAttribute('role', 'status')
  document.body.append(announce)
  function refresh(direction?: 'forward' | 'back') {
    const page = current()
    const { name, index } = page
    title.textContent = name
    list.replaceChildren()
    const items = sections[name] ?? []
    // Keep the window still until the highlight crosses its top or bottom edge.
    page.first = T.MathUtils.clamp(page.first, Math.max(0, index - visibleRows + 1), index)
    track.hidden = items.length <= visibleRows
    if (!track.hidden) {
      thumb.style.height = `${(visibleRows / items.length) * 100}%`
      thumb.style.top = `${(page.first / items.length) * 100}%`
    }
    for (let i = page.first; i < Math.min(items.length, page.first + visibleRows); i++) {
      const label = items[i]
      const row = document.createElement('li')
      row.textContent = label
      row.classList.toggle('selected', i === index)
      if (sections[label] || name === 'Artists') {
        const arrow = document.createElement('span')
        arrow.className = 'lcd-menu-arrow'
        arrow.setAttribute('aria-hidden', 'true')
        row.append(arrow)
      }
      list.append(row)
    }
    if (!items.length) {
      const message = document.createElement('li')
      message.textContent =
        name === 'Now Playing' || name === 'Shuffle Songs'
          ? 'No songs loaded'
          : name === 'About'
            ? 'iPod · 5th generation'
            : 'No items'
      list.append(message)
    }
    announce.textContent = [name, items[index]].filter(Boolean).join(', ')
    lcd.requestPaint(direction)
  }
  refresh()
  return {
    step(delta: number) {
      const page = current(),
        count = sections[page.name]?.length
      if (!count) return
      const next = T.MathUtils.clamp(page.index + delta, 0, count - 1)
      if (next === page.index) return
      page.index = next
      playWheelTick()
      refresh()
    },
    select() {
      const page = current(),
        name = sections[page.name]?.[page.index]
      if (name) {
        playWheelTick()
        history.push({ name, index: 0, first: 0 })
        refresh('forward')
      }
    },
    back() {
      if (history.length > 1) {
        playWheelTick()
        history.pop()
        refresh('back')
      }
    },
  }
}

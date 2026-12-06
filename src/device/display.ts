import * as T from 'three'
import type { PlaceMesh } from './materials'
import { makeLcdSurface } from './lcd-surface'
import { playWheelTick } from './wheel-audio'
import './lcd.css'

const sections: Record<string, string[]> = {
  iPod: ['Music', 'Photos', 'Videos', 'Extras', 'Settings', 'Shuffle Songs', 'Now Playing'],
  Music: ['Playlists', 'Artists', 'Albums', 'Songs', 'Genres', 'Composers'],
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
  root.append(header, list)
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
  const history = [{ name: 'iPod', index: 0 }]
  const current = () => history[history.length - 1]
  const announce = document.createElement('span')
  announce.className = 'lcd-announcement'
  announce.setAttribute('role', 'status')
  document.body.append(announce)
  function refresh() {
    const { name, index } = current()
    title.textContent = name
    list.replaceChildren()
    const items = sections[name] ?? []
    for (const [i, label] of items.entries()) {
      const row = document.createElement('li')
      row.textContent = label
      row.classList.toggle('selected', i === index)
      if (sections[label])
        row.append(Object.assign(document.createElement('b'), { textContent: '›' }))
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
    lcd.requestPaint()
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
        history.push({ name, index: 0 })
        refresh()
      }
    },
    back() {
      if (history.length > 1) {
        history.pop()
        refresh()
      }
    },
  }
}

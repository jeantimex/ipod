import type { Menu } from './display'

const collection = [
  ['particle-tide', 'Particle Tide'],
  ['cobalt-current', 'Cobalt Current'],
  ['amber-fold', 'Amber Fold'],
  ['paper-sea', 'Paper Sea'],
  ['solar-flare', 'Solar Flare'],
  ['lilac-echo', 'Lilac Echo'],
  ['liquid-chrome', 'Liquid Chrome'],
  ['tidal-bloom', 'Tidal Bloom'],
  ['dune-frequency', 'Dune Frequency'],
  ['night-orbit', 'Night Orbit'],
]

export function makePhotoLibrary(repaint: () => void) {
  const entries = collection.map(([, name]): Menu => ({ name }))
  const library: Menu = { name: 'Photo Library', children: entries }
  const panel = document.createElement('section')
  panel.hidden = true
  const grid = document.createElement('div')
  grid.className = 'lcd-photo-grid'
  const viewer = document.createElement('div')
  viewer.className = 'lcd-photo-full'
  panel.append(grid, viewer)

  // Load the gallery on its first visit. The same local assets serve both views.
  const images: HTMLImageElement[] = []
  function render(menu: Menu, index: number) {
    const fullIndex = entries.indexOf(menu)
    panel.hidden = menu !== library && fullIndex < 0
    if (panel.hidden) return ''
    if (!images.length) {
      for (const [file, name] of collection) {
        const cell = document.createElement('div')
        const img = new Image()
        img.alt = name
        img.onload = () => {
          if (!panel.hidden) repaint()
        }
        img.src = new URL(`../assets/photos/${file}.webp`, import.meta.url).href
        images.push(img)
        cell.append(img)
        grid.append(cell)
      }
    }
    grid.hidden = fullIndex >= 0
    viewer.hidden = fullIndex < 0
    if (fullIndex >= 0) {
      if (viewer.dataset.index !== String(fullIndex)) {
        const image = images[fullIndex].cloneNode() as HTMLImageElement
        image.onload = () => {
          if (!panel.hidden && !viewer.hidden) repaint()
        }
        viewer.replaceChildren(image)
        viewer.dataset.index = String(fullIndex)
      }
    } else {
      Array.from(grid.children).forEach((cell, i) => cell.classList.toggle('selected', i === index))
    }
    const selected = fullIndex >= 0 ? fullIndex : index
    return `${entries[selected].name}, ${selected + 1} of ${entries.length}`
  }
  return { library, entries, panel, render }
}

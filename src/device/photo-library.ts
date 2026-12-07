import { readPreference, savePreference } from '../preferences'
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

export function makePhotoLibrary(
  repaint: () => void,
  advance: (direction?: 'forward' | 'back') => void,
  finish: () => void,
) {
  const entries = collection.map(([, name]): Menu => ({ name }))
  const library: Menu = { name: 'Photo Library', children: entries }
  function option(name: string, choices: string[], fallback: string): Menu {
    const key = 'photos.' + name
    const saved = readPreference(key)
    let value = saved && choices.includes(saved) ? saved : fallback
    return {
      name,
      value: () => value,
      initialIndex: () => choices.indexOf(value),
      children: choices.map((choice) => ({
        name: choice,
        action() {
          value = choice
          savePreference(key, choice)
          return 'back'
        },
      })),
    }
  }
  const timing = option(
    'Time Per Slide',
    ['Manual', '2 Seconds', '3 Seconds', '5 Seconds', '10 Seconds', '20 Seconds'],
    '3 Seconds',
  )
  const repeat = option('Repeat', ['Off', 'On'], 'Off')
  const shuffle = option('Shuffle Photos', ['Off', 'On'], 'Off')
  const transitions = option('Transitions', ['Off', 'Push'], 'Off')
  const settings: Menu = {
    name: 'Slideshow Settings',
    children: [timing, repeat, shuffle, transitions],
  }
  const menu: Menu = { name: 'Photos', children: [library, settings] }
  const slideshow: Menu = { name: 'Slideshow' }
  let order: number[] = [],
    position = 0,
    paused = false,
    timer: number | undefined
  function schedule() {
    window.clearTimeout(timer)
    const seconds = parseInt(timing.value!())
    if (order.length && !paused && Number.isFinite(seconds))
      timer = window.setTimeout(() => move(1), seconds * 1000)
  }
  function start(index: number) {
    order = entries.map((_, i) => i)
    position = index
    if (shuffle.value!() === 'On') {
      order.splice(index, 1)
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[order[i], order[j]] = [order[j], order[i]]
      }
      order.unshift(index)
      position = 0
    }
    paused = false
    schedule()
  }
  function move(delta: number) {
    if (!order.length) return
    const next = position + delta
    if (next >= order.length && repeat.value!() !== 'On') {
      stop()
      finish()
      return
    }
    position =
      repeat.value!() === 'On'
        ? ((next % order.length) + order.length) % order.length
        : Math.max(0, next)
    advance(transitions.value!() === 'Push' ? (delta > 0 ? 'forward' : 'back') : undefined)
    schedule()
  }
  function toggle() {
    paused = !paused
    schedule()
  }
  function stop() {
    window.clearTimeout(timer)
    order = []
  }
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
    const fullIndex = menu === slideshow ? (order[position] ?? -1) : entries.indexOf(menu)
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
  return { menu, library, entries, slideshow, start, move, toggle, stop, panel, render }
}

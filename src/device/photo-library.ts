import type { Texture } from 'three'
import { makeSlideTransitions, photoEffects } from './slide-transitions'
import { readPreference, savePreference } from '../preferences'
import type { Menu } from './display'

const collection = [
  ['saturday-blue', 'Saturday - Blue'],
  ['breakdance-profile', 'Breakdance - Profile'],
  ['portrait-scarlet', 'Portrait - Scarlet'],
  ['dance-blue', 'Dance - Blue'],
  ['breakdance-blue', 'Breakdance - Blue'],
  ['stereo-rock-jump', 'Stereo Rock - Jump'],
  ['breakdance-handstand', 'Breakdance - Handstand'],
  ['dance-lime', 'Dance - Lime'],
  ['portrait-violet', 'Portrait - Violet'],
  ['campaign-purple', 'iPod Silhouettes · Purple'],
  ['campaign-pink', 'iPod Silhouettes · Pink'],
  ['wired-orange', 'iPod Silhouettes · Wired, October 2003'],
  ['dance-yellow', 'Dance - Yellow'],
  ['dance-magenta', 'Dance - Magenta'],
  ['saturday-reach', 'Saturday - Reach'],
  ['portrait-headband', 'Portrait - Headband'],
  ['hip-hop-duet', 'Hip Hop - Duet'],
  ['hip-hop-pink', 'Hip Hop - Pink'],
  ['portrait-sky', 'Portrait - Sky'],
  ['hip-hop-green', 'Hip Hop - Green'],
  ['stereo-rock-duet', 'Stereo Rock - Duet'],
  ['stereo-rock-gold', 'Stereo Rock - Gold'],
  ['portrait-fuchsia', 'Portrait - Fuchsia'],
  ['rock-yellow', 'Rock - Yellow'],
  ['rock-purple', 'Rock - Purple'],
  ['wired-green', 'iPod Silhouettes · Wired, November 2003'],
  ['rock-green', 'Rock - Green'],
  ['breakdance-trio', 'Breakdance - Trio'],
  ['saturday-green', 'Saturday - Green'],
  ['portrait-mint', 'Portrait - Mint'],
]

export function makePhotoLibrary(
  repaint: () => void,
  advance: () => void,
  present: (texture: Texture | null) => void,
  finish: () => void,
  startMusic: (name: string) => ((paused: boolean) => void) | undefined,
) {
  const entries = collection.map(([file, name]): Menu => ({
    name,
    artwork: new URL(`../assets/photos/${file}.webp`, import.meta.url).href,
  }))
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
  if (readPreference('photos.Transitions') === 'Push')
    savePreference('photos.Transitions', 'Push Across')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const transitions = option('Transitions', photoEffects, motion.matches ? 'Off' : 'Dissolve')
  const animation = makeSlideTransitions(present)
  const settings: Menu = {
    name: 'Slideshow Settings',
    children: [timing, repeat, shuffle, transitions],
  }
  let music: Menu
  let controlMusic: ((paused: boolean) => void) | undefined
  function setMusicChoices(names: string[]) {
    music = option('Music', ['Off', ...names], 'Off')
    settings.children = [timing, music, repeat, shuffle, transitions]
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
    controlMusic = startMusic(music.value!())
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
    const previous = order[position]
    position =
      repeat.value!() === 'On'
        ? ((next % order.length) + order.length) % order.length
        : Math.max(0, next)
    advance()
    if (previous !== order[position]) transition(previous, order[position], delta < 0)
    schedule()
  }
  function toggle() {
    paused = !paused
    controlMusic?.(paused)
    schedule()
  }
  function stop() {
    animation.stop()
    window.clearTimeout(timer)
    brightness.hidden = true
    order = []
    controlMusic?.(true)
    controlMusic = undefined
  }
  const panel = document.createElement('section')
  panel.hidden = true
  const grid = document.createElement('div')
  grid.className = 'lcd-photo-grid'
  const viewer = document.createElement('div')
  viewer.className = 'lcd-photo-full'
  const brightness = document.createElement('div')
  brightness.className = 'lcd-photo-brightness'
  brightness.hidden = true
  const fill = document.createElement('div')
  brightness.append(fill)
  panel.append(grid, viewer, brightness)

  // Load the gallery on its first visit. The same local assets serve both views.
  const images: HTMLImageElement[] = []
  function transition(from: number, to: number, reverse: boolean) {
    if (!brightness.hidden) return
    const effect = transitions.value!()
    // An explicit choice in the iPod menu takes precedence over the default.
    const explicit = readPreference('photos.Transitions') === effect
    void animation.play(
      motion.matches && !explicit ? 'Off' : effect,
      images[from],
      images[to],
      reverse,
    )
  }
  function render(menu: Menu, index: number) {
    const fullIndex = menu === slideshow ? (order[position] ?? -1) : entries.indexOf(menu)
    panel.hidden = menu !== library && fullIndex < 0
    if (fullIndex < 0) animation.stop()
    if (panel.hidden) return ''
    if (!images.length) {
      for (const { name, artwork } of entries) {
        const cell = document.createElement('div')
        const img = new Image()
        img.alt = name
        img.onload = () => {
          if (!panel.hidden) repaint()
        }
        img.src = artwork!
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
      // The fifth-generation iPod displays six columns and five rows per page.
      const pageSize = 30
      const pageStart = Math.floor(index / pageSize) * pageSize
      images.forEach((img, i) => {
        const cell = img.parentElement!
        cell.hidden = i < pageStart || i >= pageStart + pageSize
        cell.classList.toggle('selected', i === index)
      })
    }
    const selected = fullIndex >= 0 ? fullIndex : index
    return `${entries[selected].name}, ${selected + 1} of ${entries.length}`
  }
  return {
    menu,
    library,
    entries,
    slideshow,
    get adjustingBrightness() {
      return !brightness.hidden
    },
    setBrightness(level?: number) {
      animation.stop()
      brightness.hidden = level === undefined
      fill.style.width = (level ?? 0) * 100 + '%'
      repaint()
    },
    setMusicChoices,
    transition,
    start,
    move,
    toggle,
    stop,
    panel,
    render,
  }
}

import * as T from 'three'
import type { PlaceMesh } from './materials'
import { makeLcdSurface } from './lcd-surface'
import { playWheelTick } from './wheel-audio'
import { makeMusicPlayer } from './music-player'
import { makeClockMenu, drawClockRow } from './world-clock'
import { makeCalendar } from './calendar'
import { makeStopwatch } from './stopwatch'
import { makeScreenLock } from './screen-lock'
import { loadLibrary, type Song } from './library'
import avatarUrl from '../assets/jeantimex-avatar.png'
import './lcd.css'
import '@fontsource/source-sans-3/latin-600.css'

// The reference LCD fits nine menu rows below the title bar.
export interface Menu {
  name: string
  heading?: string
  zone?: string
  clockAction?: () => number
  children?: Menu[]
  songs?: Song[]
}

function albums(tracks: Song[]): Menu[] {
  return Array.from(new Set(tracks.map((song) => song.album)), (name) => ({
    name,
    songs: tracks.filter((song) => song.album === name).sort((a, b) => a.track - b.track),
  }))
}

function createMenus(lockMenu: Menu) {
  const artistMenu: Menu = { name: 'Artists', children: [] }
  const albumMenu: Menu = { name: 'Albums', children: [] }
  const songMenu: Menu = { name: 'Songs', songs: [] }
  const english: Menu = { name: 'English Songs', songs: [] }
  const chinese: Menu = { name: 'Chinese Songs', songs: [] }
  const music: Menu = {
    name: 'Music',
    children: [
      { name: 'Playlists', children: [english, chinese] },
      artistMenu,
      albumMenu,
      songMenu,
      { name: 'Genres' },
      { name: 'Composers' },
    ],
  }
  const shuffleSongs: Menu = { name: 'Shuffle Songs' }
  const nowPlaying: Menu = { name: 'Now Playing' }
  const about: Menu = { name: 'About' }
  const clock = makeClockMenu()
  const calendar = makeCalendar()
  const stopwatch = makeStopwatch()
  const rootMenu: Menu = {
    name: 'iPod',
    children: [
      music,
      { name: 'Photos', children: [{ name: 'Photo Library' }] },
      {
        name: 'Videos',
        children: ['Movies', 'Music Videos', 'TV Shows', 'Video Podcasts'].map((name) => ({
          name,
        })),
      },
      {
        name: 'Extras',
        children: [
          clock,
          { name: 'Games', children: [] },
          { name: 'Contacts', children: [] },
          calendar.menu,
          { name: 'Notes', children: [] },
          stopwatch.menu,
          lockMenu,
        ],
      },
      { name: 'Settings', children: [about] },
      shuffleSongs,
      nowPlaying,
    ],
  }

  return {
    rootMenu,
    nowPlaying,
    about,
    clock,
    calendar,
    stopwatch,
    shuffleSongs,
    songMenu,
    setLibrary(songs: Song[]) {
      songMenu.songs = songs
      english.songs = songs.filter((song) => song.language === 'en')
      chinese.songs = songs.filter((song) => song.language === 'zh')
      albumMenu.children = albums(songs)
      const artists = Array.from(new Set(songs.map((song) => song.artist))).sort((a, b) =>
        a.localeCompare(b),
      )
      artistMenu.children = artists.map((name) => ({
        name,
        children: albums(songs.filter((song) => song.artist === name)),
      }))
    },
  }
}

export function addDisplay(
  place: PlaceMesh,
  sy: number,
  faceZ: number,
  faceplate: T.MeshPhysicalMaterial,
  onPaint: () => void,
  waveColor: (layer: number) => string,
) {
  const root = document.createElement('div')
  root.className = 'ipod-lcd'
  const header = document.createElement('header')
  const title = document.createElement('span'),
    battery = document.createElement('i')
  const state = document.createElement('span')
  state.className = 'lcd-play-state'
  state.setAttribute('aria-hidden', 'true')
  header.append(state, title, battery)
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
  const lock = makeScreenLock(() => refresh())
  const {
    rootMenu,
    nowPlaying,
    about,
    clock,
    calendar,
    stopwatch,
    shuffleSongs,
    songMenu,
    setLibrary,
  } = createMenus(lock.menu)
  const history = [{ menu: rootMenu, index: 0, first: 0 }]
  const current = () => history[history.length - 1]
  const announce = document.createElement('span')
  announce.className = 'lcd-announcement'
  announce.setAttribute('role', 'status')
  document.body.append(announce)
  const player = makeMusicPlayer(() => refresh(), waveColor)
  const credits = document.createElement('section')
  credits.className = 'lcd-about'
  credits.innerHTML = `
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the 2005 iPod, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time></p>
  `
  const avatar = credits.querySelector('img')!
  avatar.onload = () => {
    if (current().menu === about) lcd.requestPaint()
  }
  avatar.src = avatarUrl
  root.append(player.panel, credits, calendar.panel, stopwatch.panel, lock.panel)
  let stopwatchInterval: number | undefined
  function tickStopwatch() {
    if (document.hidden || lcd.paintingSnapshot) return
    stopwatch.render()
    lcd.requestPaint()
  }
  let clockTimer: number | undefined
  function refresh(direction?: 'forward' | 'back') {
    const page = current()
    const { menu, index } = page
    const { name } = menu
    lock.panel.hidden = !lock.active
    root.classList.toggle('lock-open', lock.active)
    if (lock.active) {
      body.hidden =
        player.panel.hidden =
        credits.hidden =
        calendar.panel.hidden =
        stopwatch.panel.hidden =
          true
      title.textContent = lock.render()
      announce.textContent = lock.announcement
      lcd.requestPaint(direction)
      return
    }
    title.textContent = menu.heading ?? name
    const onClock = menu === clock
    list.classList.toggle('lcd-clocks', onClock)
    const visibleRows = onClock ? 4 : 9
    window.clearTimeout(clockTimer)
    const now = new Date()
    if (onClock) clockTimer = window.setTimeout(refresh, 60000 - (now.getTime() % 60000))
    state.dataset.state = player.active ? (player.paused ? 'paused' : 'playing') : 'idle'
    player.panel.hidden = !(menu === nowPlaying && player.active)
    credits.hidden = menu !== about
    calendar.panel.hidden = menu !== calendar.month
    stopwatch.panel.hidden = menu !== stopwatch.timer
    body.hidden =
      !credits.hidden || !player.panel.hidden || !calendar.panel.hidden || !stopwatch.panel.hidden
    if (stopwatch.panel.hidden || !stopwatch.running) {
      window.clearInterval(stopwatchInterval)
      stopwatchInterval = undefined
    }
    if (!stopwatch.panel.hidden) {
      announce.textContent = stopwatch.render()
      if (stopwatch.running && stopwatchInterval === undefined)
        stopwatchInterval = window.setInterval(tickStopwatch, 66)
      lcd.requestPaint(direction)
      return
    }
    if (!calendar.panel.hidden) {
      title.textContent = calendar.render()
      announce.textContent = calendar.dateLabel
      lcd.requestPaint(direction)
      return
    }
    if (body.hidden) {
      if (!player.panel.hidden) player.render()
      announce.textContent = (credits.hidden ? player.panel : credits).textContent
      lcd.requestPaint(direction)
      return
    }
    list.replaceChildren()
    const items =
      menu.songs?.map((song) => song.title) ?? menu.children?.map((child) => child.name) ?? []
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
      if (menu.children?.[i] === calendar.alarms) {
        const value = document.createElement('span')
        value.className = 'lcd-setting-value'
        value.textContent = calendar.alarmMode
        row.append(value)
      }
      if (onClock) drawClockRow(row, menu.children![i], now)
      row.classList.toggle('selected', i === index)
      if (menu.children?.[i] === about || menu.children?.[i].children || menu.children?.[i].songs) {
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
        name === 'Now Playing' || name === 'Shuffle Songs' ? 'No song selected' : 'No items'
      list.append(message)
    }
    announce.textContent = [name, items[index]].filter(Boolean).join(', ')
    lcd.requestPaint(direction)
  }
  refresh()
  void loadLibrary().then((songs) => {
    setLibrary(songs)
    refresh()
  })
  // Redraw the cached LCD texture once the display font is available.
  void document.fonts.load('600 34px "Source Sans 3"').then(
    () => lcd.requestPaint(),
    () => {},
  )
  function step(delta: number) {
    if (lock.active) {
      lock.turn(delta)
      playWheelTick()
      refresh()
      return
    }
    if (current().menu === stopwatch.timer) {
      if (stopwatch.step(delta)) {
        playWheelTick()
        refresh()
      }
      return
    }
    if (current().menu === calendar.month) {
      calendar.step(delta)
      playWheelTick()
      refresh()
      return
    }
    if (current().menu === nowPlaying && player.active) {
      player.turn(delta)
      return
    }
    const page = current(),
      count = page.menu.songs?.length ?? page.menu.children?.length
    if (!count) return
    const next = T.MathUtils.clamp(page.index + delta, 0, count - 1)
    if (next === page.index) return
    page.index = next
    playWheelTick()
    refresh()
  }
  return {
    step,
    togglePlayback() {
      if (!lock.active) player.toggle()
    },
    skip(delta: number) {
      if (lock.active) {
        lock.move(delta)
        refresh()
        return
      }
      if (player.active) player.skip(delta)
      else step(delta)
    },
    select() {
      if (lock.active) {
        playWheelTick()
        lock.select()
        refresh(lock.active ? undefined : 'back')
        return
      }
      if (current().menu === stopwatch.timer) {
        playWheelTick()
        if (stopwatch.press()) {
          history.pop()
          refresh('back')
        } else refresh()
        return
      }
      if (current().menu === nowPlaying && player.active) {
        player.toggleSeek()
        return
      }
      const page = current()
      const child = page.menu.children?.[page.index]
      if (lock.open(child)) {
        playWheelTick()
        refresh('forward')
        return
      }
      if (child && stopwatch.remove(child)) {
        history.pop()
        current().index = current().first = 0
        playWheelTick()
        refresh('back')
        return
      }
      if (history.at(-2)?.menu === stopwatch.menu && page.menu !== stopwatch.timer) return
      const tracks = child === shuffleSongs ? songMenu.songs : page.menu.songs
      if (!tracks?.length && !child) return
      playWheelTick()
      if (child === calendar.alarms) {
        calendar.cycleAlarm()
        refresh()
        return
      }
      if (child === calendar.month) calendar.open()
      if (child?.clockAction) {
        const index = child.clockAction()
        const depth = history.findIndex((entry) => entry.menu === clock)
        history.splice(depth + 1)
        current().index = index
        refresh('back')
        return
      }
      if (tracks?.length)
        player.start(tracks, child === shuffleSongs ? 0 : page.index, child === shuffleSongs)
      history.push({ menu: tracks?.length ? nowPlaying : child!, index: 0, first: 0 })
      refresh('forward')
    },
    back() {
      if (lock.active) {
        lock.back()
        refresh(lock.active ? undefined : 'back')
        return
      }
      if (history.length > 1) {
        if (current().menu === nowPlaying) player.resetBar()
        playWheelTick()
        history.pop()
        refresh('back')
      }
    },
  }
}

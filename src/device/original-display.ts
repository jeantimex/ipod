import type * as T from 'three'
import { readPreference, savePreference } from '../preferences'
import type { PlaceMesh } from './materials'
import { originalLibrary, type Track } from './original-library'
import { originalLCD } from './original-lcd'
import { originalPlayer } from './original-player'
import { bindSpectrum } from './music-spectrum'
import { playWheelTick } from './wheel-audio'

type Item = {
  name: string
  value?: () => string
  arrow?: boolean
  action?: () => void
  tracks?: Track[]
}
type Page = {
  name: string
  items: Item[]
  index: number
  first: number
  tracks?: Track[]
  about?: boolean
}
const timers = ['Off', '1 Second', '2 Seconds', '3 Seconds', '5 Seconds', 'Always On']
const repeats = ['Off', 'One', 'All']
const defaults = { shuffle: false, repeat: 0, clicker: true, timer: 0 }
const key = 'original.settings'
function preferences() {
  try {
    const p = JSON.parse(readPreference(key) ?? '{}')
    if (timers[p.timer] && repeats[p.repeat]) return { ...defaults, ...p } as typeof defaults
  } catch {}
  return { ...defaults }
}
export function addOriginalDisplay(
  place: PlaceMesh,
  sy: number,
  faceZ: number,
  _faceplate: T.MeshPhysicalMaterial,
  onPaint: () => void,
  waveColor: (layer: number) => string,
) {
  const lcd = originalLCD(paint)
  place(lcd.screen, 0, sy, faceZ)
  const videoLayer = document.createElement('div')
  videoLayer.className = 'apple-video'
  let settings = preferences(),
    light = 0,
    lit = false,
    asleep = false,
    locked = false,
    booting = false,
    loaded = false,
    now = false
  const player = originalPlayer(
    paint,
    () => {
      now = false
      paint()
    },
    () => repeats[settings.repeat],
    bindSpectrum(document.querySelector<HTMLCanvasElement>('#music-spectrum')!, waveColor),
  )
  function page(name: string, items: Item[], tracks?: Track[]): Page {
    return { name, items, index: 0, first: 0, tracks }
  }
  const home = page('iPod', [])
  const stack = [home]
  const current = () => stack[stack.length - 1]
  const open = (p: Page): Item => ({
    name: p.name,
    arrow: true,
    action: () => {
      stack.push(p)
    },
  })
  function save() {
    savePreference(key, JSON.stringify(settings))
    illuminate()
  }
  function illuminate() {
    if (!loaded || booting) return
    clearTimeout(light)
    lit = settings.timer !== 0
    if (lit && settings.timer !== 5)
      light = window.setTimeout(
        () => {
          lit = false
          paint()
        },
        1000 * parseInt(timers[settings.timer]),
      )
  }
  function back() {
    if (now) {
      now = false
      player.normal()
    } else if (stack.length > 1) stack.pop()
    illuminate()
    paint()
  }
  const timer = page(
    'Backlight Timer',
    timers.map((name, i) => ({
      name,
      action() {
        settings.timer = i
        save()
        back()
      },
    })),
  )
  const reset = page('Reset All Settings', [
    { name: 'Cancel', action: back },
    {
      name: 'Reset',
      action() {
        settings = { ...defaults }
        save()
        back()
      },
    },
  ])
  function settingsPage(count: number) {
    const about = page(
      'About',
      [
        ['Songs', count.toLocaleString('en-GB')],
        ['Capacity', '4.6 GB'],
        ['Available', '0.2 GB'],
        ['Version', '2646.0.0'],
      ].map(([name, v]) => ({ name, value: () => v })),
    )
    about.about = true
    return page('Settings', [
      open(about),
      {
        name: 'Shuffle',
        value: () => (settings.shuffle ? 'Songs' : 'Off'),
        action() {
          settings.shuffle = !settings.shuffle
          save()
        },
      },
      {
        name: 'Repeat',
        value: () => repeats[settings.repeat],
        action() {
          settings.repeat = (settings.repeat + 1) % 3
          save()
        },
      },
      {
        ...open(timer),
        action() {
          timer.index = settings.timer
          stack.push(timer)
        },
      },
      {
        name: 'Clicker',
        value: () => (settings.clicker ? 'On' : 'Off'),
        action() {
          settings.clicker = !settings.clicker
          save()
        },
      },
      {
        ...open(reset),
        action() {
          reset.index = 0
          stack.push(reset)
        },
      },
    ])
  }
  function songs(name: string, tracks: Track[]) {
    return page(
      name,
      tracks.map(({ name }) => ({ name })),
      tracks,
    )
  }
  void originalLibrary().then(({ songs: all, artists, playlists }) => {
    const byId = new Map(all.map((t) => [t.id, t]))
    function group({ name, songIds }: { name: string; songIds: string[] }) {
      const tracks = songIds.map((id) => byId.get(id)).filter((s): s is Track => !!s)
      return { ...open(songs(name, tracks)), tracks }
    }
    const allArtists = { ...open(songs('All Songs', all)), name: 'All', tracks: all }
    home.items = [
      open(page('Playlists', playlists.map(group))),
      open(page('Artists', [allArtists, ...artists.map(group)])),
      { ...open(songs('Songs', all)), tracks: all },
      open(settingsPage(all.length)),
    ]
    loaded = true
    paint()
  })
  const playing: Item = {
    name: 'Now Playing',
    arrow: true,
    action() {
      now = true
    },
  }
  function paint() {
    lcd.begin(lit && !asleep)
    let message = 'iPod asleep'
    if (!asleep) {
      if (!loaded || booting) {
        lcd.boot()
        message = 'Starting iPod'
      } else {
        if (player.track && home.items.length === 4) home.items.push(playing)
        if (!player.track && home.items.length === 5) {
          home.items.pop()
          home.index = Math.min(home.index, 3)
        }
        const p = current()
        const title = now ? 'Now Playing' : p.name
        lcd.header(title, player.track ? (player.audio.paused ? 'pause' : 'play') : '', locked)
        if (now) {
          lcd.playing(player, settings.shuffle, settings.repeat)
          message = [
            title,
            player.track.name,
            player.failed ? 'Preview unavailable' : player.audio.paused ? 'Paused' : 'Playing',
            player.scrubbing ? 'Seek' : player.volume ? 'Volume' : '',
          ]
            .filter(Boolean)
            .join(', ')
        } else {
          if (p.about) lcd.text('iPod', 80, 35, 'center')
          p.items
            .slice(p.first, p.first + 6)
            .forEach((entry, i) =>
              lcd.row(
                i + (p.about ? 1 : 0),
                entry.name,
                !p.about && p.index === p.first + i,
                entry.value?.(),
                entry.arrow,
              ),
            )
          const item = p.items[p.index]
          message = [title, item?.name, item?.value?.()].filter(Boolean).join(', ')
        }
      }
    }
    lcd.end(message)
    onPaint()
  }
  function start(tracks: Track[], at: number) {
    if (!tracks.length) return
    player.start(tracks, at, settings.shuffle)
    now = true
  }
  paint()
  return {
    screen: lcd.screen,
    videoLayer,
    showBootScreen() {
      booting = true
      paint()
      window.setTimeout(() => {
        booting = false
        paint()
      }, 1000)
    },
    setHold(value: boolean) {
      locked = value
      paint()
    },
    get asleep() {
      return asleep
    },
    sleep() {
      asleep = true
      player.audio.pause()
      paint()
    },
    wakeFromSleep() {
      if (!asleep) return false
      asleep = false
      illuminate()
      paint()
      return true
    },
    centerHoldAction(): undefined {
      return undefined
    },
    select() {
      if (booting) return
      illuminate()
      const p = current()
      if (now) player.select()
      else if (p.tracks) start(p.tracks, p.index)
      else p.items[p.index]?.action?.()
      paint()
    },
    togglePlayback() {
      illuminate()
      const p = current()
      if (player.track) player.toggle()
      else if (p.tracks) start(p.tracks, p.index)
      else start(p.items[p.index]?.tracks ?? [], 0)
      paint()
    },
    get canScan() {
      return !!player.track
    },
    startScan: player.scan,
    skip(delta: number) {
      illuminate()
      player.skip(delta)
      paint()
    },
    back,
    step(direction: number, multiplier = 1) {
      const p = current()
      if (booting || !loaded || (!now && p.about)) return
      illuminate()
      if (settings.clicker) playWheelTick()
      if (now) player.adjust(direction)
      else {
        p.index = Math.max(0, Math.min(p.items.length - 1, p.index + direction * multiplier))
        p.first = Math.max(p.index - 5, Math.min(p.first, p.index))
      }
      paint()
    },
    turnGameWheel() {
      return false
    },
  }
}

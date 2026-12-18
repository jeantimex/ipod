import type * as T from 'three'
import { readPreference, savePreference } from '../preferences'
import type { PlaceMesh } from './materials'
import { originalLibrary, type Track } from './original-library'
import { makeAppleMusic } from './apple-music'
import type { Menu } from './display'
import { originalLCD, type Playback } from './original-lcd'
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
  remote?: Menu
  rows?: Menu[]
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
  let defaultsMenu: Item[] = []
  let defaultCount = 0
  const nowPlaying: Menu = { name: 'Now Playing' }
  const apple = makeAppleMusic(
    {
      locale: 'en',
      get playbackVolume() {
        return player.audio.volume
      },
      adjustPlaybackVolume(delta) {
        player.audio.volume = Math.max(0, Math.min(1, player.audio.volume + delta * 0.05))
        return player.audio.volume
      },
    },
    refreshApple,
    switchSource,
    () => {
      now = true
      paint()
    },
    () => (now ? nowPlaying : (current().remote ?? current())),
  )
  function remoteItem(row: Menu): Item {
    return {
      name: row.name,
      arrow: !!row.children,
      action() {
        if (row.children) {
          stack.push({ ...page(row.name, []), remote: row })
          row.prepare?.()
        } else if (row.action) row.action()
        else if (row.notice) {
          const lines = row.notice.match(/.{1,18}(?:\s|$)|\S+/g) ?? []
          stack.push(
            page(
              row.name,
              lines.map((name) => ({ name })),
            ),
          )
        } else apple.play(row)
        refreshApple()
      },
    }
  }
  function refreshApple() {
    const p = current()
    // Playback updates should not rebuild a large library every second.
    if (p.remote && p.rows !== p.remote.children) {
      p.rows = p.remote.children
      p.items = (p.rows ?? []).map(remoteItem)
      p.index = Math.max(0, Math.min(p.index, p.items.length - 1))
      p.first = Math.min(p.first, p.index)
    }
    paint()
  }
  function switchSource() {
    player.normal()
    if (!player.audio.paused) player.audio.pause()
    now = false
    const accountPage = current().remote === apple.account ? current() : undefined
    stack.length = 1
    home.index = home.first = 0
    home.items = apple.signedIn
      ? [...apple.music.children!.map(remoteItem), open(settingsPage())]
      : defaultsMenu.slice()
    if (accountPage) {
      const settingsMenu = settingsPage(apple.signedIn ? undefined : defaultCount)
      settingsMenu.index = 1
      stack.push(settingsMenu, accountPage)
    }
    loaded = home.items.length > 0
    refreshApple()
  }
  function playback(): Playback | undefined {
    const d = apple.display
    if (d)
      return {
        track: { name: d.title, artistName: d.artist ?? '', albumName: d.album ?? '' },
        position: d.position,
        elapsed: d.time,
        duration: d.duration,
        paused: apple.paused,
        error: d.error,
        scrubbing: d.seeking,
        volume: d.volume,
      }
    if (apple.signedIn || !player.track) return
    return {
      track: player.track,
      position: player.position,
      elapsed: player.elapsed,
      duration: player.duration,
      paused: player.audio.paused,
      scrubbing: player.scrubbing,
      error: player.failed ? 'Preview unavailable' : '',
      volume: player.volume ? player.audio.volume : undefined,
    }
  }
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
      if (apple.signedIn) apple.resetBar()
      else player.normal()
    } else if (stack.length > 1) stack.pop()
    illuminate()
    refreshApple()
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
  function settingsPage(count?: number) {
    const about = page(
      'About',
      [
        ['Songs', count?.toLocaleString('en-GB') ?? '?'],
        ['Capacity', '4.6 GB'],
        ['Available', '0.2 GB'],
        ['Version', '2646.0.0'],
      ].map(([name, v]) => ({ name, value: () => v })),
    )
    about.about = true
    const rows: Item[] = [
      open(about),
      remoteItem(apple.account),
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
    ]
    return page(
      'Settings',
      apple.signedIn ? rows.filter((row) => row.name !== 'Shuffle' && row.name !== 'Repeat') : rows,
    )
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
    defaultCount = all.length
    defaultsMenu = [
      open(page('Playlists', playlists.map(group))),
      open(page('Artists', [allArtists, ...artists.map(group)])),
      { ...open(songs('Songs', all)), tracks: all },
      open(settingsPage(all.length)),
    ]
    if (!apple.signedIn) switchSource()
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
        const active = playback()
        const hasPlaying = home.items.at(-1) === playing
        if (active && !hasPlaying) home.items.push(playing)
        if (!active && hasPlaying) {
          home.items.pop()
          home.index = Math.min(home.index, home.items.length - 1)
        }
        const p = current()
        const title = now ? 'Now Playing' : p.name
        lcd.header(title, active ? (active.paused ? 'pause' : 'play') : '', locked)
        if (now && active) {
          lcd.playing(
            active,
            !apple.signedIn && settings.shuffle,
            apple.signedIn ? 0 : settings.repeat,
          )
          message = [
            title,
            active.track.name,
            active.error || (active.paused ? 'Paused' : 'Playing'),
            active.scrubbing ? 'Seek' : active.volume !== undefined ? 'Volume' : '',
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
    videoLayer: apple.video,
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
      if (apple.signedIn) apple.pause()
      else player.audio.pause()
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
      if (now && apple.signedIn) apple.nextDisplayMode()
      else if (now) player.select()
      else if (p.tracks) start(p.tracks, p.index)
      else p.items[p.index]?.action?.()
      paint()
    },
    togglePlayback() {
      illuminate()
      const p = current()
      if (apple.active) void apple.toggle()
      else if (apple.signedIn) apple.play(p.remote?.children?.[p.index])
      else if (player.track) player.toggle()
      else if (p.tracks) start(p.tracks, p.index)
      else start(p.items[p.index]?.tracks ?? [], 0)
      paint()
    },
    get canScan() {
      return !apple.signedIn && !!player.track
    },
    startScan: player.scan,
    skip(delta: number) {
      illuminate()
      if (apple.signedIn) apple.skip(delta)
      else player.skip(delta)
      paint()
    },
    back,
    step(direction: number, multiplier = 1) {
      const p = current()
      if (booting || !loaded || (!now && p.about)) return
      illuminate()
      if (settings.clicker) playWheelTick()
      if (now && apple.signedIn) apple.turn(direction)
      else if (now) player.adjust(direction)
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

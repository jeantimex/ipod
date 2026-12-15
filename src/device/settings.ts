import { readPreference, savePreference } from '../preferences'
import { classic } from '../model'
import type { Menu } from './display'
import { makeDateSettings, wheelEditor } from './settings-format'
import { translate, type LocaleCode } from './locales'

const languageLocales: Record<string, LocaleCode> = {
  English: 'en',
  简体中文: 'zh-CN',
  Japanese: 'ja',
  French: 'fr',
  German: 'de',
  Spanish: 'es',
  'Traditional Chinese': 'zh-TW',
  Korean: 'ko',
}

export const equalizers: Record<string, readonly number[]> = {
  Off: [0, 0, 0],
  Acoustic: [3, 1, 2],
  'Bass Booster': [5, 0, 0],
  'Bass Reducer': [-5, 0, 0],
  Classical: [2, -1, 2],
  Dance: [4, 1, 3],
  Deep: [4, -1, -2],
  Electronic: [3, -2, 3],
  Flat: [0, 0, 0],
  'Hip Hop': [4, 0, 1],
  Jazz: [2, 1, 2],
  Latin: [2, 0, 3],
  Loudness: [4, 0, 4],
  Lounge: [1, 2, 0],
  Piano: [0, 2, 2],
  Pop: [-1, 3, 1],
  'R&B': [3, 2, 0],
  Rock: [3, -1, 3],
  'Small Speakers': [2, 2, -1],
  'Spoken Word': [-3, 4, -2],
  'Treble Booster': [0, 0, 5],
  'Treble Reducer': [0, 0, -5],
  'Vocal Booster': [-1, 4, 1],
}
// Manual DST selects the winter or summer offset of the chosen city.
// Automatic retains the IANA zone so historical and future transitions still apply.
const seasonalOffsets = new Map<string, string>()
function seasonalZone(id: string, year: number, daylight: boolean) {
  const key = [id, year, daylight].join(':')
  const previous = seasonalOffsets.get(key)
  if (previous) return previous
  const format = new Intl.DateTimeFormat('en-US', { timeZone: id, timeZoneName: 'longOffset' })
  const offsets = [0, 6].map((month) => {
    const offset = format
      .formatToParts(Date.UTC(year, month, 15))
      .find((part) => part.type === 'timeZoneName')!
      .value.slice(3)
    return offset ? Number(offset.replace(':', '')) : 0
  })
  const n = daylight ? Math.max(...offsets) : Math.min(...offsets)
  const digits = String(Math.abs(n)).padStart(4, '0')
  const result = (n < 0 ? '-' : '+') + digits.slice(0, 2) + ':' + digits.slice(2)
  try {
    new Intl.DateTimeFormat('en', { timeZone: result })
  } catch {
    return id
  }
  seasonalOffsets.set(key, result)
  return result
}
export function makeSettings(root: Menu, menu: Menu, about: Menu) {
  const key = 'settings.v1'
  let saved: Record<string, string> = {}
  try {
    const parsed = JSON.parse(readPreference(key) ?? '{}')
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) saved = parsed
  } catch {
    /* Use defaults when storage is unavailable. */
  }
  function persist() {
    savePreference(key, JSON.stringify(saved))
  }
  function pref(name: string, options: string[], initial = options[0]) {
    const get = () => (options.includes(saved[name]) ? saved[name] : initial)
    const set = (value: string) => {
      saved[name] = value
      persist()
    }
    return { get, set, cycle: () => set(options[(options.indexOf(get()) + 1) % options.length]) }
  }
  function toggle(name: string, options = ['Off', 'On'], initial = options[0], id = name): Menu {
    const p = pref(id, options, initial)
    return {
      name,
      value:
        classic && (id.startsWith('menu.') || id.startsWith('music.'))
          ? () => (p.get() === 'On' ? '✓' : '')
          : p.get,
      action() {
        p.cycle()
        return 'stay'
      },
    }
  }
  function choices(
    name: string,
    options: string[],
    initial = options[0],
    afterSelect: 'back' | 'stay' = 'back',
  ): Menu {
    const p = pref(name, options, initial)
    return {
      name,
      initialIndex: () => options.indexOf(p.get()),
      children: options.map((value) => ({
        name: value,
        value: () => (p.get() === value ? '✓' : ''),
        action() {
          p.set(value)
          return afterSelect
        },
      })),
    }
  }
  const base = root.children!.slice()
  const shortcuts = [
    ...base,
    ...base.filter((x) => ['Music', 'Extras'].includes(x.name)).flatMap((x) => x.children ?? []),
  ]
  let playing = false
  const mainRows = shortcuts
    .filter((x) => x !== menu)
    .map((x) => toggle(x.name, ['Off', 'On'], base.includes(x) ? 'On' : 'Off', 'menu.' + x.name))
  let replacements = new Map<Menu, Menu | undefined>()
  function rebuild() {
    root.children = shortcuts
      .filter(
        (x) =>
          x === menu ||
          ((!classic || x.name !== 'Now Playing' || playing) &&
            (saved['menu.' + x.name] ?? (base.includes(x) ? 'On' : 'Off')) === 'On'),
      )
      .flatMap((item) => (replacements.has(item) ? (replacements.get(item) ?? []) : item))
  }
  for (const row of mainRows) {
    const action = row.action!
    row.action = () => {
      action()
      rebuild()
      return 'stay'
    }
  }
  const main: Menu = {
    name: 'Main Menu',
    children: [
      ...mainRows,
      {
        name: 'Reset Main Menu',
        action() {
          for (const k of Object.keys(saved)) if (k.startsWith('menu.')) delete saved[k]
          rebuild()
          persist()
          return 'back'
        },
      },
    ],
  }
  function level(name: string, initial: number): Menu {
    return {
      name,
      children: [],
      level: () => Math.max(0, Math.min(100, Number(saved[name] ?? initial) || 0)),
      adjust(delta) {
        saved[name] = String(Math.max(0, Math.min(100, this.level!() + delta * 5)))
        persist()
      },
    }
  }
  const brightness = level('Brightness', 75),
    volume = level('Volume Limit', 100)
  const setVolumeCode: Menu = { name: 'Set Combination', children: [] }
  const volumeOptions: Menu = {
    name: 'Volume Limit',
    children: [setVolumeCode, { name: 'Done', action: () => 'back' }],
    prepare() {
      const rows: Menu[] = [setVolumeCode]
      if (saved.volumeCode)
        rows.push({
          name: 'Remove Combination',
          action() {
            delete saved.volumeCode
            persist()
            return 'back'
          },
        })
      this.children = [...rows, { name: 'Done', action: () => 'back' }]
    },
  }
  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const zones = [
    ...new Set([
      localZone,
      'UTC',
      'America/Los_Angeles',
      'America/Chicago',
      'America/New_York',
      'Europe/London',
      'Europe/Paris',
      'Asia/Shanghai',
      'Asia/Tokyo',
      'Australia/Sydney',
    ]),
  ]
  const selectedZone = () =>
    zones.includes(saved['Set Time Zone']) ? saved['Set Time Zone'] : localZone
  const timeZoneMenu = choices('Set Time Zone', zones, localZone)
  const dst = toggle('DST', ['Automatic', 'On', 'Off'])
  if (classic) {
    timeZoneMenu.name = 'Time Zone'
    const city = (zone: string) => zone.split('/').pop()!.replaceAll('_', ' ')
    timeZoneMenu.value = () => city(selectedZone())
    for (const row of timeZoneMenu.children!) row.name = city(row.name)
  }
  const zone = () => {
    const id = selectedZone()
    if (!classic || !saved.DST || saved.DST === 'Automatic') return id
    return seasonalZone(id, now().getUTCFullYear(), saved.DST === 'On')
  }
  const offset = () => Number(saved.clockOffset) || 0
  const now = () => new Date(Date.now() + offset())
  const dateMenu = makeDateSettings(now, zone, (delta) => {
    saved.clockOffset = String(offset() + delta)
    persist()
  })
  const dateTimeRows = classic
    ? [
        wheelEditor({ name: 'Date', children: dateMenu.children!.slice(0, 3) }),
        wheelEditor({ name: 'Time', children: dateMenu.children!.slice(3) }),
        timeZoneMenu,
        dst,
        {
          name: '24 Hour Clock',
          value: () => (saved.Time === '24-hour' ? 'On' : 'Off'),
          action: toggle('Time', ['12-hour', '24-hour']).action,
        },
      ]
    : [timeZoneMenu, dateMenu, toggle('Time', ['12-hour', '24-hour'])]
  const reset: Menu = {
    name: classic ? 'Reset Settings' : 'Reset All Settings',
    initialIndex: () => 0,
    children: [
      { name: 'Cancel', action: () => 'back' },
      {
        name: 'Reset',
        action() {
          // Keep a combination-protected cap until its owner unlocks it.
          saved = saved.volumeCode
            ? { volumeCode: saved.volumeCode, 'Volume Limit': String(volume.level!()) }
            : {}
          rebuild()
          persist()
          return 'back'
        },
      },
    ],
  }
  const musicMenu: Menu = { name: 'Music Menu', children: [] }
  function configureMusic(entries: Menu[]) {
    if (!classic) return entries
    musicMenu.children = entries.map(({ name }) =>
      toggle(name, ['Off', 'On'], 'On', 'music.' + name),
    )
    return entries.filter((entry) => saved['music.' + entry.name] !== 'Off')
  }
  const sort = toggle('Sort', ['First Last', 'Last, First'])
  const contacts: Menu = {
    name: 'Contacts',
    children: [sort, toggle('Display', ['First Last', 'Last, First'])],
  }
  const sortBy: Menu = {
    name: 'Sort By',
    value: () => (saved.Sort === 'Last, First' ? 'Last' : 'First'),
    action: sort.action,
  }
  const compilations = toggle('Compilations')
  const fullscreen = toggle('Fullscreen')
  const captions = toggle('Captions')
  const videoSettings: Menu = {
    name: 'Settings',
    children: [
      toggle('TV Out', ['Off', 'Ask', 'On']),
      toggle('TV Signal', ['NTSC', 'PAL']),
      fullscreen,
      captions,
    ],
  }
  // The two models share preferences but offer different timer durations.
  const durations = classic ? [2, 5, 10, 20, 30] : [2, 5, 10, 15, 20]
  const backlight = choices(
    'Backlight Timer',
    ['Off', ...durations.map((seconds) => seconds + ' Seconds'), 'Always On'],
    'Always On',
  )
  const eq = choices('EQ', Object.keys(equalizers), 'Off', 'stay')
  const audiobooks = choices('Audiobooks', ['Slower', 'Normal', 'Faster'], 'Normal')
  menu.children = [
    about,
    ...(classic ? [] : [main]),
    toggle('Shuffle', ['Off', 'Songs', 'Albums']),
    toggle('Repeat', ['Off', 'One', 'All']),
    ...(classic ? [main, musicMenu] : []),
    volume,
    backlight,
    brightness,
    audiobooks,
    eq,
    ...(classic ? [] : [compilations]),
    toggle('Sound Check'),
    toggle('Clicker', ['Off', 'On'], 'On'),
    {
      name: 'Date & Time',
      children: [...dateTimeRows, toggle('Time in Title')],
    },
    ...(classic ? [sortBy] : [contacts]),
    choices('Language', Object.keys(languageLocales)),
    {
      name: 'Legal',
      notice:
        'iPod is a trademark of Apple Inc. This independent recreation is built with Three.js, licensed under the MIT License.',
    },
    ...(classic ? [contacts, compilations] : []),
    reset,
  ]
  rebuild()
  return {
    configureMusic,
    videoSettings,
    get fullscreen() {
      return fullscreen.value!() === 'On'
    },
    get captions() {
      return captions.value!() === 'On'
    },
    syncHome(active: boolean) {
      if (!classic || playing === active) return
      playing = active
      rebuild()
    },
    previewMenus: [backlight, eq, audiobooks],
    replaceShortcuts(items: Map<Menu, Menu | undefined>) {
      replacements = items
      rebuild()
    },
    volume,
    calendarAlarm: toggle('Alarms', ['Beep', 'Silent', 'Off'], 'Beep', 'calendarAlarm'),
    widescreen: toggle('Widescreen', ['Off', 'On'], 'On'),
    get playbackVolume() {
      const value = Number(saved.playbackVolume ?? 0.5)
      return Math.min(volume.level!() / 100, Math.max(0, Number.isFinite(value) ? value : 0.5))
    },
    adjustPlaybackVolume(delta: number) {
      const value = Math.max(0, Math.min(volume.level!() / 100, this.playbackVolume + delta / 20))
      saved.playbackVolume = String(value)
      persist()
      return value
    },
    volumeOptions,
    setVolumeCode,
    get volumeCode() {
      return saved.volumeCode ?? ''
    },
    saveVolumeCode(code: string) {
      saved.volumeCode = code
      persist()
    },
    get contactsSortLastFirst() {
      return saved.Sort === 'Last, First'
    },
    get contactsDisplayLastFirst() {
      return saved.Display === 'Last, First'
    },
    get compilations() {
      return saved.Compilations === 'On'
    },
    get shuffle() {
      return saved.Shuffle ?? 'Off'
    },
    setShuffle(value: 'Off' | 'Songs' | 'Albums') {
      saved.Shuffle = value
      persist()
    },
    get repeat() {
      return saved.Repeat ?? 'Off'
    },
    get volumeLimit() {
      return volume.level!() / 100
    },
    adjustBrightness(delta: number) {
      brightness.adjust!(delta)
    },
    get brightness() {
      return brightness.level!() / 100
    },
    get light() {
      return backlight.children![backlight.initialIndex!()].name
    },
    get clicker() {
      return saved.Clicker !== 'Off'
    },
    get eq() {
      return equalizers[saved.EQ] ?? equalizers.Off
    },
    get soundCheck() {
      return saved['Sound Check'] === 'On'
    },
    get audiobookRate() {
      return saved.Audiobooks === 'Faster' ? 1.25 : saved.Audiobooks === 'Slower' ? 0.75 : 1
    },
    get titleClock() {
      return saved['Time in Title'] === 'On'
    },
    get hour24() {
      return saved.Time === '24-hour'
    },
    get zone() {
      return zone()
    },
    now,
    get locale(): LocaleCode {
      return languageLocales[saved.Language] ?? 'en'
    },
    label: (s: string) =>
      translate(
        languageLocales[saved.Language] ?? 'en',
        classic && s === 'Backlight Timer' ? 'Backlight' : s,
      ),
  }
}
export type Settings = ReturnType<typeof makeSettings>

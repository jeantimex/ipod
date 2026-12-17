import { body as dimensions } from './case-geometry'
import { coverFlowMenu, makeClassicScreen } from './classic-screen'
import { classic } from '../model'
import { makeBullsAndCows } from './bulls-and-cows'
import { makeSleepTimer } from './sleep-timer'
import { makeAlarmBanner } from './alarm-banner'
import { makeVoiceMemos } from './voice-memos'
import { letterToSteve } from './letter-to-steve'
import { readPreference, savePreference } from '../preferences'
import { bindSpectrum } from './music-spectrum'
import * as T from 'three'
import { appleMark } from './apple-mark'
import { artwork, type PlaceMesh } from './materials'
import { makeLcdSurface } from './lcd-surface'
import { playAlarmBeep, playWheelTick, unlockAlarmAudio } from './wheel-audio'
import { makeMusicPlayer, songRating } from './music-player'
import { makePlayHistory } from './play-history'
import { makeOnTheGo } from './on-the-go'
import { makeContacts, drawContact, fieldsPerScreen, type Contact } from './contacts'
import { makeVideos } from './video-player'
import { makePhotoLibrary } from './photo-library'
import { makeMusicQuiz } from './music-quiz'
import { makeSolitaire } from './solitaire'
import { makeParachute } from './parachute'
import { makeBrick } from './brick'
import { makeMusicSearch } from './music-search'
import { makeClockMenu, drawClockRow } from './world-clock'
import { makeCalendar } from './calendar'
import { makeStopwatch } from './stopwatch'
import { makeScreenLock } from './screen-lock'
import { makeSettings } from './settings'
import { makeAppleMusic } from './apple-music'
import type { LocaleCode } from './locales'
import { defaultLibrary } from './original-library'
import { aliceInWonderland, mediaUrl, type Song } from './library'
import avatarUrl from '../assets/jeantimex-avatar.png'
import './lcd.css'
import '@fontsource/source-sans-3/latin-600.css'

// The reference LCD fits nine menu rows below the title bar.
export interface Menu {
  category?: 'album' | 'artist' | 'playlist' | 'track' | 'games'
  coverFlow?: boolean
  status?: 'loading' | 'error'
  albumTitle?: string
  artwork?: string
  artist?: string
  name: string
  value?: () => string
  pages?: string[]
  notice?: string
  prepare?: () => void
  action?: () => 'stay' | 'back'
  initialIndex?: () => number
  editor?: { current: () => number; advance: () => boolean }
  level?: () => number
  adjust?: (delta: number) => void
  heading?: string
  zone?: string
  alarmEnabled?: () => boolean
  clockAction?: () => number
  children?: Menu[]
  contact?: Contact
  video?: string
  duration?: number
  launches?: number
  genreCounts?: [number, number]
  songs?: Song[]
  book?: Song
  chapterStart?: number
}

function albums(tracks: Song[]): Menu[] {
  const groups = new Map<string, Song[]>()
  for (const song of tracks) {
    const key = song.albumId ?? song.album
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(song)
  }
  return Array.from(groups.values(), (songs): Menu => ({
    name: songs[0].album,
    category: 'album',
    songs: songs.sort((a, b) => a.track - b.track),
  }))
}

function browseBy(
  tracks: Song[],
  field: 'artist' | 'genre' | 'composer',
  children: (songs: Song[]) => Menu[],
): Menu[] {
  const groups = new Map<string, Song[]>()
  for (const song of tracks) {
    const raw = song[field]
    const name =
      (typeof raw === 'string' && raw.trim()) ||
      (field === 'genre'
        ? 'Unknown Genre'
        : field === 'composer'
          ? 'Unknown Composer'
          : 'Unknown Artist')
    if (!groups.has(name)) groups.set(name, [])
    groups.get(name)!.push(song)
  }
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, songs]) => ({
      name,
      category: field === 'artist' ? 'artist' : undefined,
      children: children(songs),
    }))
}

function createMenus(
  lockMenu: Menu,
  games: Menu[],
  photosMenu: Menu,
  videosMenu: Menu,
  voiceMemosMenu: Menu,
  sleepMenu: Menu,
  onAlarmChange: () => void,
  setPhotoMusicChoices: (names: string[]) => void,
) {
  let translate = (text: string) => text
  let locale: () => LocaleCode = () => 'en'
  const contacts = makeContacts()
  const search = makeMusicSearch((text) => translate(text))
  const artistMenu: Menu = { name: 'Artists', children: [] }
  const albumMenu: Menu = { name: 'Albums', children: [] }
  const songMenu: Menu = { name: 'Songs', songs: [] }
  const genres: Menu = { name: 'Genres', children: [] }
  const composers: Menu = { name: 'Composers', children: [] }
  const topRated: Menu = {
    name: 'Top Rated',
    songs: [],
    prepare() {
      const ranked = songMenu.songs!.map((song) => ({ song, rating: songRating(song) }))
      this.songs = ranked
        .filter(({ rating }) => rating >= 4)
        .sort((a, b) => b.rating - a.rating)
        .map(({ song }) => song)
    },
  }
  const mixes = makeOnTheGo((mix) => {
    if (classic) {
      mix.category = 'playlist'
      search.addPlaylist(mix)
    }
    playlists.push(mix)
    alarmSounds.push(mix.name)
    setPhotoMusicChoices(playlists.map((entry) => entry.name))
  })
  const onTheGo = mixes.menu
  const books: Menu = { name: 'Audiobooks', children: [] },
    compilations: Menu = { name: 'Compilations', children: [] }
  const playHistory = makePlayHistory()
  const recentlyPlayed: Menu = { name: 'Recently Played', songs: [] }
  const mostPlayed: Menu = { name: 'Top 25 Most Played', songs: [] }
  const playlists: Menu[] = [onTheGo, topRated, recentlyPlayed, mostPlayed, ...mixes.savedMenus]
  function updatePlayHistory() {
    const { recent, most } = playHistory.playlists(songMenu.songs!)
    recentlyPlayed.songs = recent
    mostPlayed.songs = most
  }
  if (classic) for (const playlist of playlists) playlist.category = 'playlist'
  const music: Menu = {
    name: 'Music',
    children: [
      ...(classic ? [coverFlowMenu(albumMenu)] : []),
      { name: 'Playlists', children: playlists },
      artistMenu,
      albumMenu,
      songMenu,
      genres,
      composers,
      books,
      search.menu,
    ],
  }
  function storePlaylist(key: string, playlist: Menu) {
    savePreference(key, JSON.stringify(playlist.songs!.map((song) => song.file)))
  }
  function updateTopRated() {
    topRated.prepare!()
    storePlaylist('playlist.topRated', topRated)
  }
  const shuffleSongs: Menu = { name: 'Shuffle Songs' }
  const nowPlaying: Menu = { name: 'Now Playing' }
  const about: Menu = { name: 'About' }
  const alarmSounds = ['Beep', ...playlists.map((p) => p.name)]
  const { clock, alarms, checkAlarms } = makeClockMenu(
    alarmSounds,
    () => settings.hour24,
    onAlarmChange,
    sleepMenu,
    () => settings.now(),
    (text) => settings.label(text),
  )
  const calendar = makeCalendar(
    () => locale(),
    (text) => translate(text),
  )
  const stopwatch = makeStopwatch(
    (text) => translate(text),
    () => locale(),
  )
  const settingsMenu: Menu = { name: 'Settings' }
  const gameMenu: Menu = { name: 'Games', category: 'games', children: games }
  const notes: Menu = {
    name: 'Notes',
    children: [{ name: 'A Letter to Steve', pages: letterToSteve }],
  }
  if (classic) {
    calendar.menu.name = 'Calendars'
    calendar.month.name = 'All Calendars'
    for (const game of games)
      game.launches = Number(readPreference('classic.plays.' + game.name)) || 0
    calendar.todo.name = 'To Do’s'
  }
  const extrasMenu: Menu = {
    name: 'Extras',
    children: classic
      ? [
          clock,
          calendar.menu,
          contacts.menu,
          alarms,
          gameMenu,
          notes,
          lockMenu,
          stopwatch.menu,
          voiceMemosMenu,
        ]
      : [
          clock,
          gameMenu,
          contacts.menu,
          calendar.menu,
          notes,
          stopwatch.menu,
          lockMenu,
          voiceMemosMenu,
        ],
  }
  let remoteMusic: { menu: Menu; entries: Menu[] } | undefined
  let shows: Menu[] = []
  const podcasts: Menu = {
    name: 'Podcasts',
    get children() {
      return remoteMusic
        ? []
        : [
            ...shows,
            ...(videosMenu.children?.find((row) => row.name === 'Video Podcasts')?.children ?? []),
          ]
    },
    get notice() {
      return this.children?.length ? undefined : 'No Podcasts'
    },
  }
  const rootMenu: Menu = {
    name: 'iPod',
    children: [
      music,
      ...(classic ? [videosMenu, photosMenu, podcasts] : [photosMenu, videosMenu]),
      extrasMenu,
      settingsMenu,
      shuffleSongs,
      nowPlaying,
    ],
  }

  const settings = makeSettings(rootMenu, settingsMenu, about)
  translate = settings.label
  locale = () => settings.locale
  videosMenu.children!.push(
    classic ? settings.videoSettings : { name: 'Video Settings', children: [settings.widescreen] },
  )
  Object.assign(calendar.alarms, settings.calendarAlarm)
  const musicEntries = music.children!
  function setMusicSource(menu?: Menu) {
    remoteMusic = menu ? { menu, entries: menu.children! } : undefined
    applyMenuSettings()
  }
  function applyMenuSettings() {
    contacts.update(settings.contactsSortLastFirst, settings.contactsDisplayLastFirst)
    if (remoteMusic) remoteMusic.menu.children = settings.configureMusic(remoteMusic.entries)
    else {
      const visible = musicEntries.slice()
      if (settings.compilations)
        visible.splice(classic ? visible.indexOf(albumMenu) + 1 : visible.length, 0, compilations)
      music.children = settings.configureMusic(visible)
    }
  }
  applyMenuSettings()
  return {
    search,
    settingsMenu,
    music,
    musicEntries,
    settings,
    contacts,
    applyMenuSettings,
    setMusicSource,
    podcasts,
    getAlbums: () =>
      remoteMusic ? remoteMusic.entries.find((entry) => entry.name === 'Albums') : albumMenu,
    rootMenu,
    extrasMenu,
    nowPlaying,
    about,
    clock,
    checkAlarms,
    playlists,
    calendar,
    stopwatch,
    shuffleSongs,
    songMenu,
    onTheGo,
    persistOnTheGo: mixes.persist,
    topRated,
    updateTopRated,
    onSongFinished(song: Song) {
      playHistory.finish(song)
      updatePlayHistory()
    },
    setLibrary(catalog: Song[], previewLists: Menu[]) {
      books.children = catalog
        .filter((song) => song.kind === 'audiobook')
        .map((book) => ({
          name: book.title,
          book,
          children: book.chapters?.length
            ? [
                { name: 'Resume', book },
                ...book.chapters.map((chapter, index) => ({
                  name: `${index + 1}. ${chapter.title}`,
                  book,
                  chapterStart: chapter.start,
                })),
              ]
            : undefined,
        }))
      shows = albums(catalog.filter((song) => song.kind === 'podcast'))
      const songs = catalog.filter((song) => song.kind !== 'audiobook' && song.kind !== 'podcast')
      mixes.restore(catalog)
      compilations.children = albums(songs.filter((song) => song.compilation))
      songMenu.songs = songs
      updatePlayHistory()
      updateTopRated()
      if (classic) for (const list of previewLists) list.category = 'playlist'
      playlists.unshift(...previewLists)
      const names = playlists.map((p) => p.name)
      alarmSounds.splice(1, alarmSounds.length - 1, ...names)
      setPhotoMusicChoices(names)
      albumMenu.children = albums(songs)
      artistMenu.children = browseBy(songs, 'artist', albums)
      genres.children = browseBy(songs, 'genre', (tracks) => {
        const artists = browseBy(tracks, 'artist', albums)
        return classic ? [{ name: 'All Albums', children: albums(tracks) }, ...artists] : artists
      })
      if (classic)
        for (const genre of genres.children) {
          genre.genreCounts = [genre.children!.length - 1, genre.children![0].children!.length]
        }
      composers.children = browseBy(songs, 'composer', albums)
      search.setLibrary(
        songs,
        artistMenu.children,
        albumMenu.children,
        classic ? [...playlists, ...books.children] : [],
      )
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
  root.className = classic ? 'ipod-lcd classic' : 'ipod-lcd'
  const header = document.createElement('header')
  const title = document.createElement('span'),
    battery = document.createElement('i')
  const state = document.createElement('span')
  state.className = 'lcd-play-state'
  state.setAttribute('aria-hidden', 'true')
  const sleepIndicator = document.createElement('span')
  sleepIndicator.className = 'lcd-sleep-indicator'
  header.append(state, sleepIndicator, title, battery)
  const list = document.createElement('ul')
  list.className = 'lcd-menu-list'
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
  const classicScreen = classic ? makeClassicScreen(lcd, title, state) : undefined
  const display = new T.MeshPhysicalMaterial({
    color: 0x050608,
    emissive: 0xffffff,
    emissiveMap: lcd.texture,
    toneMapped: false,
    ior: faceplate.ior,
    roughness: 0.12,
    clearcoat: faceplate.clearcoat,
    clearcoatRoughness: faceplate.clearcoatRoughness,
  })
  const screen = new T.Mesh(
    new T.PlaneGeometry(dimensions.lcdWidth, dimensions.lcdWidth * 0.75),
    display,
  )
  place(screen, 0, sy, faceZ)
  let bootTexture: T.CanvasTexture | undefined
  let bootTimeout: number | undefined
  function endBoot() {
    if (!bootTexture) return
    clearTimeout(bootTimeout)
    display.emissiveMap = lcd.texture
    bootTexture.dispose()
    bootTexture = undefined
    refresh()
    onPaint()
  }
  function showBootScreen() {
    if (asleep) return
    bootTexture = artwork(320, 240, (ctx) => {
      ctx.fillStyle = '#050505'
      ctx.fillRect(0, 0, 320, 240)
      ctx.translate(160 - 12 * 2.8, 120 - 11.4 * 2.8)
      ctx.scale(2.8, 2.8)
      const silver = ctx.createLinearGradient(0, 0, 0, 23)
      silver.addColorStop(0, '#eee')
      silver.addColorStop(1, '#aaa')
      ctx.fillStyle = silver
      ctx.fill(appleMark)
    })
    display.emissiveMap = bootTexture
    announce.textContent = 'Starting iPod'
    onPaint()
    bootTimeout = window.setTimeout(endBoot, 1200)
  }
  let translateVideoText = (text: string) => text
  const videos = makeVideos(onPaint, (text) => translateVideoText(text))
  const photos = makePhotoLibrary(
    () => lcd.requestPaint(),
    () => refresh(),
    (texture) => {
      display.emissiveMap = texture ?? lcd.texture
      onPaint()
    },
    () => {
      if (current().menu === photos.slideshow) {
        history.pop()
        refresh('back')
      }
    },
    (name) => {
      if (apple.signedIn) return
      const playlist = playlists.find((entry) => entry.name === name)
      playlist?.prepare?.()
      if (playlist?.songs?.length) return player.start(playlist.songs, 0, false)
      if (player.active && !player.paused) player.toggle()
    },
  )
  function startSlideshow(index: number) {
    photos.start(index)
    history.push({ menu: photos.slideshow, index: 0, first: 0 })
    tick()
    refresh('forward')
  }
  let asleep = false
  let translateSleepText = (text: string) => text
  const sleepTimer = makeSleepTimer(
    sleep,
    () => refresh(),
    (text) => translateSleepText(text),
  )
  let translateLockText = (text: string) => text
  const lock = makeScreenLock(
    () => refresh(),
    (text) => translateLockText(text),
  )
  const quizMenu: Menu = { name: 'Music Quiz', children: [] }
  const solitaireMenu: Menu = { name: 'Solitaire', children: [] }
  const parachuteMenu: Menu = { name: 'Parachute', children: [] }
  const bullsMenu: Menu = { name: '1A2B', children: [] }
  const brickMenu: Menu = { name: 'Brick', children: [] }
  const spectrum = bindSpectrum(
    document.querySelector<HTMLCanvasElement>('#music-spectrum')!,
    waveColor,
  )
  const quiz = makeMusicQuiz(() => refresh(), spectrum)
  const voiceMemos = makeVoiceMemos(
    () => refresh(),
    () => {
      if (apple.signedIn) return apple.pause()
      if (player.active && !player.paused) player.toggle()
    },
    (detail, confirm) => {
      if (current().menu !== detail && current().menu !== confirm) return
      const depth = history.findIndex((entry) => entry.menu === voiceMemos.menu)
      if (depth >= 0) history.splice(depth + 1)
      refresh('back')
    },
  )
  let resumeMusic = false
  const {
    search,
    settingsMenu,
    music,
    musicEntries,
    settings,
    contacts,
    applyMenuSettings,
    setMusicSource,
    podcasts,
    getAlbums,
    rootMenu,
    extrasMenu,
    nowPlaying,
    about,
    clock,
    checkAlarms,
    playlists,
    calendar,
    stopwatch,
    shuffleSongs,
    songMenu,
    setLibrary,
    onSongFinished,
    updateTopRated,
    onTheGo,
    persistOnTheGo,
    topRated,
  } = createMenus(
    lock.menu,
    [brickMenu, quizMenu, parachuteMenu, solitaireMenu, bullsMenu],
    photos.menu,
    videos.menu,
    voiceMemos.menu,
    sleepTimer.menu,
    () => checkClock(true),
    photos.setMusicChoices,
  )
  translateLockText = settings.label
  translateVideoText = settings.label
  translateSleepText = settings.label
  photos.setMusicChoices(playlists.map((entry) => entry.name))
  const history = [{ menu: rootMenu, index: 0, first: 0 }]
  const current = () => history[history.length - 1]
  function playBook(entry: Menu) {
    tick()
    player.start([entry.book!], 0, false, entry.chapterStart)
    enter(nowPlaying)
    refresh('forward')
  }
  // Remember browsing frames after Menu pops them. A picker with its own
  // initial selection (such as EQ or a confirmation) always gets a fresh frame.
  const visited = new WeakMap<Menu, (typeof history)[number]>()
  function enter(menu: Menu) {
    if (!menu.initialIndex && (menu.children || menu.songs)) {
      const saved = visited.get(menu)
      if (saved) {
        history.push(saved)
        return
      }
    }
    const frame = { menu, index: menu.initialIndex?.() ?? 0, first: 0 }
    if (!menu.initialIndex && (menu.children || menu.songs)) visited.set(menu, frame)
    history.push(frame)
  }
  let flashed: { menu: Menu; index: number } | undefined
  const announce = document.createElement('span')
  announce.className = 'lcd-announcement'
  announce.setAttribute('role', 'status')
  document.body.append(announce)
  const player = makeMusicPlayer(
    () => refresh(),
    spectrum,
    settings,
    updateTopRated,
    onSongFinished,
  )
  const apple = makeAppleMusic(
    settings,
    refresh,
    switchSource,
    () => {
      if (current().menu === apple.shuffle) history.pop()
      if (current().menu !== nowPlaying) enter(nowPlaying)
      refresh('forward')
    },
    () => current().menu,
  )
  const settingsRows = settingsMenu.children!
  const afterLegal = settingsRows.findIndex((row) => row.name === 'Legal') + 1
  settingsRows.splice(classic ? afterLegal : 1, 0, apple.account)
  function playback() {
    return apple.signedIn ? apple : player
  }
  function switchSource() {
    classicScreen?.reset()
    if (classic) {
      const groups = apple.signedIn
        ? apple.music.children!.filter((entry) => !entry.coverFlow && entry !== search.menu)
        : undefined
      search.useCollections(groups)
      if (groups && !apple.music.children!.includes(search.menu))
        apple.music.children!.push(search.menu)
    }
    if (player.active && !player.paused) player.toggle()
    player.resetBar()
    player.applySettings()
    if (!apple.signedIn) player.clearRemote()
    const replacements = new Map<Menu, Menu | undefined>()
    if (apple.signedIn) {
      replacements.set(music, apple.music)
      replacements.set(videos.menu, apple.videos)
      replacements.set(shuffleSongs, apple.shuffle)
      for (const entry of musicEntries)
        replacements.set(
          entry,
          apple.music.children!.find((item) => item.name === entry.name),
        )
    }
    if (classic) setMusicSource(apple.signedIn ? apple.music : undefined)
    settings.replaceShortcuts(replacements)
    if (current().menu !== apple.account) {
      if (current().menu.video) {
        videos.close()
        display.emissiveMap = lcd.texture
      }
      history.splice(1)
      current().index = current().first = 0
    }
    refresh()
  }
  // Allocate each game's LCD canvas and artwork on its first visit. Retain the
  // instance so leaving a game and returning preserves its board and controls.
  type ArcadeGame = ReturnType<typeof makeSolitaire> & { back?: () => boolean }
  const arcade = new Map<Menu, ArcadeGame>()
  const isPlaying = () => playback().active && !playback().paused
  const gameFactories = new Map<Menu, () => ArcadeGame>([
    [bullsMenu, () => makeBullsAndCows(onPaint)],
    [solitaireMenu, () => makeSolitaire(onPaint)],
    [
      brickMenu,
      () => {
        const brick = makeBrick(onPaint, isPlaying)
        return {
          ...brick,
          move: (radians: number) => brick.move(radians * 74),
          pause: brick.press,
          hint: 'Turn the wheel to move the paddle.',
        }
      },
    ],
    [
      parachuteMenu,
      () => ({
        ...makeParachute(onPaint, isPlaying),
        hint: 'Turn the wheel to aim. Press Center to start or fire.',
      }),
    ],
  ])
  const activeGame = () => (lock.active ? undefined : arcade.get(current().menu))
  const tick = () => {
    if (settings.clicker) playWheelTick()
  }
  let lightTimer: number | undefined
  const stopwatchIdleMs = 3 * 60 * 1000
  let idleStopwatchTimer: number | undefined
  function checkStopwatchIdle() {
    idleStopwatchTimer = undefined
    if (!stopwatch.running || asleep || current().menu === stopwatch.timer) return
    if (
      isPlaying() ||
      current().menu.video ||
      current().menu === photos.slideshow ||
      activeGame() ||
      history.some((entry) => entry.menu === voiceMemos.menu)
    ) {
      idleStopwatchTimer = window.setTimeout(checkStopwatchIdle, stopwatchIdleMs)
      return
    }
    stopwatch.toggle()
    sleep()
  }
  const alarmBanner = makeAlarmBanner(place, sy, faceZ, onPaint)
  function sleep() {
    if (asleep) return
    endBoot()
    classicScreen?.stop()
    asleep = true
    clearTimeout(idleStopwatchTimer)
    sleepTimer.cancel()
    clearTimeout(lightTimer)
    clearTimeout(titleTimer)
    clearTimeout(clockTimer)
    clearInterval(stopwatchInterval)
    stopwatchInterval = undefined
    if (player.active && !player.paused) player.toggle()
    apple.pause()
    apple.video.classList.remove('on-screen')
    if (current().menu.video) videos.close()
    activeGame()?.close()
    if (current().menu === quizMenu) quiz.close()
    resumeMusic = false
    if (history.some((entry) => entry.menu === voiceMemos.menu)) voiceMemos.close()
    photos.stop()
    alarmBanner.hide()
    lock.back()
    history.splice(1)
    current().index = current().first = 0
    display.emissiveMap = lcd.texture
    display.emissiveIntensity = 0
    announce.textContent = 'iPod asleep'
    onPaint()
  }
  function wakeFromSleep() {
    if (!asleep) return false
    asleep = false
    wake()
    refresh()
    return true
  }
  function illuminate(on: boolean) {
    display.emissiveIntensity = (0.25 + settings.brightness) * (on ? 1 : 0.35)
    if (screenInitialized) onPaint()
  }
  function wake() {
    clearTimeout(idleStopwatchTimer)
    if (classic && stopwatch.running)
      idleStopwatchTimer = window.setTimeout(checkStopwatchIdle, stopwatchIdleMs)
    endBoot()
    clearTimeout(lightTimer)
    illuminate(settings.light !== 'Off')
    const seconds = parseInt(settings.light)
    if (Number.isFinite(seconds))
      lightTimer = window.setTimeout(() => illuminate(false), seconds * 1000)
  }
  const credits = document.createElement('section')
  credits.className = 'lcd-about'
  credits.innerHTML = `
    <div class="lcd-about-author">
      <img alt="jeantimex’s GitHub avatar" width="104" height="104">
      <div><h2>iPod 3D</h2><p>By jeantimex</p></div>
    </div>
    <p>A tribute to the ${classic ? '2007 iPod classic' : '2005 iPod'}, modeled in code with Three.js. Spin the click wheel to browse your music and play a song.</p>
    <p class="lcd-about-release">Released <time datetime="2026-12-06">December 6, 2026</time><br>
      Built <time datetime="${__BUILD_TIMESTAMP__}"></time></p>
  `
  const buildTime = credits.querySelector<HTMLTimeElement>('.lcd-about-release time:last-child')!
  buildTime.textContent = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }).format(new Date(buildTime.dateTime))
  const avatar = credits.querySelector('img')!
  avatar.onload = () => {
    if (current().menu === about) lcd.requestPaint()
  }
  avatar.src = avatarUrl
  root.append(
    player.panel,
    photos.panel,
    credits,
    calendar.panel,
    stopwatch.panel,
    lock.panel,
    search.panel,
    quiz.panel,
  )
  let stopwatchInterval: number | undefined
  function tickStopwatch() {
    if (document.hidden || lcd.paintingSnapshot) return
    if (!classic) stopwatch.render()
    lcd.requestPaint()
  }
  let clockTimer: number | undefined
  let titleTimer: number | undefined
  function refresh(direction?: 'forward' | 'back', selectionChanged = false) {
    if (asleep || bootTexture) return
    const page = current()
    classicScreen?.stop()
    settings.syncHome(playback().active)
    const showingVideo = page.menu === nowPlaying && apple.playingVideo && !lock.active
    apple.updateVideo(showingVideo)
    if (page.menu === topRated) {
      if (direction === 'back') topRated.prepare!()
      page.index = Math.min(page.index, Math.max(0, topRated.songs!.length - 1))
    }
    if (page.menu.children)
      page.index = Math.min(page.index, Math.max(0, page.menu.children.length - 1))
    const { menu, index } = page
    const { name } = menu
    const minutesLeft = sleepTimer.remaining()
    sleepIndicator.hidden = lock.active || !minutesLeft || (menu !== clock && menu !== nowPlaying)
    if (!sleepIndicator.hidden) {
      sleepIndicator.textContent = String(minutesLeft)
      sleepIndicator.setAttribute(
        'aria-label',
        'Sleep timer: ' + minutesLeft + ' minutes remaining',
      )
    }
    clearTimeout(titleTimer)
    if (showingVideo) {
      player.panel.hidden = true
      announce.textContent = apple.display?.title ?? 'Music Videos'
      onPaint()
      return
    }
    if (menu.video && !lock.active) {
      announce.textContent = menu.name
      return
    }
    const game = activeGame()
    if (game) {
      announce.textContent = menu.name + '. ' + game.hint
      return
    }
    const photoLabel = lock.active ? '' : photos.render(menu, index)
    if (lock.active) photos.panel.hidden = true
    lock.panel.hidden = !lock.active
    quiz.panel.hidden = lock.active || menu !== quizMenu
    search.panel.hidden = lock.active || menu !== search.menu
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
      if (classicScreen) classicScreen.combination(lock.display, settings, direction)
      else lcd.requestPaint(direction)
      return
    }
    title.textContent = settings.label(menu.heading ?? name)
    if (settings.titleClock && menu.children?.length) {
      function showTime() {
        title.textContent = settings.now().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: !settings.hour24,
          timeZone: settings.zone,
        })
        lcd.requestPaint()
        titleTimer = window.setTimeout(showTime, 60000 - (settings.now().getTime() % 60000))
      }
      titleTimer = window.setTimeout(showTime, 1800)
    }
    const onClock = menu === clock
    list.classList.toggle('lcd-clocks', onClock)
    const flowBack = classic && history.at(-2)?.menu.coverFlow === true && menu.category === 'album'
    const firstChild = menu.children?.[0]
    const largeRows =
      classic &&
      (menu.category === 'games' ||
        !!firstChild?.video ||
        firstChild?.category === 'album' ||
        firstChild?.songs?.[0]?.kind === 'podcast' ||
        (menu === apple.videos.children?.[0] && !!firstChild?.category))
    const detailed =
      classic &&
      menu !== rootMenu &&
      !menu.coverFlow &&
      !firstChild?.action &&
      (largeRows ||
        firstChild?.category === 'playlist' ||
        (firstChild?.category === 'track' && menu.category !== 'album') ||
        (!!firstChild?.book && !menu.book) ||
        (!!menu.songs?.length && menu.category !== 'album') ||
        !!firstChild?.genreCounts)
    const visibleRows = onClock ? 4 : flowBack ? 7 : largeRows ? 4 : detailed ? 5 : 9
    window.clearTimeout(clockTimer)
    const now = settings.now()
    if (onClock) clockTimer = window.setTimeout(refresh, 60000 - (now.getTime() % 60000))
    const source = playback()
    state.dataset.state = source.active ? (source.paused ? 'paused' : 'playing') : 'idle'
    player.panel.hidden = !(menu === nowPlaying && source.active)
    credits.hidden = menu !== about
    calendar.panel.hidden = menu !== calendar.month
    stopwatch.panel.hidden = menu !== stopwatch.timer
    body.hidden =
      !photos.panel.hidden ||
      !credits.hidden ||
      !player.panel.hidden ||
      !calendar.panel.hidden ||
      !stopwatch.panel.hidden ||
      !search.panel.hidden ||
      !quiz.panel.hidden
    if (stopwatch.panel.hidden || !stopwatch.running) {
      window.clearInterval(stopwatchInterval)
      stopwatchInterval = undefined
    }
    if (!stopwatch.panel.hidden) {
      if (stopwatch.running && stopwatchInterval === undefined)
        stopwatchInterval = window.setInterval(tickStopwatch, 66)
      if (classicScreen) {
        announce.textContent = settings.label('Stopwatch') + ', ' + stopwatch.snapshot().laps[0][0]
        classicScreen.timerScreen(stopwatch, settings, direction)
      } else {
        announce.textContent = stopwatch.render()
        lcd.requestPaint(direction)
      }
      return
    }
    if (photoLabel) {
      announce.textContent = photoLabel
      lcd.requestPaint(direction)
      return
    }
    if (!quiz.panel.hidden) {
      announce.textContent = quiz.render()
      lcd.requestPaint(direction)
      return
    }
    if (classicScreen && (!search.panel.hidden || menu === search.results)) {
      const editing = menu === search.menu
      const input = editing ? search.render() : ''
      const result = search.results.children![index]
      announce.textContent = [
        search.results.heading,
        input,
        editing ? search.summary.artist : result.name,
      ]
        .filter(Boolean)
        .join(', ')
      page.first = T.MathUtils.clamp(page.first, Math.max(0, index - 3), index)
      classicScreen.searchList(
        search.results,
        index,
        page.first,
        editing ? search.keyboard : undefined,
        settings,
        direction,
      )
      return
    }
    if (!search.panel.hidden) {
      announce.textContent = search.render()
      lcd.requestPaint(direction)
      return
    }
    if (!calendar.panel.hidden) {
      title.textContent = calendar.render()
      announce.textContent = calendar.dateLabel
      lcd.requestPaint(direction)
      return
    }
    if (classicScreen && onClock) {
      announce.textContent =
        settings.label(name) + ', ' + settings.label(menu.children![index].name)
      classicScreen.worldClock(menu.children![index], settings, direction)
      return
    }
    if (classicScreen && menu === about) {
      const videosCount = new Set(
        videos.menu.children?.flatMap(
          (category) =>
            category.children?.flatMap((item) => (item.video ? [item.video] : [])) ?? [],
        ),
      ).size
      const entries: [string, string][] = [
        [settings.label('Songs'), apple.signedIn ? '—' : String(songMenu.songs?.length ?? 0)],
        [settings.label('Videos'), apple.signedIn ? '—' : String(videosCount)],
        [settings.label('Podcasts'), String(podcasts.children!.length)],
        [settings.label('Photos'), String(photos.entries.length)],
        [
          settings.label('Games'),
          String(
            extrasMenu.children!.find((row) => row.category === 'games')?.children?.length ?? 0,
          ),
        ],
        [settings.label('Contacts'), String(contacts.menu.children?.length ?? 0)],
      ]
      announce.textContent =
        settings.label('About') +
        ' ' +
        (index + 1) +
        '/3, ' +
        (index === 1
          ? entries.flat().join(', ')
          : index === 2
            ? settings.label('Version') +
              ' ' +
              __APP_VERSION__ +
              ', ' +
              settings.label('Model') +
              ' A1238'
            : 'iPod classic 80 GB')
      classicScreen.deviceInfo(entries, index, settings, direction)
      return
    }
    if (body.hidden) {
      if (!player.panel.hidden) player.render(apple.display)
      announce.textContent = (credits.hidden ? player.panel : credits).textContent
      lcd.requestPaint(direction)
      return
    }
    list.replaceChildren()
    if (menu.contact) {
      const fields = menu.contact.fields
      track.hidden = fields.length <= fieldsPerScreen
      if (!track.hidden) {
        thumb.style.height = (100 * fieldsPerScreen) / fields.length + '%'
        thumb.style.top = (100 * index) / fields.length + '%'
      }
      drawContact(list, menu.contact, index)
      announce.textContent = [
        menu.name,
        ...fields.slice(index, index + fieldsPerScreen).map((f) => f.label + ' ' + f.value),
      ].join(', ')
      lcd.requestPaint(direction)
      return
    }
    if (menu.pages) {
      track.hidden = true
      const text = document.createElement('li')
      text.className = 'lcd-letter'
      text.textContent = menu.pages[index]
      const count = document.createElement('li')
      count.className = 'lcd-letter-page'
      count.textContent = index + 1 + ' / ' + menu.pages.length
      list.append(text, count)
      announce.textContent = text.textContent + ' ' + count.textContent
      lcd.requestPaint(direction)
      return
    }
    if (menu.notice) {
      track.hidden = true
      const note = document.createElement('li')
      note.className = 'lcd-legal'
      note.textContent = settings.label(menu.notice)
      list.append(note)
      announce.textContent = settings.label(menu.notice)
      lcd.requestPaint(direction)
      return
    }
    if (menu.editor && classicScreen) {
      const fields = menu.children!.map((field) => {
        let value = field.value!()
        if (field.name === 'Hour' && !settings.hour24 && /^\d+$/.test(value)) {
          const hour = Number(value)
          value = String(hour % 12 || 12) + (hour < 12 ? ' AM' : ' PM')
        }
        return [settings.label(field.name), value] as const
      })
      announce.textContent =
        settings.label(menu.name) + ', ' + fields[menu.editor.current()].join(' ')
      classicScreen.editor(settings.label(menu.name), fields, menu.editor.current(), direction)
      return
    }
    if (menu.level && classicScreen) {
      announce.textContent = settings.label(menu.name) + ' ' + menu.level() + '%'
      classicScreen.level(menu, settings, direction)
      return
    }
    if (menu.level) {
      track.hidden = true
      const meter = document.createElement('li')
      meter.className = 'lcd-setting-meter'
      meter.innerHTML = '<div class="lcd-level"><div></div></div>'
      meter.querySelector<HTMLElement>('.lcd-level > div')!.style.width = menu.level() + '%'
      list.append(meter)
      announce.textContent = menu.name + ' ' + menu.level() + '%'
      lcd.requestPaint(direction)
      return
    }
    const items =
      menu.children?.map((child) => child.name) ?? menu.songs?.map((song) => song.title) ?? []
    // Keep the window still until the highlight crosses its top or bottom edge.
    page.first = T.MathUtils.clamp(page.first, Math.max(0, index - visibleRows + 1), index)
    track.hidden = items.length <= visibleRows
    if (!track.hidden) {
      thumb.style.height = `${(visibleRows / items.length) * 100}%`
      thumb.style.top = `${(page.first / items.length) * 100}%`
    }
    for (let i = page.first; i < Math.min(items.length, page.first + visibleRows); i++) {
      const label = menu.songs ? items[i] : settings.label(items[i])
      const row = document.createElement('li')
      row.textContent = label
      const settingValue = menu.children?.[i]?.value?.()
      if (settingValue) {
        const value = document.createElement('span')
        value.className = 'lcd-setting-value'
        value.textContent = settings.label(settingValue)
        row.append(value)
      }
      if (onClock)
        drawClockRow(row, menu.children![i], now, settings.hour24, settings.label, settings.locale)
      row.classList.toggle(
        'selected',
        i === index && !(flashed?.menu === menu && flashed.index === i),
      )
      if (
        menu.children?.[i] === about ||
        menu.children?.[i].notice ||
        menu.children?.[i].pages ||
        menu.children?.[i].contact ||
        menu.children?.[i].children ||
        menu.children?.[i].songs
      ) {
        const arrow = document.createElement('span')
        arrow.className = 'lcd-menu-arrow'
        arrow.setAttribute('aria-hidden', 'true')
        row.append(arrow)
        if (settingValue) row.classList.add('lcd-value-with-arrow')
      }
      list.append(row)
    }
    if (!items.length) {
      const message = document.createElement('li')
      message.textContent =
        menu === topRated
          ? 'Rate songs 4 or 5 stars to add them.'
          : name === 'Now Playing' || name === 'Shuffle Songs'
            ? 'No song selected'
            : 'No items'
      list.append(message)
    }
    announce.textContent = [name, items[index]].filter(Boolean).join(', ')
    if (classicScreen && firstChild?.status) {
      classicScreen.status(firstChild.name, firstChild.status, direction)
      return
    }
    if (classicScreen && items.length && (detailed || flowBack)) {
      if (flowBack) title.textContent = 'Cover Flow'
      classicScreen.libraryList(
        menu,
        index,
        page.first,
        visibleRows,
        flowBack,
        direction,
        flashed?.menu === menu && flashed.index === index,
        settings,
      )
      return
    }
    if (classicScreen && items.length && menu.children) {
      if (menu === stopwatch.menu) {
        classicScreen.split('menu', menu.children, index, page.first, [], settings, direction, {
          watch: stopwatch,
        })
        return
      }
      if (settings.previewMenus.includes(menu)) {
        classicScreen.split('picker', menu.children, index, page.first, [], settings, direction, {
          picker: menu,
        })
        return
      }
      const library = apple.signedIn ? apple.music : music
      const albums = getAlbums()
      if (menu.coverFlow && !menu.children[index].action) {
        classicScreen.flow(menu.children, index, direction)
        return
      }
      if (
        menu === settingsMenu ||
        menu === apple.account ||
        menu === calendar.menu ||
        menu === rootMenu ||
        menu === library ||
        menu === videos.menu ||
        menu === apple.videos ||
        menu === photos.menu ||
        menu === extrasMenu
      ) {
        if (menu === library || menu.children[index] === library) albums?.prepare?.()
        let previews = albums?.children ?? []
        const selected = menu.children[index]
        if (selected.name === 'Shuffle Songs') {
          const songs = apple.signedIn
            ? apple.music.children?.find((row) => row.name === 'Songs')
            : songMenu
          songs?.prepare?.()
          previews = [
            {
              name: 'Songs',
              value: () =>
                apple.signedIn
                  ? songs?.children?.[0]?.status || !songs
                    ? '—'
                    : String(songs.children?.length ?? 0)
                  : String(songMenu.songs?.length ?? 0),
            },
          ]
        }
        const videoMenu = apple.signedIn ? apple.videos : videos.menu
        if (selected === photos.menu || selected.name === 'Photo Library') previews = photos.entries
        if (selected === videoMenu || menu === videoMenu) {
          const categories = selected === videoMenu ? videoMenu.children! : [selected]
          for (const category of categories)
            if (category.name === 'Music Videos') category.prepare?.()
        }
        if (menu.children[index] === nowPlaying) {
          const song = apple.signedIn ? apple.display : player.currentSong
          previews = song
            ? [
                {
                  name: song.title,
                  artist: song.artist,
                  artwork: apple.signedIn || !song.cover ? song.cover : mediaUrl(song.cover),
                },
              ]
            : []
        }
        classicScreen.split(
          menu === calendar.menu ||
            menu === extrasMenu ||
            menu.children[index] === extrasMenu ||
            extrasMenu.children!.includes(menu.children[index])
            ? 'extras'
            : menu === settingsMenu
              ? 'settings'
              : menu === apple.account
                ? 'account'
                : 'menu',
          menu.children,
          index,
          page.first,
          previews,
          settings,
          direction,
        )
        return
      }
    }
    if (selectionChanged && !onClock && items.length) lcd.paintSelection(list, track)
    else lcd.requestPaint(direction)
  }
  let screenInitialized = false
  wake()
  screenInitialized = true
  sleepTimer.update()
  refresh()
  void contacts
    .load()
    .then(() => {
      contacts.update(settings.contactsSortLastFirst, settings.contactsDisplayLastFirst)
      refresh()
    })
    .catch((error) => console.warn('Unable to load contacts', error))
  void videos
    .loadLibrary()
    .then(() => refresh())
    .catch((error) => console.warn('Unable to load video library', error))
  void defaultLibrary().then(({ songs, playlists: previewLists }) => {
    const catalog = [
      ...songs.filter((song) => classic || song.kind !== 'podcast'),
      aliceInWonderland,
    ]
    setLibrary(catalog, previewLists)
    player.restore(catalog)
    quiz.updateLibrary(songMenu.songs!, player.volume)
    refresh()
  })
  // Browser audio needs a gesture even when the user has disabled wheel clicks.
  window.addEventListener('pointerup', unlockAlarmAudio, { once: true })
  window.addEventListener('keydown', unlockAlarmAudio, { once: true })
  let alarmTimer: number
  let lastCheck = settings.now().getTime()
  function ringAlarm(title: string, sound: string) {
    if (!wakeFromSleep()) wake()
    const message = title + ' \u00b7 ' + settings.label('Alarm')
    alarmBanner.show(message)
    announce.textContent = message
    const playlist = playlists.find((p) => p.name === sound)
    playlist?.prepare?.()
    if (!apple.signedIn && playlist?.songs?.length) player.start(playlist.songs, 0, false)
    else playAlarmBeep()
  }
  function checkClock(edited = false) {
    clearTimeout(alarmTimer)
    const now = settings.now()
    const minute = Math.floor(now.getTime() / 60000)
    // A throttled background timer may skip a minute. Ignore stale alarms after long sleeps.
    const previous = Math.floor(lastCheck / 60000)
    const first =
      !edited && minute >= previous && minute - previous <= 5
        ? Math.min(previous + 1, minute)
        : minute
    lastCheck = now.getTime()
    for (let i = first; i <= minute; i++) checkAlarms(new Date(i * 60000), ringAlarm)
    alarmTimer = window.setTimeout(checkClock, 60000 - (now.getTime() % 60000))
  }
  checkClock()
  document.addEventListener('visibilitychange', () => checkClock())
  // Redraw the cached LCD texture once the display font is available.
  void document.fonts.load('600 34px "Source Sans 3"').then(
    () => lcd.requestPaint(),
    () => {},
  )
  function step(delta: number, listMultiplier = 1) {
    wake()
    const activeMenu = current().menu
    if (activeMenu.contact && !lock.active) {
      const page = current()
      const next = T.MathUtils.clamp(
        page.index + delta,
        0,
        Math.max(0, activeMenu.contact.fields.length - fieldsPerScreen),
      )
      if (next !== page.index) {
        page.index = next
        tick()
        refresh()
      }
      return
    }
    if (
      classic &&
      !lock.active &&
      ((activeMenu.video && videos.adjustingBrightness) ||
        (activeMenu === photos.slideshow && photos.adjustingBrightness) ||
        (activeMenu === nowPlaying && apple.adjustingBrightness))
    ) {
      settings.adjustBrightness(delta)
      wake()
      tick()
      if (activeMenu.video) videos.setBrightness(settings.brightness)
      else if (activeMenu === photos.slideshow) photos.setBrightness(settings.brightness)
      else {
        apple.extendVideoControls()
        refresh()
      }
      return
    }
    if (activeMenu.video && !lock.active) {
      tick()
      if (videos.scrubbing) return videos.seek(delta * 2)
      videos.setVolume(settings.adjustPlaybackVolume(delta))
      player.applySettings()
      return
    }
    const game = activeGame()
    if (game) {
      game.move((delta * 16) / 74)
      tick()
      return
    }
    if (activeMenu === photos.slideshow && !lock.active) {
      tick()
      return photos.move(delta)
    }
    const photoIndex = photos.entries.indexOf(activeMenu)
    if (photoIndex >= 0 && !lock.active) {
      const next = T.MathUtils.clamp(photoIndex + delta, 0, photos.entries.length - 1)
      if (next !== photoIndex) {
        current().menu = photos.entries[next]
        history[history.length - 2].index = next
        tick()
        refresh()
        photos.transition(photoIndex, next, delta < 0)
      }
      return
    }
    if (activeMenu === quizMenu && !lock.active) {
      quiz.turn(delta)
      tick()
      return
    }
    if (activeMenu === search.menu && !lock.active) {
      search.turn(delta)
      tick()
      refresh()
      return
    }
    if (activeMenu.adjust && !lock.active) {
      activeMenu.adjust(delta)
      player.applySettings()
      apple.setVolume()
      wake()
      tick()
      refresh()
      return
    }
    if (lock.active) {
      lock.turn(delta)
      tick()
      refresh()
      return
    }
    if (current().menu === stopwatch.timer) {
      if (!classic && stopwatch.step(delta)) {
        tick()
        refresh()
      }
      return
    }
    if (current().menu === calendar.month) {
      calendar.step(delta)
      tick()
      refresh()
      return
    }
    if (current().menu === nowPlaying && playback().active) {
      playback().turn(delta)
      tick()
      return
    }
    const page = current(),
      count = page.menu.pages?.length ?? page.menu.children?.length ?? page.menu.songs?.length
    if (!count) return
    const next = T.MathUtils.clamp(page.index + delta * listMultiplier, 0, count - 1)
    if (next === page.index) return
    page.index = next
    tick()
    refresh(undefined, true)
  }
  return {
    screen,
    setHold(locked: boolean) {
      if (!classic) return
      state.dataset.hold = String(locked)
      if (!asleep && !bootTexture) lcd.requestPaint()
    },
    videoLayer: apple.video,
    sleep,
    wakeFromSleep,
    showBootScreen,
    get asleep() {
      return asleep
    },
    step,
    centerHoldAction() {
      const page = current()
      const { menu, index } = page
      const now = classic && menu === nowPlaying && !apple.signedIn ? player.currentSong : undefined
      const song = now ?? menu.songs?.[index] ?? search.song(menu.children?.[index])
      if (lock.active || !song) return
      return () => {
        if (lock.active || current() !== page || page.index !== index) return
        if (now) {
          const tracks = songMenu.songs ?? []
          const album = albums(tracks).find((entry) => entry.name === now.album)
          const artist = musicEntries
            .find((entry) => entry.name === 'Artists')
            ?.children?.find((entry) => entry.name === now.artist)
          const options: Menu[] = []
          if (album) options.push({ songs: album.songs, name: 'Browse Album', heading: album.name })
          if (artist)
            options.push({ children: artist.children, name: 'Browse Artist', heading: artist.name })
          options.push(
            {
              name: 'Add to On-The-Go',
              action() {
                onTheGo.songs!.push(now)
                persistOnTheGo()
                return 'back'
              },
            },
            { name: 'Cancel', action: () => 'back' },
          )
          wake()
          tick()
          enter({ name: now.title, children: options })
          refresh('forward')
          return
        }
        const songs = onTheGo.songs!
        if (menu === onTheGo) {
          songs.splice(index, 1)
          page.index = Math.max(0, Math.min(index, songs.length - 1))
        } else {
          songs.push(song)
          const flash = (flashed = { menu, index })
          window.setTimeout(() => {
            if (flashed === flash) {
              flashed = undefined
              refresh()
            }
          }, 240)
        }
        persistOnTheGo()
        wake()
        tick()
        refresh()
        announce.textContent =
          song.title + (menu === onTheGo ? ' removed from' : ' added to') + ' On-The-Go'
      }
    },
    turnGameWheel(radians: number, crossedDetent: boolean) {
      const game = activeGame()
      if (!game) return false
      wake()
      game.move(radians)
      if (crossedDetent) tick()
      return true
    },
    get canScan() {
      return !apple.signedIn && !lock.active && current().menu === nowPlaying && player.active
    },
    startScan(direction: number) {
      if (!this.canScan) return
      wake()
      return player.startScan(direction)
    },
    togglePlayback() {
      wake()
      if (history.some((entry) => entry.menu === voiceMemos.menu) && !lock.active)
        return voiceMemos.toggle(current().menu)
      if (current().menu.video && !lock.active) return videos.toggle()
      const game = activeGame()
      if (game) {
        game.pause()
        return
      }
      if (current().menu === quizMenu && !lock.active) {
        quiz.toggle()
        return
      }
      if (lock.active) return
      const { menu, index } = current()
      const selected = menu.children?.[index]
      if (classic && (menu === stopwatch.timer || menu === stopwatch.menu)) {
        tick()
        stopwatch.toggle()
        if (!stopwatch.running && menu === stopwatch.timer) history.pop()
        current().first = current().index = 0
        if (stopwatch.running) enter(stopwatch.timer)
        refresh(stopwatch.running ? 'forward' : 'back')
        return
      }
      if (classic && menu === settings.volume) {
        tick()
        history.pop()
        if (settings.volumeLimit === 1) settings.saveVolumeCode('')
        else lock.requestCode('', (code) => settings.saveVolumeCode(code))
        refresh(settings.volumeLimit === 1 ? 'back' : 'forward')
        return
      }
      if (menu === photos.slideshow) return photos.toggle()
      if (selected === photos.library) return startSlideshow(0)
      if (menu === photos.library) return startSlideshow(index)
      const photo = photos.entries.indexOf(menu)
      if (photo >= 0) return startSlideshow(photo)
      // Browsing must never replace a playing or paused queue. Center explicitly
      // starts a different track. Play can start the selection with no queue.
      if (playback().active) return playback().toggle()
      if (selected?.book) return playBook(selected)
      if (apple.signedIn) {
        apple.play(selected)
        return
      }
      if (selected?.songs) selected.prepare?.()
      if (menu === onTheGo && !menu.songs?.[index]) return
      const tracks = selected?.songs ?? menu.songs
      if (tracks) {
        if (tracks.length) {
          tick()
          player.start(tracks, selected?.songs ? 0 : index, false)
          history.push({ menu: nowPlaying, index: 0, first: 0 })
          refresh('forward')
        }
        return
      }
    },
    skip(delta: number) {
      if (!lock.active && current().menu === photos.slideshow) return photos.move(delta)
      if (current().menu.video && !lock.active) {
        wake()
        return videos.seek(delta * 10)
      }
      if (
        !lock.active &&
        (current().menu === photos.library || photos.entries.includes(current().menu))
      ) {
        step(delta)
        return
      }
      wake()
      const game = activeGame()
      if (game) {
        game.move((delta * 16) / 74)
        return
      }
      if (current().menu === quizMenu && !lock.active) {
        quiz.turn(delta)
        return
      }
      if (current().menu === search.menu && !lock.active) {
        search.edit(delta > 0)
        tick()
        refresh()
        return
      }
      if (lock.active) {
        lock.move(delta)
        refresh()
        return
      }
      if (history.some((entry) => entry.menu === voiceMemos.menu)) return step(delta)
      if (current().menu.coverFlow) return step(delta)
      if (playback().active) playback().skip(delta)
      else step(delta)
    },
    select() {
      wake()
      if (lock.active) {
        tick()
        if (lock.select() === 'configured') {
          if (current().menu !== lock.menu) enter(lock.menu)
          current().index = 0
        }
        refresh(lock.active ? undefined : 'back')
        return
      }
      if (current().menu === stopwatch.timer) {
        tick()
        if (classic) {
          stopwatch.lap()
          refresh()
        } else if (stopwatch.press()) {
          history.pop()
          refresh('back')
        } else refresh()
        return
      }
      if (current().menu === nowPlaying && playback().active) {
        playback().nextDisplayMode()
        return
      }
      const page = current()
      const child = page.menu.children?.[page.index]
      if (
        classic &&
        page.menu === stopwatch.menu &&
        (child === stopwatch.fresh || child === stopwatch.timer)
      ) {
        tick()
        if (child === stopwatch.fresh) stopwatch.startNew()
        else if (!stopwatch.running) stopwatch.toggle()
        page.index = page.first = 0
        enter(stopwatch.timer)
        refresh('forward')
        return
      }
      if (page.menu.editor) {
        const done = page.menu.editor.advance()
        if (done) history.pop()
        tick()
        refresh(done ? 'back' : undefined)
        return
      }
      if (classic && page.menu === about) {
        page.index = (page.index + 1) % 3
        tick()
        refresh()
        return
      }
      if (apple.signedIn && apple.play(child)) return
      if (child?.book && !child.children) return playBook(child)
      if (page.menu === calendar.month) {
        history.push({ menu: calendar.prepareAgenda(), index: 0, first: 0 })
        tick()
        refresh('forward')
        return
      }
      if (page.menu === photos.slideshow) {
        if (!classic) return photos.toggle()
        return photos.setBrightness(photos.adjustingBrightness ? undefined : settings.brightness)
      }
      const photo = photos.entries.indexOf(page.menu)
      if (photo >= 0) return startSlideshow(photo)
      if (page.menu.video) return videos.toggleScrubber(classic ? settings.brightness : undefined)
      if (child?.video) {
        tick()
        if (player.active && !player.paused) player.toggle()
        history.push({ menu: child, index: 0, first: 0 })
        display.emissiveMap = videos.texture
        videos.open(
          child.video,
          player.volume,
          classic ? !settings.fullscreen : settings.widescreen.value!() === 'On',
          child.name,
          classic && settings.captions,
        )
        refresh()
        return
      }
      const game = activeGame()
      if (game) {
        game.press()
        return
      }
      if (classic && child && child.launches !== undefined) {
        child.launches++
        savePreference('classic.plays.' + child.name, String(child.launches))
      }
      const createGame = child && gameFactories.get(child)
      const nextGame = child && (arcade.get(child) ?? createGame?.())
      if (child && nextGame) {
        arcade.set(child, nextGame)
        tick()
        history.push({ menu: child, index: 0, first: 0 })
        display.emissiveMap = nextGame.texture
        nextGame.open()
        refresh()
        return
      }
      if (page.menu === quizMenu) {
        quiz.select()
        return
      }
      if (child === quizMenu) {
        resumeMusic = isPlaying()
        if (resumeMusic) playback().toggle()
        history.push({ menu: quizMenu, index: 0, first: 0 })
        quiz.open(songMenu.songs ?? [], player.volume)
        tick()
        refresh('forward')
        return
      }
      if (classic && child === search.summary) {
        history[history.length - 1] = { menu: search.menu, index: 0, first: 0 }
        tick()
        refresh()
        return
      }
      if (page.menu === search.menu) {
        tick()
        const done = search.press()
        if (done) {
          if (classic) history.pop()
          history.push({ menu: search.results, index: classic ? 1 : 0, first: 0 })
        }
        refresh(done ? 'forward' : undefined)
        return
      }
      const match = search.song(child)
      if (match) {
        const songs = classic ? [match] : search.matchedSongs()
        tick()
        player.start(songs, songs.indexOf(match), false)
        history.push({ menu: nowPlaying, index: 0, first: 0 })
        refresh('forward')
        return
      }
      child?.prepare?.()
      if (child === settings.volume && settings.volumeCode) {
        lock.requestCode(settings.volumeCode, () => {
          history.push({ menu: settings.volume, index: 0, first: 0 })
        })
        refresh('forward')
        return
      }
      if (!classic && page.menu === settings.volume) {
        settings.volumeOptions.prepare?.()
        page.menu = settings.volumeOptions
        page.index = page.first = 0
        tick()
        refresh('forward')
        return
      }
      if (child === settings.setVolumeCode) {
        lock.requestCode('', (code) => {
          settings.saveVolumeCode(code)
          history.pop()
        })
        refresh('forward')
        return
      }
      if (page.menu.level || child?.action) {
        const leave = page.menu.level || child?.action?.() === 'back'
        if (leave) history.pop()
        player.applySettings()
        apple.setVolume()
        applyMenuSettings()
        wake()
        tick()
        refresh(leave ? 'back' : undefined)
        return
      }
      if (lock.open(child)) {
        tick()
        refresh('forward')
        return
      }
      if (child && stopwatch.remove(child)) {
        history.pop()
        current().index = current().first = 0
        tick()
        refresh('back')
        return
      }
      if (history.at(-2)?.menu === stopwatch.menu && page.menu !== stopwatch.timer) return
      const tracks =
        child === shuffleSongs
          ? songMenu.songs
          : page.menu.songs?.[page.index]
            ? page.menu.songs
            : undefined
      if (!tracks?.length && !child) return
      tick()
      if (child === calendar.month) calendar.open(settings.now(), settings.zone)
      if (child === calendar.month || child === calendar.todo) {
        void calendar.load(settings.zone, settings.hour24, refresh)
      }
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
      enter(tracks?.length ? nowPlaying : child!)
      refresh('forward')
    },
    back() {
      wake()
      if (lock.active) {
        lock.back()
        refresh(lock.active ? undefined : 'back')
        return
      }
      if (classic && current().menu === search.menu && search.hasResults) {
        tick()
        history[history.length - 1] = { menu: search.results, index: 1, first: 0 }
        refresh('forward')
        return
      }
      if (activeGame()?.back?.()) {
        tick()
        return
      }
      if (history.length > 1) {
        if (current().menu === photos.slideshow) photos.stop()
        if (current().menu === voiceMemos.menu) voiceMemos.close()
        if (current().menu.video) {
          videos.close()
          display.emissiveMap = lcd.texture
        }
        const game = activeGame()
        if (game) {
          game.close()
          display.emissiveMap = lcd.texture
        }
        if (current().menu === quizMenu) {
          quiz.close()
          if (resumeMusic) playback().toggle()
          resumeMusic = false
        }
        if (current().menu === nowPlaying) {
          if (apple.playingVideo) apple.pause()
          playback().resetBar()
        }
        tick()
        history.pop()
        refresh('back')
      }
    },
  }
}

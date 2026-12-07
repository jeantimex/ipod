import { makeLyrics } from './lyrics'
import { readPreference, savePreference } from '../preferences'
import type { Song } from './library'
import type { MusicSpectrum } from './music-spectrum'
import type { Settings } from './settings'

export function songRating(song: Song) {
  const value = Number(readPreference('rating.' + song.file))
  return Number.isInteger(value) && value >= 0 && value <= 5 ? value : 0
}

function shuffled<T>(items: T[]) {
  const result = items.slice()
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function makeMusicPlayer(
  onChange: () => void,
  spectrum: MusicSpectrum,
  settings: Settings,
  onRatingChange: () => void,
) {
  const audio = new Audio()
  const enableSpectrum = spectrum.connect(audio, true)
  audio.preload = 'none'
  audio.volume = settings.playbackVolume
  let queue: Song[] = []
  let original: Song[] = [],
    shuffleMode = settings.shuffle
  function order(mode: string) {
    if (mode === 'Songs') return shuffled(original)
    if (mode !== 'Albums') return original.slice()
    const groups = new Map<string, Song[]>()
    for (const song of original) {
      const key = JSON.stringify([song.artist, song.album])
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key)!.push(song)
    }
    return shuffled([...groups.values()]).flatMap((group) =>
      group.sort((a, b) => a.track - b.track),
    )
  }
  function applySettings() {
    const song = queue[position]
    if (song && settings.shuffle !== shuffleMode) {
      queue = order(settings.shuffle)
      position = queue.indexOf(song)
    }
    shuffleMode = settings.shuffle
    audio.volume = settings.playbackVolume
    audio.playbackRate = song?.kind === 'audiobook' ? settings.audiobookRate : 1
    const gain = song?.gainDb
    spectrum.configure(
      settings.eq,
      settings.soundCheck && typeof gain === 'number' && Number.isFinite(gain)
        ? Math.max(-24, Math.min(12, gain))
        : 0,
    )
  }
  let position = -1
  let error = ''
  let rating = 0
  let mode: 'progress' | 'volume' | 'seek' | 'artwork' | 'rating' | 'lyrics' = 'progress'
  let restoreTimer: number | undefined
  let paintedSecond = -1
  const panel = document.createElement('section')
  panel.className = 'lcd-playing'
  panel.innerHTML = `<div class="lcd-counter"></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`
  const stars = panel.querySelector<HTMLElement>('.lcd-rating')!
  for (let i = 0; i < 5; i++) stars.append(document.createElement('span'))
  const lyrics = makeLyrics(
    () => audio.currentTime,
    () => {
      if (mode === 'lyrics' && !panel.hidden) onChange()
    },
  )
  panel.append(lyrics.panel)
  const cover = panel.querySelector('img')!

  cover.onload = onChange
  cover.onerror = () => {
    if (mode === 'artwork') mode = 'rating'
    onChange()
  }
  const counter = panel.querySelector<HTMLElement>('.lcd-counter')!
  const [track, performer, record] = Array.from(
    panel.querySelectorAll<HTMLElement>('.lcd-credits > *'),
  )
  const level = panel.querySelector<HTMLElement>('.lcd-level > div')!
  const [elapsed, remaining] = Array.from(panel.querySelectorAll('.lcd-times span'))
  function clock(seconds: number) {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  }
  function resetBar() {
    clearTimeout(restoreTimer)
    lyrics.follow()
    mode = 'progress'
  }
  function adjustVolume(delta: number) {
    mode = 'volume'
    audio.volume = settings.adjustPlaybackVolume(delta)
    clearTimeout(restoreTimer)
    restoreTimer = window.setTimeout(() => {
      resetBar()
      if (!panel.hidden) onChange()
    }, 2000)
    onChange()
  }

  function play() {
    error = ''
    void enableSpectrum()
    void audio.play().catch((cause: Error) => {
      if (cause.name === 'AbortError') return
      error = 'Unable to play'
      onChange()
    })
  }
  let pendingSeek: number | undefined
  let lastSave = 0
  function savePlayback() {
    if (!queue[position]) return
    savePreference(
      'playback',
      JSON.stringify({
        file: queue[position].file,
        seconds: pendingSeek ?? audio.currentTime,
        queue: queue.map((song) => song.file),
        original: original.map((song) => song.file),
      }),
    )
    lastSave = performance.now()
  }
  audio.onloadedmetadata = () => {
    if (pendingSeek !== undefined && Number.isFinite(audio.duration)) {
      audio.currentTime = Math.min(pendingSeek, audio.duration)
      pendingSeek = undefined
    }
  }
  audio.addEventListener('seeked', savePlayback)
  window.addEventListener('pagehide', savePlayback)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) savePlayback()
  })
  function load(index: number, resumeAt?: number) {
    const keepLyrics = mode === 'lyrics'
    pendingSeek = resumeAt
    resetBar()
    position = index
    const song = queue[index]
    rating = songRating(song)
    const base = import.meta.env.BASE_URL
    audio.src = base + song.file
    if (keepLyrics && song.lyrics) {
      mode = 'lyrics'
      void lyrics.open(song.lyrics)
    }
    applySettings()
    if (cover.getAttribute('src') !== base + song.cover) cover.src = base + song.cover
    performer.textContent = song.artist
    record.textContent = song.album
    if (resumeAt === undefined) {
      play()
      savePlayback()
    } else {
      audio.preload = 'metadata'
      audio.load()
    }
    onChange()
  }
  audio.onplay = onChange
  audio.onpause = () => {
    savePlayback()
    onChange()
  }
  audio.ondurationchange = audio.ontimeupdate = () => {
    if (!audio.paused && performance.now() - lastSave >= 5000) savePlayback()
    if (mode === 'lyrics') {
      if (!panel.hidden && lyrics.sync()) onChange()
      return
    }
    // The LCD shows whole seconds. Skip redundant HTML snapshots during playback.
    if (
      !panel.hidden &&
      mode !== 'volume' &&
      (paintedSecond !== Math.floor(audio.currentTime) ||
        panel.dataset.duration !== String(audio.duration))
    )
      onChange()
  }
  audio.onerror = () => {
    error = 'Unable to play'
    onChange()
  }
  audio.onended = () => {
    if (settings.repeat === 'One') load(position)
    else if (position + 1 < queue.length) load(position + 1)
    else if (settings.repeat === 'All' && queue.length) load(0)
    else onChange()
  }
  return {
    applySettings,
    restore(songs: Song[]) {
      const saved = readPreference('playback')
      if (!saved || position >= 0) return
      try {
        const state = JSON.parse(saved)
        if (!state || !Number.isFinite(state.seconds) || state.seconds < 0) return
        const byFile = new Map(songs.map((song) => [song.file, song]))
        const current = byFile.get(state.file)
        if (!current) return
        const resolve = (files: unknown): Song[] =>
          Array.isArray(files) ? files.flatMap((file) => byFile.get(file) ?? []) : []
        queue = resolve(state.queue)
        if (!queue.includes(current)) queue = [current]
        original = resolve(state.original)
        if (!original.includes(current)) original = queue.slice()
        load(queue.indexOf(current), state.seconds)
      } catch {
        // Ignore a malformed bookmark and leave the library available.
      }
    },
    panel,
    get volume() {
      return Math.min(audio.volume, settings.volumeLimit)
    },
    get active() {
      return position >= 0
    },
    get paused() {
      return audio.paused
    },
    render() {
      track.textContent = queue[position].title
      counter.textContent = error || `${position + 1} of ${queue.length}`
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0
      paintedSecond = Math.floor(audio.currentTime)
      panel.dataset.duration = String(audio.duration)
      panel.dataset.mode = mode
      if (mode === 'lyrics') lyrics.render()
      if (mode === 'rating') {
        Array.from(stars.children).forEach((star, i) => {
          star.textContent = i < rating ? '★' : '·'
        })
        stars.setAttribute('aria-label', rating + ' of 5 stars')
      }
      elapsed.textContent = clock(paintedSecond)
      remaining.textContent = duration
        ? '−' + clock(Math.ceil(Math.max(0, duration - audio.currentTime)))
        : '−–:––'
      const fraction =
        mode === 'volume' ? audio.volume : duration ? audio.currentTime / duration : 0
      level.style.width = `${100 * Math.min(1, fraction)}%`
    },
    start(songs: Song[], index: number, shuffle: boolean) {
      original = songs.slice()
      shuffleMode = settings.shuffle
      queue = order(shuffle ? 'Songs' : shuffleMode)
      const first = shuffle ? 0 : queue.indexOf(songs[index])
      if (!shuffle && shuffleMode !== 'Off')
        queue = [...queue.slice(first), ...queue.slice(0, first)]
      const startedQueue = original
      load(shuffle || shuffleMode !== 'Off' ? 0 : first)
      // A slideshow may control its own playlist until another source (such as an alarm) takes over.
      return (paused: boolean) => {
        if (original !== startedQueue || audio.ended || audio.error) return
        if (paused) audio.pause()
        else if (audio.paused) play()
      }
    },
    toggle() {
      if (position < 0) return
      if (audio.paused) play()
      else audio.pause()
    },
    skip(delta: number) {
      if (delta < 0 && (audio.currentTime > 3 || position === 0)) audio.currentTime = 0
      else if (position + delta >= 0 && position + delta < queue.length) load(position + delta)
    },
    startScan(direction: number) {
      if (position < 0 || !Number.isFinite(audio.duration)) return
      const file = audio.src
      const resume = !audio.paused
      const started = performance.now()
      audio.pause()
      function advance() {
        if (audio.src !== file) return
        const jump = performance.now() - started > 1800 ? 3 : 1
        audio.currentTime = Math.max(
          0,
          Math.min(audio.duration - 0.05, audio.currentTime + jump * direction),
        )
      }
      advance()
      const interval = window.setInterval(advance, 150)
      return () => {
        clearInterval(interval)
        if (resume && audio.src === file) play()
      }
    },
    nextDisplayMode() {
      clearTimeout(restoreTimer)
      const path = queue[position].lyrics
      if (mode === 'rating' && path) {
        mode = 'lyrics'
        void lyrics.open(path)
      } else if (mode === 'lyrics' || mode === 'rating') resetBar()
      else if (mode === 'seek') mode = cover.naturalWidth ? 'artwork' : 'rating'
      else mode = mode === 'artwork' ? 'rating' : 'seek'
      onChange()
    },
    resetBar,
    turn(delta: number) {
      if (mode === 'lyrics') return lyrics.turn(delta)
      if (mode === 'rating') {
        const next = Math.max(0, Math.min(5, rating + delta))
        if (next !== rating) {
          rating = next
          savePreference('rating.' + queue[position].file, String(rating))
          onRatingChange()
          onChange()
        }
      } else if (mode === 'seek') {
        if (Number.isFinite(audio.duration))
          audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + delta * 5))
        onChange()
      } else adjustVolume(delta)
    },
  }
}

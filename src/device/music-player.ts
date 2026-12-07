import type { Song } from './library'
import { bindSpectrum } from './music-spectrum'
import type { Settings } from './settings'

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
  waveColor: (layer: number) => string,
  settings: Settings,
) {
  const audio = new Audio()
  const spectrum = bindSpectrum(
    audio,
    document.querySelector<HTMLCanvasElement>('#music-spectrum')!,
    waveColor,
  )
  audio.preload = 'none'
  audio.volume = 0.5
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
    audio.volume = Math.min(audio.volume, settings.volumeLimit)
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
  let mode: 'progress' | 'volume' | 'seek' = 'progress'
  let restoreTimer: number | undefined
  let paintedSecond = -1
  const panel = document.createElement('section')
  panel.className = 'lcd-playing'
  panel.innerHTML = `<div class="lcd-counter"></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-times"><span></span><span></span></div>`
  const cover = panel.querySelector('img')!

  cover.onload = onChange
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
    mode = 'progress'
  }
  function adjustVolume(delta: number) {
    mode = 'volume'
    audio.volume = Math.max(0, Math.min(settings.volumeLimit, audio.volume + delta / 20))
    clearTimeout(restoreTimer)
    restoreTimer = window.setTimeout(() => {
      resetBar()
      if (!panel.hidden) onChange()
    }, 2000)
    onChange()
  }

  function play() {
    error = ''
    void spectrum.enable()
    void audio.play().catch((cause: Error) => {
      if (cause.name === 'AbortError') return
      error = 'Unable to play'
      onChange()
    })
  }
  function load(index: number) {
    resetBar()
    position = index
    const song = queue[index]
    const base = import.meta.env.BASE_URL
    audio.src = base + song.file
    applySettings()
    if (cover.getAttribute('src') !== base + song.cover) cover.src = base + song.cover
    performer.textContent = song.artist
    record.textContent = song.album
    play()
    onChange()
  }
  audio.onplay = audio.onpause = onChange
  audio.ondurationchange = audio.ontimeupdate = () => {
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
      load(shuffle || shuffleMode !== 'Off' ? 0 : first)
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
    toggleSeek() {
      const enter = mode !== 'seek'
      resetBar()
      if (enter) mode = 'seek'
      onChange()
    },
    resetBar,
    turn(delta: number) {
      if (mode === 'seek') {
        if (Number.isFinite(audio.duration))
          audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + delta * 5))
        onChange()
      } else adjustVolume(delta)
    },
  }
}

import type { Song } from './library'
import { bindSpectrum } from './music-spectrum'

export function makeMusicPlayer(onChange: () => void, waveColor: (layer: number) => string) {
  const audio = new Audio()
  const enableSpectrum = bindSpectrum(
    audio,
    document.querySelector<HTMLCanvasElement>('#music-spectrum')!,
    waveColor,
  )
  audio.preload = 'none'
  audio.volume = 0.5
  let queue: Song[] = []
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
    audio.volume = Math.max(0, Math.min(1, audio.volume + delta / 20))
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
  function load(index: number) {
    resetBar()
    position = index
    const song = queue[index]
    const base = import.meta.env.BASE_URL
    audio.src = base + song.file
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
    if (position + 1 < queue.length) load(position + 1)
    else onChange()
  }
  return {
    panel,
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
      queue = songs.slice()
      if (shuffle) {
        for (let i = queue.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[queue[i], queue[j]] = [queue[j], queue[i]]
        }
      }
      load(index)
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

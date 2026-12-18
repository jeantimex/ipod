import type { Track } from './original-library'
import type { MusicSpectrum } from './music-spectrum'

export function originalPlayer(
  paint: () => void,
  finish: () => void,
  repeat: () => string,
  spectrum: Pick<MusicSpectrum, 'connect'>,
) {
  const audio = new Audio()
  audio.crossOrigin = 'anonymous'
  const enableSpectrum = spectrum.connect(audio)
  audio.volume = 0.5
  let queue: Track[] = [],
    index = 0,
    failed = false
  let seek: number | undefined,
    volume = false,
    timeout = 0
  function normal() {
    clearTimeout(timeout)
    volume = false
    seek = undefined
  }
  function commit() {
    if (seek !== undefined && duration()) audio.currentTime = seek
    normal()
    paint()
  }
  function duration() {
    return Number.isFinite(audio.duration) ? audio.duration : 0
  }
  function play() {
    void enableSpectrum()
    failed = false
    const source = audio.src
    void audio.play().catch((error) => {
      if (audio.src === source && error.name !== 'AbortError') {
        failed = true
        paint()
      }
    })
  }
  function load() {
    normal()
    audio.src = queue[index].previewUrl
    play()
  }
  function skip(delta: number, ended = false) {
    if (!queue.length) return
    if (ended && repeat() === 'One') delta = 0
    if (delta < 0 && audio.currentTime > 3) delta = 0
    index += delta
    if (repeat() === 'All') index = (index + queue.length) % queue.length
    if (index < 0 || index >= queue.length) {
      queue = []
      audio.pause()
      normal()
      finish()
      return
    }
    load()
    paint()
  }
  audio.onended = () => skip(1, true)
  audio.ontimeupdate = audio.onpause = audio.onplay = audio.ondurationchange = paint
  return {
    audio,
    skip,
    normal,
    get track() {
      return queue[index]
    },
    get position() {
      return index + 1 + ' of ' + queue.length.toLocaleString('en-GB')
    },
    get elapsed() {
      return seek ?? audio.currentTime
    },
    get duration() {
      return duration()
    },
    get scrubbing() {
      return seek !== undefined
    },
    get volume() {
      return volume
    },
    get failed() {
      return failed
    },
    start(tracks: Track[], at: number, shuffle: boolean) {
      queue = tracks.slice()
      index = at
      if (shuffle) {
        const [chosen] = queue.splice(at, 1)
        for (let i = queue.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[queue[i], queue[j]] = [queue[j], queue[i]]
        }
        queue.unshift(chosen)
        index = 0
      }
      load()
    },
    toggle() {
      if (audio.paused) play()
      else audio.pause()
    },
    select() {
      if (seek !== undefined) return commit()
      normal()
      seek = audio.currentTime
      timeout = window.setTimeout(commit, 4000)
    },
    adjust(direction: number) {
      if (seek !== undefined) seek = Math.max(0, Math.min(duration(), seek + direction))
      else {
        volume = true
        audio.volume = Math.max(0, Math.min(1, audio.volume + direction * 0.05))
      }
      clearTimeout(timeout)
      timeout = window.setTimeout(commit, volume ? 2000 : 4000)
    },
    scan(direction: number) {
      normal()
      const interval = window.setInterval(() => {
        audio.currentTime = Math.max(0, Math.min(duration(), audio.currentTime + direction * 2))
      }, 200)
      return () => clearInterval(interval)
    },
  }
}

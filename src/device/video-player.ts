import { classic } from '../model'
import { paintBrightness, paintVideoTimeline } from './video-timeline'
import { makeArcadeScreen } from './arcade-screen'
import type { Menu } from './display'

export function makeVideos(
  onPaint: () => void,
  translate: (text: string) => string = (text) => text,
) {
  const categories: Menu[] = ['Movies', 'Music Videos', 'TV Shows', 'Video Podcasts'].map(
    (name) => ({
      name,
      children: [],
    }),
  )
  const menu: Menu = { name: 'Videos', children: [...categories] }
  async function loadLibrary() {
    const response = await fetch(import.meta.env.BASE_URL + 'videos/library.json')
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) return
    const entries: unknown = await response.json()
    if (!Array.isArray(entries)) return
    for (const category of categories) {
      category.children = entries
        .filter(
          (row) =>
            row &&
            typeof row.title === 'string' &&
            typeof row.file === 'string' &&
            Array.isArray(row.categories) &&
            row.categories.includes(category.name),
        )
        .map((row) => ({ name: row.title, video: row.file }))
      if (classic && !category.children.length) category.notice = 'No ' + category.name
    }
  }
  const { ctx, texture } = makeArcadeScreen()
  const video = document.createElement('video')
  video.playsInline = true
  video.preload = 'none'
  let active = false
  let widescreen = true
  let scrubbing = false
  let brightness: number | undefined
  let callback: number | undefined
  let message = ''
  function paint() {
    if (!active) return
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, 320, 240)
    if (video.readyState >= 2 && video.videoWidth) {
      const heightScale = 240 / video.videoHeight
      // Widescreen Off crops the sides of wide movies. Narrow clips still fit at full height.
      const scale = widescreen ? Math.min(320 / video.videoWidth, heightScale) : heightScale
      const w = video.videoWidth * scale,
        h = video.videoHeight * scale
      ctx.drawImage(video, (320 - w) / 2, (240 - h) / 2, w, h)
    }
    const label = message
      ? translate(message)
      : video.ended
        ? translate('Replay')
        : video.paused && video.readyState >= 2
          ? translate('Paused')
          : ''
    if (brightness !== undefined && !message) paintBrightness(ctx, brightness)
    else if (scrubbing && !message && Number.isFinite(video.duration) && video.duration > 0) {
      paintVideoTimeline(ctx, video.currentTime, video.duration)
    } else if (label) {
      ctx.fillStyle = 'rgba(0,0,0,.72)'
      ctx.fillRect(0, 212, 320, 28)
      ctx.fillStyle = '#fff'
      ctx.textAlign = 'center'
      ctx.font = '600 13px sans-serif'
      ctx.fillText(label, 160, 231)
    }
    texture.needsUpdate = true
    onPaint()
  }
  // Publish decoded frames at the movie's cadence. Older browsers use timeupdate.
  function frame() {
    callback = undefined
    paint()
    if (active && !video.paused && !video.ended && video.requestVideoFrameCallback)
      callback = video.requestVideoFrameCallback(frame)
  }
  function play() {
    message = ''
    void video.play().catch((error) => {
      if (!active || error.name === 'AbortError') return
      message = 'Unable to play video'
      paint()
    })
  }
  video.onplaying = () => {
    message = ''
    if (callback === undefined) frame()
  }
  video.ontimeupdate = () => {
    if (!('requestVideoFrameCallback' in video)) paint()
  }
  video.onloadeddata = video.onseeked = video.onpause = video.onended = paint
  video.onerror = () => {
    message = 'Unable to load video'
    paint()
  }
  return {
    menu,
    texture,
    loadLibrary,
    open(file: string, volume: number, showWidescreen: boolean) {
      active = true
      widescreen = showWidescreen
      scrubbing = false
      brightness = undefined
      video.src = import.meta.env.BASE_URL + file
      video.volume = volume
      play()
      paint()
    },
    toggle() {
      if (video.paused) play()
      else video.pause()
    },
    get scrubbing() {
      return scrubbing
    },
    get adjustingBrightness() {
      return brightness !== undefined
    },
    setBrightness(level: number) {
      brightness = level
      paint()
    },
    toggleScrubber(level?: number) {
      if (brightness !== undefined) brightness = undefined
      else if (scrubbing) {
        scrubbing = false
        brightness = level
      } else scrubbing = true
      paint()
    },
    seek(seconds: number) {
      if (Number.isFinite(video.duration))
        video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds))
    },
    setVolume(volume: number) {
      video.volume = volume
    },
    close() {
      active = false
      if (callback !== undefined) video.cancelVideoFrameCallback(callback)
      callback = undefined
      video.pause()
      video.removeAttribute('src')
      video.load()
    },
  }
}

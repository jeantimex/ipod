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
    }
  }
  const { ctx, texture } = makeArcadeScreen()
  const video = document.createElement('video')
  video.playsInline = true
  video.preload = 'none'
  let active = false
  let widescreen = true
  let scrubbing = false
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
    if (scrubbing && !message && Number.isFinite(video.duration) && video.duration > 0) {
      const seconds = Math.floor(video.currentTime)
      const remaining = Math.ceil(Math.max(0, video.duration - video.currentTime))
      const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
      // The 2005 video overlay places both times beneath a single inset track.
      const left = 22,
        top = 194,
        width = 276,
        height = 9
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(left, top, width, height, 3)
      ctx.strokeStyle = 'rgba(255,255,255,.8)'
      ctx.lineWidth = 1
      ctx.fillStyle = 'rgba(0,0,0,.55)'
      ctx.fill()
      ctx.stroke()
      ctx.clip()
      ctx.fillStyle = '#f6f6f6'
      ctx.fillRect(left, top, width * Math.min(1, video.currentTime / video.duration), height)
      ctx.restore()
      ctx.font = 'bold 13px sans-serif'
      ctx.fillStyle = '#fff'
      ctx.save()
      ctx.shadowColor = '#222'
      ctx.shadowBlur = 2
      ctx.textAlign = 'left'
      ctx.fillText(time(seconds), left, 222)
      ctx.textAlign = 'right'
      ctx.fillText('−' + time(remaining), left + width, 222)
      ctx.restore()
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
    toggleScrubber() {
      scrubbing = !scrubbing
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

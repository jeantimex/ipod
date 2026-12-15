import { classic } from '../model'
import { paintBrightness, paintVideoTimeline } from './video-timeline'
import { makeArcadeScreen } from './arcade-screen'
import type { Menu } from './display'

export function makeVideos(
  onPaint: () => void,
  translate: (text: string) => string = (text) => text,
) {
  const categories: Menu[] = (
    classic
      ? ['Movies', 'TV Shows', 'Music Videos', 'Video Podcasts', 'Video Playlists']
      : ['Movies', 'Music Videos', 'TV Shows', 'Video Podcasts']
  ).map((name) => ({
    name,
    children: [],
  }))
  const menu: Menu = { name: 'Videos', children: [...categories] }
  async function loadLibrary() {
    const response = await fetch(import.meta.env.BASE_URL + 'videos/library.json')
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) return
    const entries: unknown = await response.json()
    if (!Array.isArray(entries)) return
    const clips = entries.filter(
      (row) => row && typeof row.title === 'string' && typeof row.file === 'string',
    )
    const makeRow = (row: { title: string; file: string }): Menu => ({
      name: row.title,
      video: row.file,
    })
    for (const category of categories) {
      if (category.name === 'Video Playlists') {
        const groups = new Map<string, Menu[]>()
        for (const row of clips) {
          if (!Array.isArray(row.playlists)) continue
          for (const name of new Set(row.playlists)) {
            if (typeof name !== 'string' || !name.trim()) continue
            if (!groups.has(name)) groups.set(name, [])
            groups.get(name)!.push(makeRow(row))
          }
        }
        category.children = Array.from(groups, ([name, children]) => ({ name, children }))
      } else {
        category.children = clips
          .filter((row) => Array.isArray(row.categories) && row.categories.includes(category.name))
          .map(makeRow)
      }
      if (classic) category.notice = category.children.length ? undefined : 'No ' + category.name
    }
    if (classic)
      menu.children = menu.children!.filter(
        (row) => row.name !== 'Video Podcasts' || row.children?.length,
      )
  }
  const { ctx, texture } = makeArcadeScreen()
  const video = document.createElement('video')
  video.playsInline = true
  video.preload = 'none'
  let active = false
  let widescreen = true
  let title = ''
  let captions = false
  let scrubbing = false
  let brightness: number | undefined
  let controlTimer: number | undefined
  function extendControls() {
    clearTimeout(controlTimer)
    if (classic && (scrubbing || brightness !== undefined)) {
      controlTimer = window.setTimeout(() => {
        brightness = undefined
        scrubbing = false
        paint()
      }, 3500)
    }
  }
  let callback: number | undefined
  let message = ''
  function paint() {
    if (!active) return
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, 320, 240)
    if (video.readyState >= 2 && video.videoWidth) {
      const heightScale = 240 / video.videoHeight
      // Classic Fullscreen fills both axes. The fifth generation crops only wide movies.
      const scale = widescreen
        ? Math.min(320 / video.videoWidth, heightScale)
        : classic
          ? Math.max(320 / video.videoWidth, heightScale)
          : heightScale
      const w = video.videoWidth * scale,
        h = video.videoHeight * scale
      ctx.drawImage(video, (320 - w) / 2, (240 - h) / 2, w, h)
    }
    if (captions) {
      const lines = Array.from(video.textTracks).flatMap((track) =>
        Array.from(track.activeCues ?? []).flatMap((cue) =>
          'text' in cue ? String(cue.text).split('\n') : [],
        ),
      )
      ctx.font = 'bold 14px Arial'
      ctx.textAlign = 'center'
      lines
        .slice(-2)
        .reverse()
        .forEach((line, i) => {
          const y = 198 - i * 18
          const width = Math.min(310, ctx.measureText(line).width + 10)
          ctx.fillStyle = '#000b'
          ctx.fillRect(160 - width / 2, y - 14, width, 18)
          ctx.fillStyle = 'white'
          ctx.fillText(line, 160, y, 300)
        })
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
      paintVideoTimeline(
        ctx,
        video.currentTime,
        video.duration,
        classic ? { title, paused: video.paused } : undefined,
      )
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
  video.onloadedmetadata = () => {
    if (classic)
      for (const track of Array.from(video.textTracks))
        if (['captions', 'subtitles'].includes(track.kind))
          track.mode = captions ? 'hidden' : 'disabled'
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
    open(
      file: string,
      volume: number,
      showWidescreen: boolean,
      name: string,
      showCaptions: boolean,
    ) {
      title = name
      captions = showCaptions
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
      extendControls()
      paint()
    },
    toggleScrubber(level?: number) {
      if (brightness !== undefined) brightness = undefined
      else if (scrubbing) {
        scrubbing = false
        brightness = level
      } else scrubbing = true
      extendControls()
      paint()
    },
    seek(seconds: number) {
      extendControls()
      if (Number.isFinite(video.duration))
        video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds))
    },
    setVolume(volume: number) {
      video.volume = volume
    },
    close() {
      clearTimeout(controlTimer)
      active = false
      if (callback !== undefined) video.cancelVideoFrameCallback(callback)
      callback = undefined
      video.pause()
      video.removeAttribute('src')
      video.load()
    },
  }
}

import { makeLyrics } from './lyrics'
import { classic } from '../model'
import { classicRecord } from './classic-screen'
import { readPreference, savePreference } from '../preferences'
import { mediaUrl, type Song } from './library'
import type { MusicSpectrum } from './music-spectrum'
import type { Settings } from './settings'
import type { makeAppleMusic } from './apple-music'
import shuffleIconUrl from '../assets/icons/shuffle-1766485.png'
import repeatIconUrl from '../assets/icons/repeat-8462984.png'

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
  onSongFinished: (song: Song) => void,
) {
  const audio = new Audio()
  audio.crossOrigin = 'anonymous'
  const enableSpectrum = spectrum.connect(audio, true)
  audio.preload = 'none'
  audio.volume = settings.playbackVolume
  let queue: Song[] = []
  let original: Song[] = [],
    shuffleMode = settings.shuffle
  function order(mode: string) {
    if (original[0]?.kind === 'podcast') return original.slice()
    if (mode === 'Songs') return shuffled(original)
    if (mode !== 'Albums') return original.slice()
    const groups = new Map<string, Song[]>()
    for (const song of original) {
      const key = song.albumId ?? JSON.stringify([song.artist, song.album])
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
  let mode: 'progress' | 'volume' | 'seek' | 'artwork' | 'rating' | 'lyrics' | 'shuffle' =
    'progress'
  const shuffleOptions = ['Off', 'Songs', 'Albums'] as const
  let restoreTimer: number | undefined
  let paintedSecond = -1
  const panel = document.createElement('section')
  panel.className = 'lcd-playing'
  panel.innerHTML = `<div class="lcd-counter"><span class="lcd-track-count"></span><span class="lcd-play-modes"><i class="lcd-repeat-mode" aria-label="Repeat"></i><i class="lcd-shuffle-mode" aria-label="Shuffle"></i></span></div>
    <div class="lcd-record"><img alt=""><div class="lcd-credits"><strong></strong><span></span><span></span></div></div>
    <div class="lcd-level"><div></div></div>
    <div class="lcd-rating" role="img"></div>
    <div class="lcd-times"><span></span><span></span></div>`
  const stars = panel.querySelector<HTMLElement>('.lcd-rating')!
  const shufflePicker = document.createElement('div')
  shufflePicker.className = 'lcd-shuffle-picker'
  const shuffleGlyph = new Image()
  shuffleGlyph.src = shuffleIconUrl
  shuffleGlyph.alt = ''
  const score = document.createElement('span')
  score.className = 'lcd-score'
  if (classic) {
    panel.querySelector('.lcd-credits')!.append(score)
    panel.append(shufflePicker)
  }
  for (let i = 0; i < 5; i++) stars.append(document.createElement('span'))
  const lyrics = makeLyrics(
    () => audio.currentTime,
    () => {
      if (mode === 'lyrics' && !panel.hidden) onChange()
    },
  )
  panel.append(lyrics.panel)
  const cover = panel.querySelector('img')!
  const updateRecord = classic ? classicRecord(cover, onChange) : undefined

  function showArtwork(path: string) {
    const src = mediaUrl(path)
    if (cover.getAttribute('src') === src) return
    cover.crossOrigin = 'anonymous'
    cover.src = src
  }
  cover.onload = onChange
  cover.onerror = () => {
    if (mode === 'artwork') mode = 'rating'
    onChange()
  }
  const counter = panel.querySelector<HTMLElement>('.lcd-track-count')!
  const repeatIcon = panel.querySelector<HTMLElement>('.lcd-repeat-mode')!
  const shuffleIcon = panel.querySelector<HTMLElement>('.lcd-shuffle-mode')!
  repeatIcon.style.setProperty('--play-mode-icon', `url("${repeatIconUrl}")`)
  shuffleIcon.style.setProperty('--play-mode-icon', `url("${shuffleIconUrl}")`)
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
  function returnToProgress(delay: number) {
    clearTimeout(restoreTimer)
    restoreTimer = window.setTimeout(() => {
      resetBar()
      if (!panel.hidden) onChange()
    }, delay)
  }
  function adjustVolume(delta: number) {
    mode = 'volume'
    audio.volume = settings.adjustPlaybackVolume(delta)
    returnToProgress(2000)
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
  // The queue can change before load() runs. Keep the bookmark tied to the
  // audio source currently on the element, even when switching playlists.
  let loadedSong: Song | undefined
  function bookmarkKey(song?: Song) {
    if (song?.kind === 'audiobook') return 'book.' + song.file
    if (song?.kind === 'podcast') return 'podcast.' + song.file
  }
  function saveBookmark() {
    const key = bookmarkKey(loadedSong)
    if (key) {
      const seconds = audio.ended ? 0 : (pendingSeek ?? audio.currentTime)
      savePreference(key, String(seconds))
    }
  }
  function chapterIndex(song: Song) {
    const chapters = song.chapters
    if (!chapters?.length) return -1
    const next = chapters.findIndex((chapter) => chapter.start > (pendingSeek ?? audio.currentTime))
    return next < 0 ? chapters.length - 1 : next - 1
  }
  let lastSave = 0
  function savePlayback() {
    if (!queue[position]) return
    saveBookmark()
    savePreference(
      'playback',
      JSON.stringify({
        file: queue[position].file,
        seconds: audio.ended && bookmarkKey(loadedSong) ? 0 : (pendingSeek ?? audio.currentTime),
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
  function load(index: number, resumeAt?: number, chapterStart?: number) {
    const keepLyrics = mode === 'lyrics'
    saveBookmark()
    resetBar()
    position = index
    const song = queue[index]
    loadedSong = song
    const key = bookmarkKey(song)
    const bookmark = key ? Number(readPreference(key)) : 0
    pendingSeek =
      chapterStart ?? resumeAt ?? (Number.isFinite(bookmark) && bookmark > 0 ? bookmark : undefined)
    rating = songRating(song)
    audio.src = song.previewUrl ?? mediaUrl(song.file)
    if (keepLyrics && song.lyrics) {
      mode = 'lyrics'
      void lyrics.open(song.lyrics)
    }
    applySettings()
    showArtwork(song.cover)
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
    if (!audio.ended || !queue[position]) return
    if (bookmarkKey(loadedSong)) savePlayback()
    else onSongFinished(queue[position])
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
    get currentSong() {
      return queue[position]
    },
    get active() {
      return position >= 0
    },
    get paused() {
      return audio.paused
    },
    clearRemote() {
      cover.removeAttribute('src')
      cover.removeAttribute('crossorigin')
      track.textContent = performer.textContent = record.textContent = counter.textContent = ''
    },
    render(remote?: ReturnType<typeof makeAppleMusic>['display']) {
      if (remote) {
        score.textContent = ''
        shufflePicker.replaceChildren()
        track.textContent = remote.title
        performer.textContent = remote.artist ?? ''
        record.textContent = remote.album ?? ''
        counter.textContent = remote.counter
        repeatIcon.hidden = shuffleIcon.hidden = true
        if (remote.cover && cover.getAttribute('src') !== remote.cover) {
          cover.crossOrigin = 'anonymous'
          cover.src = remote.cover
        }
        if (!remote.cover) cover.removeAttribute('src')
        updateRecord?.()
        panel.dataset.mode = remote.seeking
          ? 'seek'
          : remote.volume !== undefined
            ? 'volume'
            : 'progress'
        elapsed.textContent = clock(Math.floor(remote.time))
        remaining.textContent = '−' + clock(Math.max(0, Math.ceil(remote.duration - remote.time)))
        level.style.width =
          100 *
            (remote.volume ?? (remote.duration ? Math.min(1, remote.time / remote.duration) : 0)) +
          '%'
        return
      }
      const song = queue[position]
      showArtwork(song.cover)
      updateRecord?.()
      record.textContent = song.album
      const chapter = chapterIndex(song)
      track.textContent = song.chapters?.[chapter]?.title ?? song.title
      performer.textContent = chapter >= 0 ? song.title : song.artist
      counter.textContent =
        error ||
        (chapter >= 0
          ? `Chapter ${chapter + 1} of ${song.chapters!.length}`
          : `${position + 1} of ${queue.length}`)
      repeatIcon.hidden = settings.repeat === 'Off'
      repeatIcon.dataset.mode = settings.repeat === 'One' ? 'one' : 'all'
      repeatIcon.setAttribute('aria-label', settings.repeat === 'One' ? 'Repeat one' : 'Repeat all')
      shuffleIcon.hidden = settings.shuffle === 'Off' || queue[position]?.kind === 'podcast'
      shuffleIcon.dataset.mode = settings.shuffle === 'Albums' ? 'albums' : 'songs'
      shuffleIcon.setAttribute(
        'aria-label',
        settings.shuffle === 'Albums' ? 'Shuffle albums' : 'Shuffle songs',
      )
      const duration = Number.isFinite(audio.duration) ? audio.duration : 0
      paintedSecond = Math.floor(audio.currentTime)
      panel.dataset.duration = String(audio.duration)
      panel.dataset.mode = mode
      if (classic) {
        score.textContent = '★'.repeat(rating)
        shufflePicker.replaceChildren()
        if (mode === 'shuffle') {
          shufflePicker.append(shuffleGlyph)
          for (const option of shuffleOptions) {
            const item = document.createElement('span')
            item.textContent = settings.label(option)
            item.classList.toggle('selected', settings.shuffle === option)
            shufflePicker.append(item)
          }
        }
      }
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
    start(songs: Song[], index: number, shuffle: boolean, chapterStart?: number) {
      original = songs.slice()
      shuffleMode = settings.shuffle
      queue = order(shuffle ? 'Songs' : shuffleMode)
      const first = shuffle ? 0 : queue.indexOf(songs[index])
      const rotate = !shuffle && shuffleMode !== 'Off' && songs[index].kind !== 'podcast'
      if (rotate) queue = [...queue.slice(first), ...queue.slice(0, first)]
      const startedQueue = original
      load(shuffle || rotate ? 0 : first, undefined, chapterStart)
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
      const chapters = loadedSong?.chapters
      if (loadedSong && chapters?.length) {
        const index = chapterIndex(loadedSong)
        const target =
          delta < 0 && (pendingSeek ?? audio.currentTime) - chapters[index].start > 3
            ? index
            : Math.max(0, index + delta)
        if (target < chapters.length) {
          if (audio.readyState === 0) pendingSeek = chapters[target].start
          else {
            pendingSeek = undefined
            audio.currentTime = chapters[target].start
          }
          savePlayback()
          onChange()
          return
        }
      }
      if (delta < 0 && (audio.currentTime > 3 || position === 0)) {
        pendingSeek = undefined
        audio.currentTime = 0
      } else {
        let next = position + delta
        if (settings.repeat === 'All') next = (next + queue.length) % queue.length
        if (next < 0 || next >= queue.length) return
        const paused = audio.paused
        load(next, paused ? 0 : undefined)
        if (paused) savePlayback()
      }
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
      if (classic && mode === 'rating') mode = 'shuffle'
      else if ((mode === 'rating' || mode === 'shuffle') && path) {
        mode = 'lyrics'
        void lyrics.open(path)
      } else if (mode === 'lyrics' || mode === 'rating' || mode === 'shuffle') resetBar()
      else if (mode === 'seek') mode = cover.naturalWidth ? 'artwork' : 'rating'
      else mode = mode === 'artwork' ? 'rating' : 'seek'
      if (classic && ['rating', 'shuffle', 'seek'].includes(mode)) returnToProgress(3500)
      onChange()
    },
    resetBar,
    turn(delta: number) {
      if (mode === 'lyrics') return lyrics.turn(delta)
      if (classic && ['rating', 'shuffle', 'seek'].includes(mode)) returnToProgress(3500)
      if (mode === 'shuffle') {
        const index = shuffleOptions.findIndex((option) => option === settings.shuffle)
        settings.setShuffle(shuffleOptions[Math.max(0, Math.min(2, index + delta))])
        applySettings()
        onChange()
        return
      }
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

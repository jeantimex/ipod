import { coverFlowMenu } from './classic-screen'
import { classic, original } from '../model'
import type { Menu } from './display'
import type { Settings } from './settings'
import './apple-music.css'
import { libraryItems, playbackIndex, type PlayingItem, type Resource } from './apple-library'
import { paintBrightness, paintVideoTimeline } from './video-timeline'

interface MusicKitInstance {
  isAuthorized: boolean
  isPlaying: boolean
  currentPlaybackTime: number
  currentPlaybackDuration: number
  nowPlayingItemIndex: number
  nowPlayingItem?: PlayingItem | null
  volume: number
  videoContainerElement: HTMLElement
  api: { music(path: string): Promise<{ data: { data: Resource[]; next?: string } }> }
  authorize(): Promise<string>
  unauthorize(): Promise<void>
  setQueue(options: { items: Resource[]; startWith: number }): Promise<unknown>
  play(): Promise<void>
  pause(): Promise<void>
  stop(): Promise<void>
  skipToNextItem(): Promise<unknown>
  skipToPreviousItem(): Promise<unknown>
  changeToMediaAtIndex(index: number): Promise<void>
  seekToTime(seconds: number): Promise<unknown>
  addEventListener(event: string, listener: () => void): void
}
interface MusicKitSDK {
  getHlsJsCdnConfig?(): { hls: string }
  configure(config: {
    developerToken: string
    app: { name: string; build: string }
  }): Promise<MusicKitInstance>
}

const deployed =
  location.origin === 'https://jeantimex.github.io' && location.pathname.startsWith('/ipod/')
const developerToken = import.meta.env.DEV
  ? location.origin === 'http://localhost:5258' && import.meta.env.VITE_APPLE_MUSIC_LOCAL_TOKEN
  : deployed && import.meta.env.VITE_APPLE_MUSIC_TOKEN
function loadSDK() {
  const sdk = () => (window as Window & { MusicKit?: MusicKitSDK }).MusicKit
  return new Promise<MusicKitSDK>((resolve, reject) => {
    if (sdk()) return resolve(sdk()!)
    const script = document.createElement('script')
    script.src = 'https://js-cdn.music.apple.com/musickit/v3/musickit.js'
    script.onload = () => (sdk() ? resolve(sdk()!) : reject())
    script.onerror = reject
    document.head.append(script)
  })
}

// MusicKit's video player uses Apple's own HLS build. Wait for the constructor
// before queuing video, including when an earlier audio request started the load.
async function prepareVideo() {
  const sdk = window as Window & { MusicKit?: MusicKitSDK; Hls?: unknown }
  const src = sdk.MusicKit?.getHlsJsCdnConfig?.().hls
  if (!src || typeof sdk.Hls === 'function' || !window.MediaSource) return
  if (new URL(src).origin !== 'https://js-cdn.music.apple.com')
    throw new Error('Unexpected HLS origin')
  const existing = Array.from(document.scripts).find((script) => script.src === src)
  const script = existing ?? document.createElement('script')
  await new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(finish, 15000)
    function finish() {
      clearTimeout(timer)
      script.removeEventListener('load', finish)
      script.removeEventListener('error', finish)
      if (typeof sdk.Hls === 'function') resolve()
      else {
        if (!existing) script.remove()
        reject(new Error('Apple video player unavailable'))
      }
    }

    script.addEventListener('load', finish)
    script.addEventListener('error', finish)
    if (!existing) {
      script.src = src
      document.head.append(script)
    }
  })
}

export function makeAppleMusic(
  settings: Pick<Settings, 'locale' | 'playbackVolume' | 'adjustPlaybackVolume'> &
    Partial<Pick<Settings, 'videoSettings' | 'brightness' | 'fullscreen' | 'captions'>>,
  refresh: () => void,
  switchSource: () => void,
  showPlayer: () => void,
  currentMenu: () => Menu,
) {
  const cn = (en: string, zh: string) => (settings.locale.startsWith('zh') ? zh : en)
  const account: Menu = { name: 'Apple Music', children: [] }
  const video = document.createElement('div')
  video.className = 'apple-video'
  video.setAttribute('aria-hidden', 'true')
  // MusicKit owns the native video. Keep the controls on a separate transparent
  // layer so scrubbing never replaces the movie or reads protected frames.
  const container = document.createElement('div')
  container.id = 'apple-music-video-container'
  const overlay = document.createElement('canvas')
  overlay.width = 640
  overlay.height = 480
  const controls = overlay.getContext('2d')!
  controls.scale(2, 2)
  video.append(container, overlay)
  let waitingForFrame = false
  video.addEventListener('seeked', refreshVideo, true)
  video.addEventListener('loadedmetadata', refreshVideo, true)
  video.addEventListener('loadeddata', refreshVideo, true)
  video.addEventListener('playing', refreshVideo, true)
  video.addEventListener('pause', refreshVideo, true)
  video.addEventListener('emptied', refreshVideo, true)
  function refreshVideo(event: Event) {
    if (!(event.target instanceof HTMLVideoElement)) return
    event.target.playsInline = true
    if (event.type === 'loadeddata' || event.type === 'playing') waitingForFrame = false
    refresh()
  }
  let kit: MusicKitInstance | undefined
  let signedIn = false
  let busy = ''
  let message = ''
  let session = 0
  let request = 0
  let pendingPause: Promise<void> | undefined
  let installed: Resource[] | undefined
  let queue: Resource[] = []
  let position = 0
  let selecting: number | undefined
  let playbackError = ''
  let seeking = false
  let adjustingBrightness = false
  let controlTimer: number | undefined
  function extendVideoControls() {
    clearTimeout(controlTimer)
    if (classic && isVideo() && (seeking || adjustingBrightness)) {
      controlTimer = window.setTimeout(() => {
        seeking = adjustingBrightness = false
        refresh()
      }, 3500)
    }
  }
  let volumeTimer: number | undefined
  let lastSecond = -1
  const playRows = new WeakMap<Menu, () => void>()
  const library = '/v1/me/library/'
  const music: Menu = { name: 'Music', children: [] }
  const videos: Menu = { name: 'Videos', children: [] }
  let shuffle: Menu = { name: 'Shuffle Songs' }
  function updateAccount() {
    account.children = [
      {
        name: busy || (signedIn ? cn('Sign Out', '退出登录') : cn('Sign In', '登录')),
        action() {
          if (!busy) void authenticate()
          return 'stay'
        },
      },
    ]
    if (message) account.children.push({ name: message, notice: message })
    if (signedIn && !busy)
      account.children.push({
        name: cn('Refresh Library', '刷新资料库'),
        action() {
          session++
          buildLibrary()
          switchSource()
          return 'stay'
        },
      })
  }
  account.prepare = updateAccount
  function sync() {
    const authorized = !!kit?.isAuthorized
    if (authorized === signedIn) return
    signedIn = authorized
    session++
    request++
    message = ''
    queue = []
    installed = undefined
    pendingPause = undefined
    seeking = false
    adjustingBrightness = false
    clearTimeout(controlTimer)
    clearTimeout(volumeTimer)
    volumeTimer = undefined
    if (signedIn) buildLibrary()
    else {
      music.children = videos.children = []
      shuffle = { name: 'Shuffle Songs' }
      void kit?.stop().catch(() => {})
    }
    updateAccount()
    switchSource()
  }
  async function initialize() {
    busy = cn('Connecting…', '正在连接…')
    updateAccount()
    try {
      const sdk = await loadSDK()
      kit = await sdk.configure({
        developerToken,
        app: { name: 'iPod Studio', build: '1.0' },
      })
      kit.videoContainerElement = container
      kit.addEventListener('authorizationStatusDidChange', sync)
      kit.addEventListener('playbackStateDidChange', changed)
      kit.addEventListener('nowPlayingItemDidChange', () => {
        syncPosition()
        changed()
      })
      kit.addEventListener('mediaPlaybackError', failed)
      kit.addEventListener('playbackTimeDidChange', () => {
        const second = Math.floor(kit!.currentPlaybackTime)
        if (second !== lastSecond && queue.length) {
          lastSecond = second
          const moved = kit!.nowPlayingItem && syncPosition()
          if (moved || currentMenu().name === 'Now Playing') refresh()
        }
      })
      sync()
    } catch {
      message = cn('Connection failed. Retry.', '连接失败，请重试。')
    } finally {
      busy = ''
      updateAccount()
      refresh()
    }
  }
  async function authenticate() {
    if (!kit) return initialize()
    busy = cn('Please wait…', '请稍候…')
    message = ''
    updateAccount()
    try {
      // Call authorize synchronously inside the wheel/keyboard gesture for popup permission.
      if (signedIn) await kit.unauthorize()
      else await kit.authorize()
      sync()
    } catch {
      sync()
      message = cn('Authorization failed. Retry.', '授权未完成，请重试。')
    } finally {
      busy = ''
      updateAccount()
      refresh()
    }
  }
  function isVideo() {
    return queue[position]?.type.includes('video')
  }
  function isPlaying() {
    const media = isVideo() && video.querySelector('video')
    return media && media.readyState >= 2 ? !media.paused : !!kit?.isPlaying
  }
  function syncPosition() {
    if (!kit || installed !== queue || selecting === request) return false
    const index = playbackIndex(queue, position, kit.nowPlayingItemIndex, kit.nowPlayingItem)
    if (index === position) return false
    adjustingBrightness = false
    position = index
    return true
  }
  function changed() {
    if (!queue.length || !kit) return
    if (kit.isPlaying) playbackError = ''
    refresh()
  }
  function failed() {
    if (!queue.length) return
    playbackError = cn('Unable to play', '无法播放')
    refresh()
  }
  function pause() {
    const id = ++request
    if (kit && queue.length)
      pendingPause = kit.pause().catch(() => {
        if (id === request) failed()
      })
  }
  async function toggle() {
    if (!kit || !queue.length) return
    if (isPlaying()) return pause()
    if (playbackError || installed !== queue) return start(queue, position)
    if (isVideo() && currentMenu().name !== 'Now Playing') showPlayer()
    const id = ++request
    if (pendingPause) await pendingPause
    if (id === request)
      await kit.play().catch(() => {
        if (id === request) failed()
      })
  }
  async function start(items: Resource[], index: number) {
    if (!signedIn || !kit || !items.length) return
    const id = ++request
    // Keep the selected row through late events from the outgoing track.
    selecting = id
    queue = items
    position = index
    // A reused MusicKit element may still contain the previous video's last frame.
    waitingForFrame = !!isVideo()
    seeking = false
    adjustingBrightness = false
    clearTimeout(controlTimer)
    clearTimeout(volumeTimer)
    volumeTimer = undefined
    if (playbackError) installed = undefined
    playbackError = ''
    showPlayer()
    try {
      if (items.some((item) => item.type.includes('video'))) await prepareVideo()
      if (pendingPause) await pendingPause
      if (id !== request) return
      kit.volume = settings.playbackVolume
      if (installed === items && typeof kit.changeToMediaAtIndex === 'function') {
        await kit.changeToMediaAtIndex(index)
        return
      }
      installed = undefined
      await kit.setQueue({ items, startWith: index })
      if (id !== request) return
      installed = items
      await kit.play()
    } catch {
      if (id === request) failed()
    } finally {
      if (selecting === id) selecting = undefined
      if (id === request) refresh()
    }
  }
  function collection(
    name: string,
    path: string,
    kind: 'tracks' | 'artists' | 'albums' | 'playlists' | 'shuffle' = 'tracks',
  ) {
    const menu: Menu = { name, children: [] }
    let loaded = false
    const load = async () => {
      if (loaded || !signedIn) return
      loaded = true
      const generation = session
      menu.children = [
        { name: cn('Loading…', '正在载入…'), status: 'loading', action: () => 'stay' },
      ]
      const resources: Resource[] = []
      try {
        let next: string | undefined = library + path
        const seen = new Set<string>()
        while (next) {
          if (!next.startsWith(library) || seen.has(next)) throw new Error('Unexpected library URL')
          seen.add(next)
          const response = await kit!.api.music(next)
          if (generation !== session) return
          if (kind === 'shuffle' && currentMenu() !== menu) {
            loaded = false
            return
          }
          resources.push(...response.data.data)
          next = response.data.next
        }
        const items = libraryItems(
          original ? resources.filter((item) => !item.type.includes('video')) : resources,
          path,
        )
        if (original && !items.length) {
          menu.children = [{ name: 'No items' }]
          refresh()
          return
        }
        if (kind === 'shuffle' && items.length) {
          for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            ;[items[i], items[j]] = [items[j], items[i]]
          }
          menu.children = []
          loaded = false
          void start(items, 0)
          return
        }
        menu.children = items.map((item, index) => {
          const title = item.attributes.name
          if (kind !== 'tracks') {
            const sub = kind === 'artists' ? 'albums' : 'tracks'
            const child = collection(
              title,
              kind + '/' + encodeURIComponent(item.id) + '/' + sub,
              kind === 'artists' ? 'albums' : 'tracks',
            )
            if (classic)
              child.category =
                kind === 'artists' ? 'artist' : kind === 'playlists' ? 'playlist' : 'album'
            if (classic && (kind === 'albums' || kind === 'playlists')) {
              child.artwork = item.attributes.artwork?.url
                ?.replace('{w}', '320')
                .replace('{h}', '320')
              child.artist = item.attributes.artistName
            }
            return child
          }
          const row: Menu = { name: title }
          if (classic) {
            row.category = 'track'
            row.duration = (item.attributes.durationInMillis ?? 0) / 1000
            row.artist = item.attributes.artistName
            row.albumTitle = item.attributes.albumName
            if (path === 'music-videos')
              row.artwork = item.attributes.artwork?.url
                ?.replace('{w}', '480')
                .replace('{h}', '480')
          }
          playRows.set(row, () => void start(items, index))
          return row
        })
      } catch {
        if (generation !== session) return
        menu.children = [
          {
            name: cn('Library unavailable. Retry', '资料库不可用，重试'),
            status: 'error',
            action() {
              loaded = false
              void load()
              return 'stay'
            },
          },
        ]
      }
      refresh()
    }
    menu.prepare = () => void load()
    return menu
  }
  function buildLibrary() {
    const albums = collection('Albums', 'albums', 'albums')
    music.children = [
      ...(classic ? [coverFlowMenu(albums)] : []),
      collection('Playlists', 'playlists', 'playlists'),
      collection('Artists', 'artists', 'artists'),
      albums,
      collection('Songs', 'songs'),
    ]
    videos.children = [
      collection('Music Videos', 'music-videos'),
      ...(classic && settings.videoSettings ? [settings.videoSettings] : []),
    ]
    shuffle = collection('Shuffle Songs', 'songs', 'shuffle')
  }
  if (developerToken) void initialize()
  else {
    account.prepare = () => {
      account.children = [
        {
          name: cn('Sign In', '登录'),
          notice: import.meta.env.DEV
            ? cn(
                'For Apple Music, start npm run dev:musickit with your key details and open http://localhost:5258/.',
                '请按 README 运行 npm run dev:musickit，然后打开 http://localhost:5258/。',
              )
            : deployed
              ? cn(
                  'Apple Music needs a developer token. The default library is available.',
                  '请先配置 Apple Music 开发者令牌。当前可使用默认资料库。',
                )
              : cn(
                  'Apple Music is enabled only on jeantimex.github.io/ipod/.',
                  'Apple Music 仅在 jeantimex.github.io/ipod/ 启用。',
                ),
        },
      ]
    }
    account.prepare()
  }
  return {
    video,
    get playingVideo() {
      return !!isVideo()
    },
    updateVideo(visible: boolean) {
      // Reserve the black video surface immediately, before MusicKit creates its element.
      const show = visible && !!isVideo()
      video.classList.toggle('on-screen', show)
      if (!show) return
      if (classic)
        container.style.filter = 'brightness(' + (0.25 + (settings.brightness ?? 0.75)) + ')'
      container.style.opacity = waitingForFrame || playbackError ? '0' : '1'
      overlay.hidden =
        !playbackError && (waitingForFrame || (!seeking && !volumeTimer && !adjustingBrightness))
      const media = container.querySelector('video')
      if (classic && media) {
        const fit = settings.fullscreen ? 'cover' : 'contain'
        if (media.style.objectFit !== fit) media.style.objectFit = fit
        for (const track of Array.from(media.textTracks))
          if (['captions', 'subtitles'].includes(track.kind))
            track.mode = settings.captions ? 'showing' : 'disabled'
      }
      if (playbackError) {
        controls.clearRect(0, 0, 320, 240)
        controls.fillStyle = 'white'
        controls.font = 'bold 14px sans-serif'
        controls.textAlign = 'center'
        controls.fillText(cn('Unable to play video', '无法播放视频'), 160, 116)
        controls.font = '13px sans-serif'
        controls.fillText(cn('Press Play to retry', '按播放键重试'), 160, 138)
        return
      }
      if (overlay.hidden || !kit || !media) return
      controls.clearRect(0, 0, 320, 240)
      if (adjustingBrightness) paintBrightness(controls, settings.brightness ?? 0.75)
      else if (seeking) {
        paintVideoTimeline(
          controls,
          kit.currentPlaybackTime ?? media.currentTime,
          kit.currentPlaybackDuration || media.duration,
          classic ? { title: queue[position].attributes.name, paused: !isPlaying() } : undefined,
        )
      } else {
        controls.fillStyle = 'rgba(0,0,0,.65)'
        controls.fillRect(0, 210, 320, 30)
        controls.fillStyle = 'white'
        controls.font = 'bold 13px sans-serif'
        controls.textAlign = 'center'
        controls.fillText(cn('Volume', '音量') + ' ' + Math.round(kit.volume * 100) + '%', 160, 230)
      }
    },
    account,
    music,
    videos,
    get shuffle() {
      return shuffle
    },
    get signedIn() {
      return signedIn
    },
    get active() {
      return queue.length > 0
    },
    get paused() {
      return !isPlaying()
    },
    play(row?: Menu) {
      const run = row && playRows.get(row)
      run?.()
      return !!run
    },
    pause,
    toggle,
    skip(delta: number) {
      if (!kit || !queue.length || installed !== queue) return
      if (delta > 0 && position >= queue.length - 1) return
      const paused = !isPlaying()
      const id = request
      const move =
        delta < 0
          ? kit.currentPlaybackTime > 3 || position === 0
            ? kit.seekToTime(0)
            : kit.skipToPreviousItem()
          : kit.skipToNextItem()
      void move
        .then(() => {
          if (id !== request) return
          if (syncPosition()) refresh()
          if (paused && isPlaying()) pause()
        })
        .catch(() => {
          if (id === request) failed()
        })
    },
    setVolume() {
      if (kit) kit.volume = settings.playbackVolume
    },
    get adjustingBrightness() {
      return adjustingBrightness && !!isVideo()
    },
    extendVideoControls,
    nextDisplayMode() {
      clearTimeout(volumeTimer)
      volumeTimer = undefined
      if (adjustingBrightness) adjustingBrightness = false
      else if (classic && isVideo() && seeking) {
        seeking = false
        adjustingBrightness = true
      } else seeking = !seeking
      extendVideoControls()
      refresh()
    },
    resetBar() {
      clearTimeout(controlTimer)
      seeking = false
      adjustingBrightness = false
      clearTimeout(volumeTimer)
      volumeTimer = undefined
    },
    turn(delta: number) {
      if (!kit) return
      extendVideoControls()
      if (seeking)
        void kit
          .seekToTime(
            Math.max(
              0,
              Math.min(
                kit.currentPlaybackDuration,
                kit.currentPlaybackTime + delta * (isVideo() ? 2 : 5),
              ),
            ),
          )
          .then(() => refresh())
          .catch(failed)
      else {
        kit.volume = settings.adjustPlaybackVolume(delta)
        clearTimeout(volumeTimer)
        volumeTimer = window.setTimeout(() => {
          volumeTimer = undefined
          refresh()
        }, 1800)
      }
      refresh()
    },
    get display() {
      const item = queue[position]?.attributes
      if (!item || !kit) return
      return {
        title: item.name,
        artist: item.artistName,
        album: item.albumName,
        cover: item.artwork?.url.replace('{w}', '240').replace('{h}', '240'),
        position: position + 1 + ' of ' + queue.length,
        error: playbackError,
        counter: playbackError || position + 1 + ' / ' + queue.length + '  Apple Music',
        time: kit.currentPlaybackTime || 0,
        duration: kit.currentPlaybackDuration || (item.durationInMillis ?? 0) / 1000,
        seeking,
        volume: volumeTimer && !seeking ? kit.volume : undefined,
      }
    },
  }
}

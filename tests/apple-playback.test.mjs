import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate as settle } from 'node:timers/promises'
import { createServer } from 'vite'

// Load the same controller as the browser without reading .env files, fetching
// the catalog, opening a port, or sending a request to Apple's SDK.
let makeAppleMusic
before(async () => {
  globalThis.location = new URL('http://localhost:5258/')
  globalThis.Path2D = class {}
  globalThis.document = {
    createElement: () => ({
      setAttribute() {},
      append() {},
      addEventListener() {},
      getContext: () => ({ scale() {} }),
    }),
  }
  const server = await createServer({
    configFile: false,
    envFile: false,
    define: {
      __AUDIO_BYTES__: 0,
      __VIDEO_BYTES__: 0,
      __PHOTO_BYTES__: 0,
      __OTHER_BYTES__: 0,
      'import.meta.env.VITE_APPLE_MUSIC_LOCAL_TOKEN': JSON.stringify('test'),
    },
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  try {
    const module = await server.ssrLoadModule('/src/device/apple-music.ts')
    makeAppleMusic = module.makeAppleMusic
  } finally {
    await server.close()
  }
})
after(() => {
  for (const key of ['window', 'location', 'document', 'Path2D']) delete globalThis[key]
})

const tracks = ['A', 'B', 'C'].map((name) => ({
  id: 'library-' + name,
  type: 'library-songs',
  attributes: {
    name,
    artistName: 'Artist ' + name,
    albumName: 'Album ' + name,
    artwork: { url: '/' + name + '/{w}x{h}.jpg' },
    playParams: { catalogId: 'catalog-' + name },
  },
}))

async function setup() {
  const events = {}
  const kit = {
    isAuthorized: true,
    currentPlaybackTime: 0,
    nowPlayingItemIndex: 0,
    addEventListener(name, callback) {
      events[name] = callback
    },
    api: {
      async music() {
        return { data: { data: tracks } }
      },
    },
    async setQueue({ items, startWith }) {
      this.nowPlayingItem = items[startWith]
    },
    async play() {
      this.isPlaying = true
      events.playbackStateDidChange()
    },
    async changeToMediaAtIndex(index) {
      // An outgoing state event can be delivered before the new item.
      events.playbackStateDidChange()
      this.nowPlayingItem = { id: tracks[index].attributes.playParams.catalogId }
      events.nowPlayingItemDidChange()
    },
  }
  globalThis.window = { MusicKit: { configure: async () => kit } }
  const frames = []
  function render() {
    if (apple.display) frames.push(apple.display)
  }
  const apple = makeAppleMusic(
    { locale: 'en', playbackVolume: 0.5 },
    render,
    () => {},
    render,
    () => ({ name: 'Now Playing' }),
  )
  await settle()
  assert.ok(apple.signedIn)
  const songs = apple.music.children.find((row) => row.name === 'Songs')
  songs.prepare()
  await settle()
  function select(index) {
    frames.length = 0
    assert.ok(apple.play(songs.children[index]))
  }
  function expectTrack(index) {
    const name = tracks[index].attributes.name
    assert.ok(frames.length, 'Now Playing must render')
    // Check every repaint, including temporary frames before the promise settles.
    for (const frame of [...frames, apple.display]) {
      assert.equal(frame.title, name)
      assert.equal(frame.artist, 'Artist ' + name)
      assert.equal(frame.album, 'Album ' + name)
      assert.equal(frame.cover, '/' + name + '/240x240.jpg')
      assert.equal(frame.position, index + 1 + ' of 3')
      assert.equal(frame.counter, index + 1 + ' / 3  Apple Music')
    }
  }
  return { apple, kit, events, frames, select, expectTrack }
}

test('selecting a non-first song keeps its metadata while the MusicKit index lags', async () => {
  const { kit, events, select, expectTrack } = await setup()
  select(1)
  await settle()
  events.nowPlayingItemDidChange()
  expectTrack(1)
  kit.nowPlayingItemIndex = 1
  select(2)
  await settle()
  events.playbackStateDidChange()
  events.nowPlayingItemDidChange()
  expectTrack(2)
})

test('automatic advance follows the catalog ID even before the queue index catches up', async () => {
  const { kit, events, frames, select, expectTrack } = await setup()
  select(0)
  await settle()
  frames.length = 0
  kit.nowPlayingItem = { id: 'catalog-B' }
  events.nowPlayingItemDidChange()
  expectTrack(1)
  frames.length = 0
  kit.nowPlayingItem = { id: 'catalog-C' }
  kit.currentPlaybackTime = 1
  events.playbackTimeDidChange()
  expectTrack(2)
})

test('rapid selections ignore older completions and outgoing item events', async () => {
  const { kit, events, select, expectTrack } = await setup()
  select(0)
  await settle()
  const pending = new Map()
  kit.changeToMediaAtIndex = (index) => new Promise((resolve) => pending.set(index, resolve))
  select(1)
  select(2)
  pending.get(1)()
  await settle()
  kit.nowPlayingItem = tracks[1]
  kit.nowPlayingItemIndex = 1
  events.nowPlayingItemDidChange()
  kit.currentPlaybackTime = 7
  events.playbackTimeDidChange()
  expectTrack(2)
  kit.nowPlayingItem = tracks[2]
  pending.get(2)()
  await settle()
  events.nowPlayingItemDidChange()
  expectTrack(2)
})

test('a manual skip refreshes metadata even when MusicKit omits the item event', async () => {
  const { apple, kit, frames, select, expectTrack } = await setup()
  select(0)
  await settle()
  frames.length = 0
  kit.skipToNextItem = async () => {
    kit.nowPlayingItem = { id: 'catalog-B' }
  }
  apple.skip(1)
  await settle()
  expectTrack(1)
})

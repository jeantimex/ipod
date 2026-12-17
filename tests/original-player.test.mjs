import test from 'node:test'
import assert from 'node:assert/strict'
import { originalPlayer } from '../src/device/original-player.ts'

const tracks = ['A', 'B', 'C'].map((name) => ({ name, previewUrl: name }))
function setup(t, repeat = 'Off') {
  globalThis.Audio = class {
    currentTime = 0
    duration = 30
    paused = true
    async play() {
      this.paused = false
    }
    pause() {
      this.paused = true
    }
  }
  globalThis.window = globalThis
  t.after(() => {
    delete globalThis.Audio
    delete globalThis.window
  })
  let finished = 0
  const player = originalPlayer(
    () => {},
    () => finished++,
    () => repeat,
  )
  return { player, finished: () => finished }
}

test('Original stops at either boundary and clears Now Playing', (t) => {
  const { player, finished } = setup(t)
  player.start(tracks, 0, false)
  player.skip(-1)
  assert.equal(player.track, undefined)
  player.start(tracks, 2, false)
  player.audio.onended()
  assert.equal(finished(), 2)
  assert.equal(player.audio.paused, true)
})

test('Repeat One affects automatic advance, while Next still advances', (t) => {
  const { player } = setup(t, 'One')
  player.start(tracks, 0, false)
  player.audio.onended()
  assert.equal(player.track.name, 'A')
  player.skip(1)
  assert.equal(player.track.name, 'B')
})

test('Repeat All wraps and shuffle keeps the selected track first', (t) => {
  const { player } = setup(t, 'All')
  player.start(tracks, 1, true)
  assert.equal(player.track.name, 'B')
  const seen = new Set()
  for (let i = 0; i < 3; i++) {
    seen.add(player.track.name)
    player.audio.onended()
  }
  assert.equal(seen.size, 3)
  assert.equal(player.track.name, 'B')
})

test('Center previews seek separately from volume and commits while paused', (t) => {
  const { player } = setup(t)
  player.start(tracks, 0, false)
  player.toggle()
  player.adjust(1)
  assert.equal(player.volume, true)
  player.select()
  player.adjust(1)
  assert.equal(player.elapsed, 1)
  assert.equal(player.audio.currentTime, 0)
  player.select()
  assert.equal(player.audio.currentTime, 1)
  assert.equal(player.audio.volume, 0.55)
  assert.equal(player.audio.paused, true)
})

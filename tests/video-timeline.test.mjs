import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mediaTime, paintVideoTimeline } from '../src/device/video-timeline.ts'

test('Classic durations use hour notation for long films and round metadata', () => {
  assert.equal(mediaTime(46.2), '0:46')
  assert.equal(mediaTime(3599.7), '1:00:00')
  assert.equal(mediaTime(5019), '1:23:39')
})

test('Classic paused timeline shows the movie title and both clocks', () => {
  const labels = []
  let marker
  const ctx = {
    save() {},
    restore() {},
    fillRect() {},
    rotate() {},
    createLinearGradient() {
      return { addColorStop() {} }
    },
    fillText(text) {
      labels.push(text)
    },
    translate(x) {
      marker = x
    },
  }
  paintVideoTimeline(ctx, 50, 100, { title: 'Movie', paused: true })
  assert.deepEqual(labels, ['Movie', '0:50', '−0:50'])
  assert.equal(marker, 160)
})

test('Unknown playback times leave the overlay untouched', () => {
  paintVideoTimeline(null, 0, Infinity)
  paintVideoTimeline(null, NaN, 30)
  paintVideoTimeline(null, 0, 0)
})

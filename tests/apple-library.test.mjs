import test from 'node:test'
import assert from 'node:assert/strict'
import { libraryItems } from '../src/device/apple-library.ts'

test('album tracks collapse duplicate imports but keep alternate recordings and video extras', () => {
  const song = (id, attrs = {}) => ({ ...video(id, attrs), type: 'library-songs' })
  const first = song('s1')
  const other = song('s3', { durationInMillis: 121000 })
  const film = video('v1')
  const disc1 = song('a', { durationInMillis: undefined, trackNumber: 4 })
  const disc2 = song('b', { durationInMillis: undefined, trackNumber: 4, discNumber: 2 })
  const items = [
    first,
    song('s2', { name: ' clip ' }),
    other,
    film,
    disc1,
    { ...disc1, id: 'copy' },
    disc2,
  ]
  assert.deepEqual(libraryItems(items, 'albums/l.1/tracks'), [first, other, film, disc1, disc2])
})

function video(id, attrs = {}) {
  return {
    id,
    type: 'library-music-videos',
    attributes: { name: 'Clip', artistName: 'Artist', durationInMillis: 123000, ...attrs },
  }
}
test('video list collapses repeated IDs, catalog references and identical imports across pages', () => {
  const a = video('a', { playParams: { catalogId: '123' } })
  const b = video('b', { name: 'Localized title' })
  b.relationships = { catalog: { data: [{ id: '123' }] } }
  const c = video('c')
  assert.deepEqual(libraryItems([a, a, b, c], 'music-videos'), [a])
})
test('keep different cuts, different artists and ambiguous title-only matches', () => {
  const clips = [
    video('a'),
    video('b', { durationInMillis: 120000 }),
    video('c', { artistName: 'Other' }),
    video('d', { durationInMillis: undefined }),
  ]
  assert.deepEqual(libraryItems(clips, 'music-videos'), clips)
})
test('preserve intentional playlist repeats, skip unavailable entries and deduplicate library pages', () => {
  const a = { type: 'library-songs', id: 'song', attributes: { name: 'Track' } }
  const data = [a, { id: 'missing' }, a]
  assert.deepEqual(libraryItems(data, 'playlists/p.1/tracks'), [a, a])
  assert.deepEqual(libraryItems(data, 'songs'), [a])
})

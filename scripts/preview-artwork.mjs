import { writeFile } from 'node:fs/promises'

// Refresh metadata by exact UK track IDs. Only artwork URLs are stored.
async function request(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(18000) })
  if (!response.ok) throw Error('iTunes lookup HTTP ' + response.status)
  return response.json()
}
const { songs } = await request('https://music.apple.com/includes/ipod/data/gb/en-GB.json')
const tracks = {}
const covers = {}
async function lookup(ids) {
  const { results } = await request(
    'https://itunes.apple.com/lookup?country=gb&id=' + ids.join(','),
  )
  for (const item of results) {
    if (!item.artworkUrl100?.startsWith('https://') || !item.collectionId) continue
    covers[item.collectionId] = item.artworkUrl100.replace('100x100bb', '400x400bb')
    if (item.trackId)
      tracks[item.trackId] = {
        albumId: String(item.collectionId),
        genre: item.primaryGenreName,
        track: (item.discNumber - 1) * 1000 + item.trackNumber,
      }
  }
}
const ids = songs.map((s) => s.id)
for (let i = 0; i < ids.length; i += 150) await lookup(ids.slice(i, i + 150))
const missing = songs.filter((s) => !tracks[s.id])
// Retired UK listings. Use the same recordings on reissued albums for metadata only.
const reissues = {
  1506982358: '6843187760',
  278827184: '6828066859',
  724469937: '724587655',
  261867585: '1713147480',
  6798959500: '6826048190',
  1211881484: '6830330124',
}
const replacements = missing.map((s) => reissues[s.id]).filter(Boolean)
if (replacements.length) await lookup(replacements)
for (const song of missing) {
  const info = tracks[reissues[song.id]]
  if (info) tracks[song.id] = info
}
const unmatched = songs.filter((s) => !tracks[s.id])
for (const id of replacements) if (!ids.includes(id)) delete tracks[id]
console.log(
  songs.length,
  'songs,',
  Object.keys(covers).length,
  'covers,',
  unmatched.length,
  'unmatched',
  unmatched.map((s) => s.id),
)
if (unmatched.length > songs.length * 0.05) throw Error('Incomplete artwork index')
await writeFile(
  new URL('../public/preview-artwork.json', import.meta.url),
  JSON.stringify({ tracks, covers }, null, 2) + '\n',
)

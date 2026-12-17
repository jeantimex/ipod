import { loadLibrary, type Song } from './library'

export type Track = {
  id: string
  name: string
  artistName: string
  albumName: string
  previewUrl: string
}
type Group = { name: string; songIds: string[] }
type Library = { songs: Track[]; artists: Group[]; playlists: Group[] }

async function previewCatalog(): Promise<Library | undefined> {
  const base = import.meta.env.BASE_URL
  try {
    const response = await fetch(base + 'original/library.json')
    const data: Library = await response.json()
    if (
      data?.songs.length &&
      data.songs.every((song) => /^https:\/\/[^/]+\.itunes\.apple\.com\//.test(song.previewUrl))
    )
      return data
  } catch (error) {
    console.warn('Using local songs', error)
  }
}

export async function originalLibrary(): Promise<Library> {
  const previews = await previewCatalog()
  if (previews) return previews
  const base = import.meta.env.BASE_URL
  const songs = (await loadLibrary()).map(({ title, artist, album, file }) => ({
    id: file,
    name: title,
    artistName: artist,
    albumName: album,
    previewUrl: base + file,
  }))
  const artists = new Map<string, string[]>()
  for (const song of songs) {
    if (!artists.has(song.artistName)) artists.set(song.artistName, [])
    artists.get(song.artistName)!.push(song.id)
  }
  return {
    songs,
    artists: Array.from(artists, ([name, songIds]) => ({ name, songIds })),
    playlists: [{ name: 'Music', songIds: songs.map((s) => s.id) }],
  }
}

type ArtworkIndex = {
  tracks: Record<string, { albumId: string; genre: string; track: number }>
  covers: Record<string, string>
}

// Keep stable track IDs for ratings, playlists and resume, even if Apple
// rotates the CDN path. Books and podcasts still come from the local catalog.
export async function defaultLibrary() {
  const [catalog, local, index] = await Promise.all([
    previewCatalog(),
    loadLibrary(),
    fetch(import.meta.env.BASE_URL + 'preview-artwork.json')
      .then((r) => r.json() as Promise<ArtworkIndex>)
      .catch(() => undefined),
  ])
  if (!catalog)
    return { songs: local, playlists: [{ name: 'Music', songs: local.filter((s) => !s.kind) }] }
  const songs: Song[] = catalog.songs.map((s) => {
    const info = index?.tracks?.[s.id]
    return {
      file: 'preview/' + s.id,
      previewUrl: s.previewUrl,
      title: s.name,
      artist: s.artistName,
      album: s.albumName,
      albumId: info?.albumId,
      genre: info?.genre,
      track: info?.track ?? 0,
      cover: (info && index?.covers[info.albumId]) || 'ipod-icon.png',
    }
  })
  const byId = new Map(catalog.songs.map((t, i) => [t.id, songs[i]]))
  const playlists = catalog.playlists.map((group) => ({
    name: group.name,
    songs: group.songIds.map((id) => byId.get(id)).filter((s): s is Song => !!s),
  }))
  return { songs: [...songs, ...local.filter((s) => s.kind)], playlists }
}

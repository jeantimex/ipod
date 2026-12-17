import { loadLibrary } from './library'

export type Track = {
  id: string
  name: string
  artistName: string
  albumName: string
  previewUrl: string
}
type Group = { name: string; songIds: string[] }
type Library = { songs: Track[]; artists: Group[]; playlists: Group[] }

export async function originalLibrary(): Promise<Library> {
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

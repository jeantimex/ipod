import { readPreference, savePreference } from '../preferences'
import type { Song } from './library'

interface PlayStats {
  count: number
  lastPlayed: number
}

export function makePlayHistory() {
  const stats = new Map<string, PlayStats>()
  function get(file: string): PlayStats {
    const cached = stats.get(file)
    if (cached) return cached
    let entry = { count: 0, lastPlayed: 0 }
    try {
      const saved = JSON.parse(readPreference('plays.' + file) ?? 'null')
      if (
        saved &&
        Number.isSafeInteger(saved.count) &&
        saved.count > 0 &&
        Number.isFinite(saved.lastPlayed)
      )
        entry = { count: saved.count, lastPlayed: saved.lastPlayed }
    } catch {
      // One damaged entry should not hide the rest of the listening history.
    }
    stats.set(file, entry)
    return entry
  }
  return {
    finish(song: Song) {
      const entry = { count: get(song.file).count + 1, lastPlayed: Date.now() }
      stats.set(song.file, entry)
      savePreference('plays.' + song.file, JSON.stringify(entry))
    },
    playlists(songs: Song[]) {
      const recent = songs
        .filter((song) => get(song.file).count > 0)
        .sort((a, b) => get(b.file).lastPlayed - get(a.file).lastPlayed)
      // Stable sorting keeps the most recently finished song first when counts tie.
      const most = recent.slice().sort((a, b) => get(b.file).count - get(a.file).count)
      return { recent, most: most.slice(0, 25) }
    },
  }
}

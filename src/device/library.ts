export interface Song {
  title: string
  artist: string
  album: string
  track: number
  file: string
  cover: string
  lyrics?: string
  genre?: string
  composer?: string
  language?: string
  kind?: 'audiobook'
  gainDb?: number
  compilation?: boolean
}

function isSong(value: unknown): value is Song {
  if (!value || typeof value !== 'object') return false
  const row = value as Record<string, unknown>
  return (
    ['title', 'artist', 'album', 'file', 'cover'].every(
      (key) => typeof row[key] === 'string' && row[key] !== '',
    ) &&
    typeof row.track === 'number' &&
    Number.isInteger(row.track) &&
    row.track > 0
  )
}

export async function loadLibrary(): Promise<Song[]> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}music/library.json`, {
      headers: { Accept: 'application/json' },
    })
    // Vite can serve the HTML entry point for a missing public file in development.
    if (response.status === 404 || response.headers.get('content-type')?.includes('text/html'))
      return []
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const catalog: unknown = await response.json()
    if (!Array.isArray(catalog) || !catalog.every(isSong))
      throw new Error('Expected an array of song records')
    return catalog
  } catch (error) {
    console.warn('Unable to load music/library.json', error)
    return []
  }
}

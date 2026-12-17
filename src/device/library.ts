export interface Song {
  title: string
  artist: string
  album: string
  track: number
  file: string
  previewUrl?: string
  albumId?: string
  cover: string
  lyrics?: string
  genre?: string
  composer?: string
  language?: string
  kind?: 'audiobook' | 'podcast'
  chapters?: { title: string; start: number }[]
  gainDb?: number
  compilation?: boolean
}

export function mediaUrl(file: string) {
  return file.startsWith('https://') ? file : import.meta.env.BASE_URL + file
}

export const aliceInWonderland: Song = {
  title: "Alice's Adventures in Wonderland",
  artist: 'Lewis Carroll',
  album: 'Read by Kara Shallenberg',
  kind: 'audiobook',
  track: 1,
  file: 'audiobooks/alice/alice.m4a',
  cover: 'audiobooks/alice/cover.jpg',
  chapters: [
    { title: 'Down the Rabbit-Hole', start: 0 },
    { title: 'The Pool of Tears', start: 796.009 },
    { title: 'A Caucus-Race and a Long Tale', start: 1571.014 },
    { title: 'The Rabbit Sends in a Little Bill', start: 2204.004 },
    { title: 'Advice from a Caterpillar', start: 3140.01 },
    { title: 'Pig and Pepper', start: 3971.018 },
    { title: 'A Mad Tea-Party', start: 4958.021 },
    { title: "The Queen's Croquet-Ground", start: 5853.005 },
    { title: "The Mock Turtle's Story", start: 6770.009 },
    { title: 'The Lobster Quadrille', start: 7681.005 },
    { title: 'Who Stole the Tarts?', start: 8511.022 },
    { title: "Alice's Evidence", start: 9244.019 },
  ],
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
    row.track > 0 &&
    (row.chapters === undefined ||
      (Array.isArray(row.chapters) &&
        row.chapters.every(
          (chapter, index, chapters) =>
            chapter &&
            typeof chapter.title === 'string' &&
            Number.isFinite(chapter.start) &&
            (index === 0 ? chapter.start === 0 : chapter.start > chapters[index - 1].start),
        )))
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
    // A repeated catalog row should not enqueue the same local file twice.
    return Array.from(new Map(catalog.map((song) => [song.file, song])).values())
  } catch (error) {
    console.warn('Unable to load music/library.json', error)
    return []
  }
}

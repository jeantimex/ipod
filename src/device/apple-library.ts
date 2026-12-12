export interface Resource {
  id: string
  type: string
  attributes: {
    name: string
    artistName?: string
    albumName?: string
    durationInMillis?: number
    trackNumber?: number
    discNumber?: number
    artwork?: { url: string }
    playParams?: { catalogId?: string }
  }
  relationships?: { catalog?: { data?: { id: string }[] } }
}

// Keep the displayed list and MusicKit queue in the same order. Playlists
// can intentionally contain a track more than once.
export function libraryItems(resources: Resource[], path: string) {
  const seen = new Set<string>()
  const album = path.startsWith('albums/') && path.endsWith('/tracks')
  const normalize = (s: string) => s.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase()
  return resources.filter(({ id, type, attributes, relationships }) => {
    if (!attributes?.name) return false
    if (path.startsWith('playlists/')) return true
    const keys = [type + ':' + id]
    if (path === 'music-videos' || album || path === 'songs') {
      const { name, artistName, durationInMillis, playParams, trackNumber, discNumber, albumName } =
        attributes
      const kind = type.includes('video') ? 'video' : 'song'
      const catalog = playParams?.catalogId || relationships?.catalog?.data?.[0]?.id
      if (catalog) keys.push(kind + ':catalog:' + catalog)
      // A reimport can have a new ID. Keep different cuts, artists and media
      // kinds separate. In the song library, also require the same album.
      if (artistName?.trim() && (path !== 'songs' || albumName)) {
        const identity = [
          kind,
          normalize(name),
          normalize(artistName),
          path === 'songs' ? normalize(albumName!) : '',
        ]
        if (durationInMillis) keys.push(JSON.stringify([...identity, durationInMillis]))
        else if (album && trackNumber)
          keys.push(JSON.stringify([...identity, discNumber ?? 1, trackNumber]))
      }
    }
    const duplicate = keys.some((key) => seen.has(key))
    for (const key of keys) seen.add(key)
    return !duplicate
  })
}

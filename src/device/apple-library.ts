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
    playParams?: { id?: string; catalogId?: string; libraryId?: string }
  }
  relationships?: { catalog?: { data?: { id: string }[] } }
}

export type PlayingItem = {
  id?: string
  attributes?: Partial<Resource['attributes']>
  title?: string
  artistName?: string
}

// MusicKit may resolve a library resource to its catalog equivalent. The
// reported queue index can still describe the previous item during a switch.
export function playbackIndex(
  queue: Resource[],
  current: number,
  reported: number,
  item?: PlayingItem | null,
) {
  const params = item?.attributes?.playParams
  const ids = [item?.id, params?.id, params?.libraryId, params?.catalogId].filter(Boolean)
  const title = item?.attributes?.name ?? item?.title
  const artist = item?.attributes?.artistName ?? item?.artistName
  if (!ids.length && !title) return queue[reported] ? reported : current

  function find(matches: (row: Resource) => boolean) {
    // Repeated playlist entries may have identical IDs.
    if (queue[reported] && matches(queue[reported])) return reported
    if (queue[current] && matches(queue[current])) return current
    return queue.findIndex(matches)
  }
  if (ids.length) {
    const index = find((row) => {
      const play = row.attributes.playParams
      return (
        ids.includes(row.id) ||
        ids.includes(play?.id) ||
        ids.includes(play?.libraryId) ||
        ids.includes(play?.catalogId) ||
        ids.includes(row.relationships?.catalog?.data?.[0]?.id)
      )
    })
    if (index >= 0) return index
  }
  if (title) {
    const index = find(
      ({ attributes }) =>
        attributes.name === title && (!artist || attributes.artistName === artist),
    )
    if (index >= 0) return index
  }
  return current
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

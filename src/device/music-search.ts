import type { Menu } from './display'
import type { Song } from './library'
import { classic } from '../model'

const keys = [...'abcdefghijklmnopqrstuvwxyz0123456789', '←', 'DONE']
const fold = (text: string) => text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()

export function makeMusicSearch(translate: (text: string) => string = (text) => text) {
  const results: Menu = { name: 'Search', children: [] }
  let collections: Menu[] | undefined
  let remoteRows: Menu[][] = []
  const menu: Menu = {
    name: 'Search',
    children: [],
    prepare() {
      query = ''
      cursor = 0
      collections?.forEach((group) => group.prepare?.())
      filter()
    },
  }
  let query = '',
    cursor = 0
  let entries: { text: string; item: Menu }[] = []
  let localEntries: typeof entries = []
  const tracks = new Map<Menu, Song>()
  const panel = document.createElement('section')
  panel.className = 'lcd-search'
  panel.innerHTML =
    '<div class="search-preview"></div><div class="search-controls"><div class="search-field"><span></span><i></i></div><div class="search-keys"></div></div>'
  const preview = panel.querySelector('.search-preview')!
  const field = panel.querySelector('.search-field span')!
  const keyboard = panel.querySelector('.search-keys')!
  const buttons = keys.map((key) => {
    const button = document.createElement('span')
    if (key === '←') {
      button.className = 'search-backspace'
      button.setAttribute('aria-label', translate('Backspace'))
    } else button.textContent = key
    keyboard.append(button)
    return button
  })
  function filter() {
    const term = fold(query).trim()
    results.children = term
      ? entries.filter((entry) => entry.text.includes(term)).map((entry) => entry.item)
      : []
    preview.replaceChildren()
    for (const item of results.children.slice(0, 6)) {
      const row = document.createElement('div')
      const icon =
        item.category === 'album'
          ? '▣'
          : item.category === 'playlist'
            ? '☷'
            : item.category === 'artist'
              ? '♬'
              : '♪'
      row.textContent = classic ? icon + '  ' + item.name : item.name
      preview.append(row)
    }
    if (!results.children.length) {
      const status = collections?.find((group) => group.children?.[0]?.action)?.children?.[0]
      if (status) preview.textContent = status.name
      else if (term) preview.textContent = translate('No results')
    }
    // Keep the end of a long query and the insertion caret visible in both LCD renderers.
    field.textContent = query
  }
  return {
    menu,
    results,
    panel,
    useCollections(groups?: Menu[]) {
      collections = groups
      remoteRows = []
      entries = groups ? [] : localEntries
      query = ''
      filter()
    },
    addPlaylist(item: Menu) {
      localEntries.push({ item, text: fold(item.name) })
    },
    setLibrary(songs: Song[], artists: Menu[], albums: Menu[], extras: Menu[] = []) {
      tracks.clear()
      const titles = songs.map((song) => {
        const item: Menu = { name: song.title, category: 'track', artist: song.artist }
        tracks.set(item, song)
        return item
      })
      localEntries = [...titles, ...artists, ...albums, ...extras].map((item) => ({
        text: fold(item.name),
        item,
      }))
      if (!collections) entries = localEntries
      filter()
    },
    song(item?: Menu) {
      return item && tracks.get(item)
    },
    matchedSongs() {
      return results.children!.flatMap((item) => tracks.get(item) ?? [])
    },
    turn(delta: number) {
      cursor = Math.max(0, Math.min(keys.length - 1, cursor + delta))
    },
    edit(forward: boolean) {
      query = forward ? query + ' ' : query.slice(0, -1)
      filter()
    },
    press() {
      const key = keys[cursor]
      if (key === 'DONE') return Boolean(results.children!.length)
      query = key === '←' ? query.slice(0, -1) : query + key
      filter()
      return false
    },
    render() {
      if (collections?.some((group, i) => group.children !== remoteRows[i])) {
        remoteRows = collections.map((group) => group.children ?? [])
        entries = remoteRows
          .flat()
          .filter((item) => !item.action)
          .map((item) => ({ text: fold(item.name), item }))
        filter()
      }
      buttons.forEach((button, i) => {
        button.classList.toggle('active', i === cursor)
        if (keys[i] === 'DONE') button.textContent = translate('Done')
        if (keys[i] === '←') button.setAttribute('aria-label', translate('Backspace'))
      })
      return [query, keys[cursor] === '←' ? 'Backspace' : keys[cursor]].filter(Boolean).join(', ')
    },
  }
}

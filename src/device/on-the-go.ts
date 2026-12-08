import { readPreference, savePreference } from '../preferences'
import type { Menu } from './display'
import type { Song } from './library'

export function makeOnTheGo(onSave: (playlist: Menu) => void) {
  const menu: Menu = { name: 'On-The-Go', songs: [], children: [] }
  const saved: { menu: Menu; files: string[] }[] = []
  let draft: string[] = []
  const files = (value: unknown): string[] =>
    Array.isArray(value) ? value.filter((file) => typeof file === 'string') : []
  try {
    const state = JSON.parse(readPreference('onTheGo') ?? '[]')
    // Earlier versions stored only the active list as an array of file paths.
    draft = files(Array.isArray(state) ? state : state?.draft)
    if (Array.isArray(state?.saved))
      for (const mix of state.saved) {
        saved.push({
          menu: { name: `New Playlist ${saved.length + 1}`, songs: [] },
          files: files(mix),
        })
      }
  } catch {
    // Start with an empty playlist if the saved record is unreadable.
  }
  const commands = ['Save Playlist', 'Clear Playlist'].map((name): Menu => ({
    name,
    initialIndex: () => 0,
    children: [
      { name: 'Cancel', action: () => 'back' },
      {
        name,
        action() {
          if (!menu.songs!.length) return 'back'
          if (name === 'Save Playlist') {
            const songs = menu.songs!.slice()
            const mix = { name: `New Playlist ${saved.length + 1}`, songs }
            saved.push({ menu: mix, files: songs.map((song) => song.file) })
            onSave(mix)
          }
          menu.songs = []
          persist()
          return 'back'
        },
      },
    ],
  }))
  function rebuildRows() {
    const songs = menu.songs!
    menu.children = songs.length
      ? [...songs.map((song) => ({ name: song.title })), ...commands]
      : []
  }
  function persist() {
    draft = menu.songs!.map((song) => song.file)
    // Saving the mix and clearing the draft belong to one storage update.
    savePreference('onTheGo', JSON.stringify({ draft, saved: saved.map((mix) => mix.files) }))
    rebuildRows()
  }
  return {
    menu,
    savedMenus: saved.map((mix) => mix.menu),
    persist,
    restore(catalog: Song[]) {
      const byFile = new Map(catalog.map((song) => [song.file, song]))
      const resolve = (paths: string[]) => paths.flatMap((path) => byFile.get(path) ?? [])
      menu.songs = resolve(draft)
      for (const mix of saved) mix.menu.songs = resolve(mix.files)
      rebuildRows()
    },
  }
}

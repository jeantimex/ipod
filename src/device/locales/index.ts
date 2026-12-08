import en from './en'
import zhCN from './zh-CN'

export type LocaleCode = 'en' | 'zh-CN'
export type LocaleKey = keyof typeof en

const locales: Record<LocaleCode, Record<string, string>> = { en, 'zh-CN': zhCN }

/** Translate known OS copy while leaving songs, artists, and other content untouched. */
export function translate(locale: LocaleCode, text: string): string {
  const playlist = text.match(/^New Playlist (\d+)$/)
  if (playlist) return `${locales[locale]['New Playlist']} ${playlist[1]}`
  return locales[locale][text] ?? text
}

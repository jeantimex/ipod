import en from './en'
import zhCN from './zh-CN'
import ja from './ja'
import fr from './fr'
import de from './de'
import es from './es'
import zhTW from './zh-TW'
import ko from './ko'

export type LocaleCode = 'en' | 'zh-CN' | 'ja' | 'fr' | 'de' | 'es' | 'zh-TW' | 'ko'
export type LocaleKey = keyof typeof en

const locales: Record<LocaleCode, Record<string, string>> = {
  en,
  'zh-CN': zhCN,
  ja: { ...en, ...ja },
  fr: { ...en, ...fr },
  de: { ...en, ...de },
  es: { ...en, ...es },
  'zh-TW': { ...en, ...zhTW },
  ko: { ...en, ...ko },
}

/** Translate known OS copy while leaving songs, artists, and other content untouched. */
export function translate(locale: LocaleCode, text: string): string {
  const playlist = text.match(/^New Playlist (\d+)$/)
  if (playlist) return `${locales[locale]['New Playlist']} ${playlist[1]}`
  return locales[locale][text] ?? text
}

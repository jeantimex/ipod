export function readPreference(key: string) {
  try {
    return localStorage.getItem('ipod.' + key)
  } catch {
    return null
  }
}

export function savePreference(key: string, value: string) {
  try {
    localStorage.setItem('ipod.' + key, value)
  } catch {
    // The controls remain usable when browser storage is unavailable.
  }
}

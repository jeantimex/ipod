export function hasSavedIpodState() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      if (localStorage.key(i)?.startsWith('ipod.')) return true
    }
  } catch {
    // Without access to saved state, each visit starts cold.
  }
  return false
}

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

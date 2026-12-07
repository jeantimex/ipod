interface Cue {
  start: number
  end: number
  text: string
}

function seconds(timestamp: string) {
  const [hours, minutes, rest] = timestamp.replace(',', '.').split(':').map(Number)
  return hours * 3600 + minutes * 60 + rest
}

function parseSubtitles(source: string): Cue[] {
  const cues: Cue[] = []
  for (const block of source
    .trim()
    .replace(/\r/g, '')
    .split(/\n[ \t]*\n/)) {
    const match = block.match(
      /^(?:\d+\n)?(\d+:\d{2}:\d{2}[,.]\d{3}) --> (\d+:\d{2}:\d{2}[,.]\d{3})[^\n]*\n([\s\S]+)/,
    )
    if (!match) continue
    const start = seconds(match[1]),
      end = seconds(match[2])
    if (end > start) cues.push({ start, end, text: match[3].trim() })
  }
  return cues.sort((a, b) => a.start - b.start)
}

export function makeLyrics(currentTime: () => number, onChange: () => void) {
  const panel = document.createElement('section')
  panel.className = 'lcd-lyrics'
  let cues: Cue[] = []
  let message = ''
  let request: AbortController | undefined
  let source: string | undefined
  let active = -1,
    anchor = 0
  let manual: number | undefined, followTimer: number | undefined
  function follow() {
    clearTimeout(followTimer)
    manual = undefined
  }
  function sync() {
    const time = currentTime()
    const next = cues.findIndex((cue) => cue.end > time)
    const line = next >= 0 && cues[next].start <= time ? next : -1
    const upcoming = next < 0 ? Math.max(0, cues.length - 1) : next
    if (active === line && anchor === upcoming) return false
    active = line
    anchor = upcoming
    return true
  }
  return {
    panel,
    follow,
    sync,
    async open(path: string) {
      follow()
      if (source === path && cues.length) return
      request?.abort()
      const controller = (request = new AbortController())
      source = path
      cues = []
      message = 'Loading lyrics…'
      try {
        const response = await fetch(import.meta.env.BASE_URL + path, { signal: controller.signal })
        if (!response.ok) throw new Error('Unavailable subtitles')
        const parsed = parseSubtitles(await response.text())
        if (controller.signal.aborted) return
        cues = parsed
      } catch {
        if (controller.signal.aborted) return
      }
      message = 'Lyrics unavailable'
      sync()
      onChange()
    },
    turn(delta: number) {
      if (!cues.length) return
      manual = Math.max(0, Math.min(cues.length - 1, (manual ?? anchor) + delta))
      clearTimeout(followTimer)
      followTimer = window.setTimeout(() => {
        follow()
        onChange()
      }, 3000)
      onChange()
    },
    render() {
      sync()
      panel.replaceChildren()
      if (!cues.length) {
        panel.textContent = message
        return
      }
      const first = Math.max(0, Math.min((manual ?? anchor) - 1, cues.length - 3))
      for (let i = first; i < Math.min(first + 3, cues.length); i++) {
        const line = document.createElement('p')
        line.textContent = cues[i].text
        line.classList.toggle('current', i === active)
        panel.append(line)
      }
    },
  }
}

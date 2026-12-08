import type { Menu } from './display'

interface Session {
  date: number
  laps: number[]
}
const storageKey = 'ipod.stopwatch.sessions'
const pad = (n: number) => String(n).padStart(2, '0')
function time(ms: number) {
  const seconds = Math.floor(ms / 1000)
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(pad)
    .join(':')
}
function precise(ms: number) {
  return time(ms) + '.' + String(Math.floor(ms) % 1000).padStart(3, '0')
}
function loadSessions(): Session[] {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (Array.isArray(data))
      return data.filter(
        (s) =>
          s &&
          Number.isFinite(new Date(s.date).getTime()) &&
          typeof s.date === 'number' &&
          Array.isArray(s.laps) &&
          s.laps.length &&
          s.laps.every((n: unknown) => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0),
      )
  } catch {
    /* Storage is optional. */
  }
  return []
}

export function makeStopwatch(
  translate: (text: string) => string = (text) => text,
  locale: () => string = () => 'en',
) {
  const timer: Menu = { name: 'Timer', heading: 'Stopwatch', children: [] }
  const menu: Menu = { name: 'Stopwatch', children: [timer] }
  const sessions = loadSessions()
  const deleteActions = new Map<Menu, Session>()
  function rebuild() {
    deleteActions.clear()
    menu.children = [
      timer,
      ...sessions.map((session) => {
        const total = session.laps.reduce((sum, lap) => sum + lap, 0)
        const detail: Menu = { name: '', children: [] }
        detail.prepare = () => {
          const remove = { name: translate('Delete Session') }
          deleteActions.set(remove, session)
          detail.name = new Date(session.date).toLocaleString(locale(), {
            dateStyle: 'short',
            timeStyle: 'short',
          })
          detail.children = [
            { name: 'Total', value: () => precise(total) },
            {
              name: 'Shortest',
              value: () => precise(session.laps.reduce((a, b) => Math.min(a, b))),
            },
            {
              name: 'Longest',
              value: () => precise(session.laps.reduce((a, b) => Math.max(a, b))),
            },
            { name: 'Average', value: () => precise(total / session.laps.length) },
            ...session.laps.map((lap, i) => ({
              name: `${translate('Lap')} ${i + 1}`,
              value: () => precise(lap),
            })),
            remove,
          ]
        }
        detail.prepare()
        return detail
      }),
    ]
  }
  function persist() {
    rebuild()
    try {
      localStorage.setItem(storageKey, JSON.stringify(sessions))
    } catch {
      /* Keep this session in memory. */
    }
  }
  rebuild()
  const panel = document.createElement('section')
  panel.className = 'lcd-stopwatch'
  panel.innerHTML =
    '<div class="stopwatch-glass"><div class="stopwatch-total"><strong></strong><small></small></div><div class="stopwatch-laps"></div></div><div class="stopwatch-controls"><span></span><span></span></div>'
  const totalDigits = panel.querySelector('strong')!
  const fraction = panel.querySelector('small')!
  const rows = panel.querySelector('.stopwatch-laps')!
  const buttons = Array.from(panel.querySelectorAll('.stopwatch-controls span'))
  let selected = 0
  let state: 'ready' | 'running' | 'paused' = 'ready'
  let startDate = 0,
    anchor = 0,
    accumulated = 0,
    lapStart = 0
  let laps: number[] = []
  // Derive elapsed time from a monotonic clock even while another menu is open.
  const elapsed = () =>
    accumulated + (state === 'running' ? Math.floor(performance.now() - anchor) : 0)
  function clear() {
    accumulated = lapStart = selected = 0
    laps = []
    state = 'ready'
  }
  return {
    menu,
    timer,
    panel,
    get running() {
      return state === 'running'
    },
    step(delta: number) {
      const next = Math.max(0, Math.min(1, selected + delta))
      if (next === selected) return false
      selected = next
      return true
    },
    remove(item: Menu) {
      const session = deleteActions.get(item)
      if (!session) return false
      sessions.splice(sessions.indexOf(session), 1)
      persist()
      return true
    },
    press() {
      const ms = elapsed()
      if (selected === 0) {
        if (state === 'running') {
          accumulated = ms
          state = 'paused'
        } else {
          if (state === 'ready') startDate = Date.now()
          anchor = performance.now()
          state = 'running'
        }
      } else if (state === 'running') {
        laps.push(ms - lapStart)
        lapStart = ms
      } else if (state === 'paused') {
        sessions.unshift({ date: startDate, laps: [...laps, ms - lapStart] })
        persist()
        clear()
        return true
      } else clear()
      return false
    },
    render() {
      const ms = elapsed()
      totalDigits.textContent = time(ms)
      fraction.textContent = '.' + pad(Math.floor((ms % 1000) / 10))
      const recent = [...laps.slice(-2), ms - lapStart].reverse()
      rows.innerHTML = recent
        .map(
          (lap, i) =>
            `<div><small>${translate('Lap')} ${laps.length + 1 - i}</small> ${precise(lap)}</div>`,
        )
        .join('')
      const labels =
        state === 'running'
          ? ['Pause', 'Lap']
          : state === 'paused'
            ? ['Resume', 'Done']
            : ['Start', 'Clear']
      buttons.forEach((button, i) => {
        button.textContent = translate(labels[i])
        button.classList.toggle('active', i === selected)
      })
      return translate('Stopwatch') + ', ' + translate(labels[selected])
    },
  }
}

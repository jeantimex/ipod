import type { Menu } from './display'
import { readPreference, savePreference } from '../preferences'

const durations = [0, 15, 30, 60, 90, 120]
const minute = 60_000

export function makeSleepTimer(
  onExpire: () => void,
  repaint: () => void,
  translate: (text: string) => string = (text) => text,
) {
  // All city menus control the same device. An absolute deadline survives both
  // refreshes and suspended browser timers without depending on the city's time.
  const stored = Number(readPreference('sleepDeadline'))
  let deadline = Number.isFinite(stored) && stored > 0 ? stored : 0
  let timeout: number | undefined
  function cancel() {
    clearTimeout(timeout)
    if (!deadline) return
    deadline = 0
    savePreference('sleepDeadline', '0')
  }
  function remaining() {
    return Math.max(0, Math.ceil((deadline - Date.now()) / minute))
  }
  function update() {
    clearTimeout(timeout)
    if (!deadline) return
    const left = remaining()
    if (!left) {
      cancel()
      onExpire()
    } else {
      timeout = window.setTimeout(update, deadline - Date.now() - (left - 1) * minute)
    }
    repaint()
  }
  const menu: Menu = {
    name: 'Sleep Timer',
    value: () => (remaining() ? remaining() + ' ' + translate('Minutes') : translate('Off')),
    children: durations.map((minutes) => ({
      name: minutes ? minutes + ' Minutes' : 'Off',
      action() {
        deadline = minutes ? Date.now() + minutes * minute : 0
        savePreference('sleepDeadline', String(deadline))
        update()
        return 'back'
      },
    })),
  }
  document.addEventListener('visibilitychange', update)
  window.addEventListener('pageshow', update)
  return { menu, remaining, update, cancel }
}

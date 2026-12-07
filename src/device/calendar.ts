import type { Menu } from './display'

const monthTitle = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })
const fullDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' })

export function makeCalendar() {
  const month: Menu = { name: 'All', children: [] }
  const alarms: Menu = { name: 'Alarms' }
  const menu: Menu = {
    name: 'Calendar',
    heading: 'Calendars',
    children: [month, { name: 'To Do', children: [] }, alarms],
  }
  const modes = ['Beep', 'Silent', 'Off']
  let mode = 0
  let selected = new Date()
  const panel = document.createElement('section')
  panel.className = 'lcd-calendar'
  for (const weekday of ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    const label = document.createElement('span')
    label.textContent = weekday
    panel.append(label)
  }
  const cells = Array.from({ length: 42 }, () => {
    const cell = document.createElement('div')
    panel.append(cell)
    return cell
  })

  return {
    menu,
    month,
    alarms,
    panel,
    get alarmMode() {
      return modes[mode]
    },
    cycleAlarm() {
      mode = (mode + 1) % modes.length
    },
    open(now = new Date(), timeZone?: string) {
      const parts = Object.fromEntries(
        new Intl.DateTimeFormat('en-US', {
          timeZone,
          year: 'numeric',
          month: 'numeric',
          day: 'numeric',
        })
          .formatToParts(now)
          .map((p) => [p.type, Number(p.value)]),
      )
      selected = new Date(parts.year, parts.month - 1, parts.day, 12)
    },
    step(delta: number) {
      selected.setDate(selected.getDate() + delta)
    },
    get dateLabel() {
      return fullDate.format(selected)
    },
    render() {
      const year = selected.getFullYear()
      const monthIndex = selected.getMonth()
      const first = new Date(year, monthIndex, 1, 12)
      // The reference shows Sep 24–30 above Oct 1 when October starts on Sunday.
      const date = new Date(year, monthIndex, 1 - (first.getDay() || 7), 12)
      for (const cell of cells) {
        const inMonth = date.getMonth() === monthIndex
        cell.classList.toggle('outside', !inMonth)
        cell.classList.toggle('chosen', inMonth && date.getDate() === selected.getDate())
        cell.textContent = String(date.getDate())
        date.setDate(date.getDate() + 1)
      }
      return monthTitle.format(selected)
    },
  }
}

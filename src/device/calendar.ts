import type { AgendaEvent } from './calendar-events'
import type { Menu } from './display'
import type { LocaleCode } from './locales'

function detailPages(lines: string[]) {
  const pages: string[] = []
  let page = ''
  // Keep longer descriptions readable with the same wheel paging as Notes.
  for (const line of lines) {
    for (const chunk of line.match(/.{1,95}(?:\s|$)|.{1,95}/gu) ?? []) {
      if (page.length + chunk.length > 128) {
        pages.push(page)
        page = ''
      }
      page += (page ? '\n' : '') + chunk.trim()
    }
  }
  if (page) pages.push(page)
  return pages
}

export function makeCalendar(
  locale: () => LocaleCode = () => 'en',
  translate: (text: string) => string = (text) => text,
) {
  const month: Menu = { name: 'All', children: [] }
  const todo: Menu = { name: 'To Do', children: [] }
  const alarms: Menu = { name: 'Alarms' }
  const menu: Menu = {
    name: 'Calendar',
    heading: 'Calendars',
    children: [month, todo, alarms],
  }
  let selected = new Date()
  let today = ''
  let events: AgendaEvent[] = []
  let source: Promise<string> | undefined
  let revision = 0
  let status = ''
  const agenda: Menu = { name: '', children: [] }
  const dayKey = (date: Date) =>
    [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-')
  function eventsOn(date: Date) {
    const key = dayKey(date)
    return events.filter((event) => event.first <= key && event.last >= key)
  }
  function prepareAgenda() {
    const day = selected.toLocaleDateString(locale(), {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
    agenda.name = day
    agenda.children = eventsOn(selected).map((event) => {
      const dates =
        event.first === event.last
          ? new Intl.DateTimeFormat(locale(), { dateStyle: 'full' }).format(selected)
          : event.first + ' – ' + event.last
      const lines = [event.title, dates, event.time, event.location, event.notes].filter(Boolean)
      return { name: event.title, pages: detailPages(lines) }
    })
    agenda.notice = agenda.children.length ? undefined : status || 'No events'
    return agenda
  }
  async function load(zone: string | undefined, hour24: boolean, repaint: () => void) {
    const version = ++revision
    status = 'Loading events…'
    source ??= fetch(import.meta.env.BASE_URL + 'calendars/library.ics').then(async (response) => {
      if (response.status === 404 || response.headers.get('content-type')?.includes('text/html'))
        response = await fetch(import.meta.env.BASE_URL + 'calendars/us-holidays.ics')
      if (!response.ok) throw new Error('Calendar unavailable')
      return response.text()
    })
    try {
      const [text, parser] = await Promise.all([source, import('./calendar-events')])
      if (version !== revision) return
      const data = parser.readCalendar(text, zone, hour24)
      events = data.events
      todo.children = data.tasks.map((task) => ({
        name: task.title,
        value: () => (task.completed ? 'Done' : ''),
        pages: detailPages(
          [
            task.title,
            task.dueLabel ? translate('Due') + ' ' + task.dueLabel : translate('No due date'),
            task.completed ? translate('Completed') : '',
            task.notes,
          ].filter(Boolean),
        ),
      }))
      todo.notice = todo.children.length ? undefined : 'No tasks'
      status = ''
    } catch {
      if (version !== revision) return
      source = undefined
      events = []
      status = 'Calendar unavailable'
      todo.children = []
      todo.notice = status
    }
    prepareAgenda()
    repaint()
  }
  const panel = document.createElement('section')
  panel.className = 'lcd-calendar'
  const weekdays: HTMLElement[] = []
  for (const weekday of ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    const label = document.createElement('span')
    label.dataset.weekday = weekday
    label.textContent = translate(weekday)
    weekdays.push(label)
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
    todo,
    alarms,
    panel,
    prepareAgenda,
    load,
    open(now = new Date(), timeZone?: string) {
      const parts = Object.fromEntries(
        new Intl.DateTimeFormat(locale(), {
          timeZone,
          year: 'numeric',
          month: 'numeric',
          day: 'numeric',
        })
          .formatToParts(now)
          .map((p) => [p.type, Number(p.value)]),
      )
      selected = new Date(parts.year, parts.month - 1, parts.day, 12)
      today = dayKey(selected)
    },
    step(delta: number) {
      selected.setDate(selected.getDate() + delta)
    },
    get dateLabel() {
      return new Intl.DateTimeFormat(locale(), { dateStyle: 'full' }).format(selected)
    },
    render() {
      weekdays.forEach((weekday) => {
        weekday.textContent = translate(weekday.dataset.weekday!)
      })
      const year = selected.getFullYear()
      const monthIndex = selected.getMonth()
      const first = new Date(year, monthIndex, 1, 12)
      // The reference shows Sep 24–30 above Oct 1 when October starts on Sunday.
      const date = new Date(year, monthIndex, 1 - (first.getDay() || 7), 12)
      for (const cell of cells) {
        const inMonth = date.getMonth() === monthIndex
        cell.classList.toggle('outside', !inMonth)
        cell.classList.toggle('today', dayKey(date) === today)
        cell.classList.toggle('chosen', inMonth && date.getDate() === selected.getDate())
        cell.classList.toggle('has-events', eventsOn(date).length > 0)
        cell.textContent = String(date.getDate())
        date.setDate(date.getDate() + 1)
      }
      return new Intl.DateTimeFormat(locale(), { month: 'short', year: 'numeric' }).format(selected)
    },
  }
}

import ICAL from 'ical.js'

export interface AgendaEvent {
  title: string
  first: string
  last: string
  time: string
  order: string
  location: string
  notes: string
}

type Stamp = InstanceType<typeof ICAL.Time>

// Floating times and all-day dates retain their wall-clock fields. Zoned times
// are converted to the selected iPod timezone before assigning calendar days.
export function readCalendar(text: string, timeZone?: string, hour24 = false) {
  const calendar = new ICAL.Component(ICAL.parse(text))
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
  const clock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    hour: 'numeric',
    minute: '2-digit',
    hour12: !hour24,
  })
  function wallTime(time: Stamp) {
    if (time.isDate || time.zone === ICAL.Timezone.localTimezone)
      return Date.UTC(time.year, time.month - 1, time.day, time.hour, time.minute, time.second)
    const fields = Object.fromEntries(
      parts.formatToParts(time.toJSDate()).map((p) => [p.type, Number(p.value)]),
    )
    return Date.UTC(
      fields.year,
      fields.month - 1,
      fields.day,
      fields.hour,
      fields.minute,
      time.second,
    )
  }
  const events: AgendaEvent[] = calendar
    .getAllSubcomponents('vevent')
    .flatMap((component) => {
      if (
        !component.hasProperty('dtstart') ||
        component.getFirstPropertyValue('status') === 'CANCELLED'
      )
        return []
      const event = new ICAL.Event(component)
      const start = wallTime(event.startDate),
        end = wallTime(event.endDate)
      const iso = (value: number) => new Date(value).toISOString()
      const first = iso(start).slice(0, 10)
      const last = iso(Math.max(start, end - 1)).slice(0, 10)
      const time = event.startDate.isDate
        ? 'All Day'
        : clock.format(start) + (end > start ? ' – ' + clock.format(end) : '')
      return [
        {
          title: event.summary || 'Untitled Event',
          first,
          last,
          time,
          order: (event.startDate.isDate ? '0' : '1') + iso(start),
          location: event.location || '',
          notes: event.description || '',
        },
      ]
    })
    .sort((a, b) => a.order.localeCompare(b.order) || a.title.localeCompare(b.title))
  const date = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', dateStyle: 'long' })
  const tasks = calendar
    .getAllSubcomponents('vtodo')
    .flatMap((component) => {
      const status = component.getFirstPropertyValue('status')
      if (status === 'CANCELLED') return []
      const due = component.getFirstPropertyValue('due')
      const stamp = due instanceof ICAL.Time ? wallTime(due) : undefined
      const dueLabel =
        stamp !== undefined && due instanceof ICAL.Time
          ? date.format(stamp) + (due.isDate ? '' : ' ' + clock.format(stamp))
          : ''
      return [
        {
          title: String(component.getFirstPropertyValue('summary') || 'Untitled Task'),
          notes: String(component.getFirstPropertyValue('description') || ''),
          completed: status === 'COMPLETED' || component.hasProperty('completed'),
          dueLabel,
          sortTime: stamp ?? Infinity,
        },
      ]
    })
    .sort(
      (a, b) =>
        Number(a.completed) - Number(b.completed) ||
        a.sortTime - b.sortTime ||
        a.title.localeCompare(b.title),
    )
  return { events, tasks }
}

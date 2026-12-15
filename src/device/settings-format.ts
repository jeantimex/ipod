import type { Menu } from './display'

export function makeDateSettings(
  now: () => Date,
  zone: () => string,
  setOffset: (delta: number) => void,
): Menu {
  const fields = ['Year', 'Month', 'Day', 'Hour', 'Minute'] as const
  const format = () =>
    Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone: zone(),
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h23',
      })
        .formatToParts(now())
        .map((part) => [part.type, Number(part.value)]),
    )
  return {
    name: 'Set Date & Time',
    children: fields.map((name, i) => {
      const row: Menu = { name, value: () => String(format()[name.toLowerCase()]), children: [] }
      // Build the day list on entry so leap years and shorter months stay valid.
      row.prepare = () => {
        const f = format()
        const start = [1970, 1, 1, 0, 0][i]
        const end = [2099, 12, new Date(f.year, f.month, 0).getDate(), 23, 59][i]
        row.children = Array.from({ length: end - start + 1 }, (_, index) => {
          const n = index + start
          return {
            name: String(n),
            action() {
              const before = format(),
                after = { ...before, [name.toLowerCase()]: n }
              after.day = Math.min(after.day, new Date(after.year, after.month, 0).getDate())
              const instant = (v: Record<string, number>) =>
                Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute)
              setOffset(instant(after) - instant(before))
              return 'back'
            },
          }
        })
        row.initialIndex = () => Math.min(end - start, Math.max(0, f[name.toLowerCase()] - start))
      }
      return row
    }),
  }
}

// Classic edits the highlighted component with the wheel. Center advances to the next.
export function wheelEditor(row: Menu): Menu {
  const fields = row.children!
  let active = 0
  return {
    ...row,
    initialIndex: () => 0,
    prepare() {
      active = 0
    },
    editor: {
      current: () => active,
      advance: () => ++active === fields.length,
    },
    adjust(delta) {
      const field = fields[active]
      field.prepare!()
      const choices = field.children!
      const next = (field.initialIndex!() + delta) % choices.length
      choices.at(next)!.action!()
    },
  }
}

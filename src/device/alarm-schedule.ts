export const repeats = ['Every Day', 'Once', 'Weekdays', 'Weekends', 'Weekly'] as const
export type Repeat = (typeof repeats)[number]
export const alarmLabels = ['Alarm', 'Wake Up', 'Reminder', 'Meeting', 'Workout'] as const

// Inputs are ISO calendar dates in the alarm city's time zone, not UTC instants.
export function alarmDue(date: string, repeat: Repeat, day: string) {
  if (day < date) return false
  const weekday = new Date(day).getUTCDay()
  switch (repeat) {
    case 'Once':
      return day === date
    case 'Weekdays':
      return weekday > 0 && weekday < 6
    case 'Weekends':
      return weekday === 0 || weekday === 6
    case 'Weekly':
      return new Date(date).getUTCDay() === weekday
    case 'Every Day':
      return true
  }
}
export function calendarDay(now: Date, zone: string) {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

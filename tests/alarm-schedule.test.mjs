import { test } from 'node:test'
import assert from 'node:assert/strict'
import { alarmDue, calendarDay } from '../src/device/alarm-schedule.ts'

test('once and daily use the selected start date', () => {
  const start = '2026-12-14'
  assert.equal(alarmDue(start, 'Once', start), true)
  assert.equal(alarmDue(start, 'Once', '2026-12-15'), false)
  assert.equal(alarmDue(start, 'Every Day', '2026-12-13'), false)
  assert.equal(alarmDue(start, 'Every Day', '2026-12-15'), true)
})

test('weekly repeats on the original weekday across a year boundary', () => {
  const start = '2026-12-28'
  assert.equal(alarmDue(start, 'Weekly', '2026-12-21'), false)
  assert.equal(alarmDue(start, 'Weekly', '2027-01-04'), true)
  assert.equal(alarmDue(start, 'Weekly', '2027-01-05'), false)
})

test('weekday and weekend alarms respect the calendar day of the clock city', () => {
  const now = new Date('2026-12-14T01:00:00Z')
  const sunday = calendarDay(now, 'America/Los_Angeles')
  const monday = calendarDay(now, 'Asia/Tokyo')
  assert.equal(sunday, '2026-12-13')
  assert.equal(monday, '2026-12-14')
  assert.equal(alarmDue(sunday, 'Weekdays', sunday), false)
  assert.equal(alarmDue(sunday, 'Weekends', sunday), true)
  assert.equal(alarmDue(sunday, 'Weekdays', monday), true)
  assert.equal(alarmDue(sunday, 'Weekends', monday), false)
})

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { makeDateSettings, wheelEditor } from '../src/device/settings-format.ts'

function editor(iso, start, end) {
  let now = new Date(iso)
  const fields = makeDateSettings(
    () => now,
    () => 'UTC',
    (delta) => (now = new Date(now.getTime() + delta)),
  )
  const row = wheelEditor({ name: 'test', children: fields.children.slice(start, end) })
  row.prepare()
  return { row, date: () => now.toISOString() }
}

test('Center advances fields and leap days clamp to the selected year', () => {
  const { row, date } = editor('2024-02-29T09:11:00Z', 0, 3)
  row.adjust(1)
  assert.equal(date(), '2025-02-28T09:11:00.000Z')
  assert.equal(row.editor.advance(), false)
  row.adjust(1)
  assert.equal(row.editor.advance(), false)
  row.adjust(3)
  assert.equal(date(), '2025-03-31T09:11:00.000Z')
  assert.equal(row.editor.advance(), true)
  row.prepare()
  assert.equal(row.editor.current(), 0)
})

test('hour and minute wrap independently in either direction', () => {
  const { row, date } = editor('2026-07-01T00:00:00Z', 3, 5)
  row.adjust(-1)
  row.editor.advance()
  row.adjust(-1)
  assert.equal(date(), '2026-07-01T23:59:00.000Z')
  row.adjust(1)
  assert.equal(date(), '2026-07-01T23:00:00.000Z')
})

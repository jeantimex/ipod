import type { Menu } from './display'

export interface Contact {
  firstName: string
  lastName: string
  fields: { label: string; value: string }[]
}

function isContact(value: unknown): value is Contact {
  if (!value || typeof value !== 'object') return false
  const c = value as Partial<Contact>
  return (
    typeof c.firstName === 'string' &&
    typeof c.lastName === 'string' &&
    Boolean((c.firstName + c.lastName).trim()) &&
    Array.isArray(c.fields) &&
    c.fields.every((f) => f && typeof f.label === 'string' && typeof f.value === 'string')
  )
}

function nameOf(c: Contact, lastFirst: boolean) {
  return (lastFirst ? [c.lastName, c.firstName] : [c.firstName, c.lastName])
    .filter(Boolean)
    .join(lastFirst ? ', ' : ' ')
}

export function makeContacts() {
  const menu: Menu = { name: 'Contacts', children: [] }
  let records: Contact[] = []
  return {
    menu,
    async load() {
      const response = await fetch(import.meta.env.BASE_URL + 'contacts/library.json')
      if (!response.ok || response.headers.get('content-type')?.includes('text/html')) return
      const data: unknown = await response.json()
      if (!Array.isArray(data) || !data.every(isContact))
        throw new Error('Invalid contacts catalog')
      records = data
    },
    update(sortLastFirst: boolean, displayLastFirst: boolean) {
      menu.children = records
        .slice()
        .sort((a, b) => nameOf(a, sortLastFirst).localeCompare(nameOf(b, sortLastFirst)))
        .map((contact) => ({ name: nameOf(contact, displayLastFirst), contact }))
    },
  }
}

// A contact is a read-only page. Wheel steps reveal additional fields on longer cards.
export const fieldsPerScreen = 4
export function drawContact(list: HTMLElement, contact: Contact, first: number) {
  for (const field of contact.fields.slice(first, first + fieldsPerScreen)) {
    const row = document.createElement('li')
    row.className = 'lcd-contact-field'
    const label = document.createElement('small')
    label.textContent = field.label
    const value = document.createElement('span')
    value.textContent = field.value
    row.append(label, value)
    list.append(row)
  }
}

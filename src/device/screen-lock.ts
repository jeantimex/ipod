import { classic } from '../model'
import type { Menu } from './display'

type Mode = 'closed' | 'new' | 'old' | 'confirm' | 'unlock' | 'locked' | 'verify'
const titles = {
  closed: '',
  verify: 'Confirm Combination',
  locked: 'Screen Lock',
  new: 'Enter New Code',
  old: 'Enter Old Code',
  confirm: 'Screen Lock',
  unlock: 'Enter Code',
}
const key = 'ipod.screenLock'

export function makeScreenLock(
  repaint: () => void,
  translate: (text: string) => string = (text) => text,
) {
  let code = '',
    locked = false
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (typeof saved?.code === 'string' && /^\d{4}$/.test(saved.code)) {
      code = saved.code
      locked = saved.locked === true
    }
  } catch {
    /* Browser storage is optional. */
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({ code, locked }))
    } catch {
      /* Keep the simulated lock in memory. */
    }
  }
  const setup: Menu = { name: code ? 'Change Combination' : 'Set Combination', children: [] }
  const enable: Menu = { name: 'Turn Screen Lock On', children: [] }
  const menu: Menu = { name: 'Screen Lock', children: [setup, enable] }
  if (classic) {
    setup.name = 'Reset'
    enable.name = 'Lock'
    menu.children = [enable, setup]
    menu.initialIndex = () => 0
  }
  let candidate = ''
  let mode: Mode = locked ? (classic ? 'locked' : 'unlock') : 'closed'
  let prompt: { expected: string; done: (input: string) => void } | undefined
  let digits = [0, 0, 0, 0],
    cursor = 0,
    cancel = false,
    retryTimer: number | undefined
  function enter(next: Mode) {
    window.clearTimeout(retryTimer)
    retryTimer = undefined
    if (next !== 'verify') candidate = ''
    mode = next
    digits = next === 'confirm' ? code.split('').map(Number) : [0, 0, 0, 0]
    cursor = 0
    cancel = false
  }
  const panel = document.createElement('section')
  panel.className = 'lcd-lock'
  const ticks = Array.from(
    { length: 100 },
    (_, i) => `<path transform="rotate(${i * 3.6} 100 100)" d="M100 23v${i % 10 === 0 ? 14 : 7}"/>`,
  ).join('')
  panel.innerHTML = `
    <div class="lock-digits"><b></b><b></b><b></b><b></b></div>
    <svg class="lock-dial" viewBox="0 0 200 200" width="264" height="264" aria-hidden="true">
      <defs><linearGradient id="lock-steel" x2=".35" y2="1"><stop stop-color="#f1f2f1"/><stop offset=".48" stop-color="#bdbebf"/><stop offset="1" stop-color="#7e8082"/></linearGradient></defs>
      <circle cx="100" cy="101" r="98" fill="url(#lock-steel)" stroke="#707274" stroke-width="2"/>
      <circle cx="100" cy="100" r="78" fill="#222325" stroke="#777"/>
      <g class="lock-ticks" stroke="#e9e8e6" stroke-width="1.6">${ticks}</g>
      <circle cx="100" cy="100" r="41" fill="url(#lock-steel)" stroke="#555" stroke-width="2"/>
      <circle cx="100" cy="100" r="33" fill="url(#lock-steel)" stroke="#666" stroke-width="2"/>
    </svg>
    <div class="lock-options"><span></span><span></span></div>`
  const slots = Array.from(panel.querySelectorAll('b'))
  const options = panel.querySelector<HTMLElement>('.lock-options')!
  options.children[0].textContent = translate('Lock')
  options.children[1].textContent = translate('Cancel')
  const ticksGroup = panel.querySelector('.lock-ticks')!
  return {
    menu,
    panel,
    requestCode(expected: string, done: (input: string) => void) {
      prompt = { expected, done }
      enter(expected ? 'old' : 'new')
    },
    get active() {
      return mode !== 'closed'
    },
    open(item: Menu | undefined) {
      if (classic && item === menu && !code) enter('new')
      else if (classic && item === enable) {
        locked = true
        save()
        enter('locked')
      } else if (item === setup) enter(code ? 'old' : 'new')
      else if (item === enable) enter(code ? 'confirm' : 'new')
      else return false
      return true
    },
    turn(delta: number) {
      if (retryTimer !== undefined || mode === 'locked') return
      if (mode === 'confirm') cancel = delta > 0
      else digits[cursor] = (((digits[cursor] + delta) % 10) + 10) % 10
    },
    move(delta: number) {
      if (retryTimer === undefined && mode !== 'confirm' && mode !== 'locked')
        cursor = Math.max(0, Math.min(3, cursor + delta))
    },
    back() {
      if (!locked) {
        prompt = undefined
        enter('closed')
      }
    },
    select() {
      if (retryTimer !== undefined) return
      if (mode === 'locked') {
        enter('unlock')
        return
      }
      if (mode === 'confirm') {
        if (!cancel) {
          locked = true
          save()
        }
        enter(locked ? 'unlock' : 'closed')
        return
      }
      if (cursor < 3) {
        cursor++
        return
      }
      const input = digits.join('')
      if (prompt && (!prompt.expected || prompt.expected === input)) {
        const { done } = prompt
        prompt = undefined
        enter('closed')
        done(input)
      } else if (!prompt && classic && mode === 'new') {
        candidate = input
        enter('verify')
      } else if ((!prompt && mode === 'new') || (mode === 'verify' && candidate === input)) {
        code = input
        if (!classic) setup.name = 'Change Combination'
        save()
        enter('closed')
        if (classic) return 'configured'
      } else if (mode === 'verify' || prompt || input !== code) {
        const retryMode = mode
        retryTimer = window.setTimeout(() => {
          enter(retryMode)
          repaint()
        }, 550)
      } else if (mode === 'old') enter('new')
      else {
        locked = false
        save()
        enter('closed')
      }
    },
    render() {
      options.children[0].textContent = translate('Lock')
      options.children[1].textContent = translate('Cancel')
      slots.forEach((slot, i) => {
        slot.textContent = String(digits[i])
        slot.classList.toggle('active', mode !== 'confirm' && cursor === i)
      })
      panel.classList.toggle('incorrect', retryTimer !== undefined)
      options.hidden = mode !== 'confirm'
      options.children[0].classList.toggle('active', !cancel)
      options.children[1].classList.toggle('active', cancel)
      ticksGroup.setAttribute('transform', `rotate(${digits[cursor] * 36} 100 100)`)
      return translate(titles[mode])
    },
    get display() {
      return {
        digits,
        cursor,
        mode,
        cancel,
        incorrect: retryTimer !== undefined,
        message: translate(titles[mode]),
      }
    },
    get announcement() {
      if (retryTimer !== undefined) return translate('Incorrect combination')
      if (mode === 'locked') return translate('Screen Lock')
      if (mode === 'confirm') return translate(cancel ? 'Cancel' : 'Lock')
      return `${translate(titles[mode])}, ${translate('Digit')} ${cursor + 1} ${translate('of 4')}, ${digits[cursor]}`
    },
  }
}

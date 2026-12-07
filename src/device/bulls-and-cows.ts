import { makeArcadeScreen } from './arcade-screen'

const digits = [...'0123456789']
const visibleRows = 5

export function makeBullsAndCows(onPaint: () => void) {
  const { ctx, texture } = makeArcadeScreen()
  const attempts: { code: string; score: string }[] = []
  let secret = '',
    draft = '0',
    browsing = false,
    first = 0,
    remainder = 0
  function newRound() {
    const pool = digits.slice()
    secret = ''
    while (secret.length < 4) secret += pool.splice(Math.floor(Math.random() * pool.length), 1)[0]
    attempts.length = 0
    draft = '0'
    browsing = false
    first = remainder = 0
  }
  function won() {
    return attempts.at(-1)?.score === '4A0B'
  }
  function text(value: string, x: number, y: number, size: number, color: string, bold = false) {
    ctx.font = (bold ? '600 ' : '') + size + 'px "Source Sans 3", sans-serif'
    ctx.fillStyle = color
    ctx.fillText(value, x, y)
  }
  function draw() {
    const ink = '#273846',
      muted = '#566a7a'
    ctx.fillStyle = '#f5f7f9'
    ctx.fillRect(0, 0, 320, 240)
    const header = ctx.createLinearGradient(0, 0, 0, 22)
    header.addColorStop(0, '#fbfdff')
    header.addColorStop(1, '#adbcc9')
    ctx.fillStyle = header
    ctx.fillRect(0, 0, 320, 22)
    ctx.textAlign = 'center'
    text(browsing ? 'Guess History' : '1A2B', 160, 17, 17, ink, true)
    ctx.textAlign = 'left'
    text('Guess', 12, 42, 14, muted, true)
    ctx.textAlign = 'right'
    text('Result', 306, 42, 14, muted, true)
    const rows = attempts.slice(first, first + visibleRows)
    if (!rows.length) {
      ctx.textAlign = 'center'
      text('Guess four different digits.', 160, 97, 17, ink)
      text('A: right position   B: other position', 160, 120, 15, muted)
    }
    rows.forEach((attempt, i) => {
      const y = 47 + i * 23
      ctx.fillStyle = i % 2 ? '#f4f6f9' : '#e5ecf2'
      ctx.fillRect(0, y, 320, 23)
      ctx.textAlign = 'left'
      text(String(first + i + 1), 12, y + 17, 14, muted)
      text(attempt.code.split('').join('  '), 51, y + 18, 18, ink, true)
      ctx.textAlign = 'right'
      text(attempt.score, 306, y + 18, 18, ink, true)
    })
    ctx.textAlign = 'center'
    if (browsing) {
      text(
        rows.length
          ? first + 1 + '–' + (first + rows.length) + ' of ' + attempts.length
          : 'No guesses yet',
        160,
        191,
        16,
        ink,
      )
      text('Turn to scroll · Center to return', 160, 222, 15, muted)
    } else if (won()) {
      text('Code cracked in ' + attempts.length + '!', 160, 191, 20, ink, true)
      text('Center: new game · Play: history', 160, 222, 15, muted)
    } else {
      for (let i = 0; i < 4; i++) {
        const x = 84 + i * 39,
          selected = i === draft.length - 1
        ctx.fillStyle = selected ? '#337ccc' : '#e0e7ee'
        ctx.fillRect(x, 168, 35, 36)
        text(draft[i] ?? '–', x + 17.5, 194, 23, selected ? '#fff' : ink, true)
      }
      text(
        (draft.length === 4 ? 'Center: submit' : 'Center: next digit') + ' · Play: history',
        160,
        228,
        15,
        muted,
      )
    }
    texture.needsUpdate = true
    onPaint()
  }
  function showLatest() {
    first = Math.max(0, attempts.length - visibleRows)
  }
  function toggleHistory() {
    browsing = !browsing
    remainder = 0
    showLatest()
    draw()
  }
  function move(delta: number) {
    remainder += delta
    const steps = Math.trunc(remainder / 0.2)
    if (!steps) return
    remainder -= steps * 0.2
    if (browsing)
      first = Math.max(0, Math.min(Math.max(0, attempts.length - visibleRows), first + steps))
    else if (!won()) {
      const prefix = draft.slice(0, -1)
      const choices = digits.filter((d) => !prefix.includes(d))
      const index = choices.indexOf(draft.slice(-1))
      draft =
        prefix + choices[(((index + steps) % choices.length) + choices.length) % choices.length]
    }
    draw()
  }
  function press() {
    if (browsing) return toggleHistory()
    if (won()) newRound()
    else if (draft.length < 4) draft += digits.find((d) => !draft.includes(d))!
    else {
      const exact = [...draft].filter((d, i) => secret[i] === d).length
      const matches = [...draft].filter((d) => secret.includes(d)).length
      attempts.push({ code: draft, score: exact + 'A' + (matches - exact) + 'B' })
      draft = '0'
      showLatest()
    }
    draw()
  }
  newRound()
  return {
    texture,
    hint: 'Turn to change a digit. Center confirms. Play/Pause opens guess history.',
    open() {
      remainder = 0
      draw()
    },
    close() {
      browsing = false
      showLatest()
    },
    move,
    press,
    pause: toggleHistory,
    back() {
      if (browsing) toggleHistory()
      else if (!won() && draft.length > 1) {
        draft = draft.slice(0, -1)
        draw()
      } else return false
      return true
    },
  }
}

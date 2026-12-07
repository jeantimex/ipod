import { makeArcadeScreen } from './arcade-screen'
import { dealSolitaire, type Card, type Pick } from './klondike'
import courtUrl from '../assets/solitaire-courts.png'

const suits = ['♣', '♠', '♥', '♦']
const ranks = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const w = 40,
  h = 61
const patterns = [
  [],
  [[0, 0]],
  [
    [0, -1],
    [0, 1],
  ],
  [
    [0, -1],
    [0, 0],
    [0, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
]
function pips(rank: number): number[][] {
  if (rank <= 4) return patterns[rank]
  if (rank === 5) return [...patterns[4], [0, 0]]
  const sides = [-1, 1].flatMap((x) =>
    (rank >= 9 ? [-1, -0.34, 0.34, 1] : [-1, 0, 1]).map((y) => [x, y]),
  )
  if (rank === 7 || rank === 8 || rank === 10) sides.push([0, -0.55])
  if (rank === 8 || rank === 10) sides.push([0, 0.55])
  if (rank === 9) sides.push([0, 0])
  return sides
}

export function makeSolitaire(onPaint: () => void) {
  const { ctx, texture } = makeArcadeScreen()
  const court = new Image()
  // Each 72 ? 88 portrait occupies exactly one cell at the LCD texture resolution.
  court.src = courtUrl
  const green = ctx.createLinearGradient(0, 24, 320, 240)
  green.addColorStop(0, '#56a149')
  green.addColorStop(0.55, '#398b41')
  green.addColorStop(1, '#27773e')
  const chrome = ctx.createLinearGradient(0, 0, 0, 24)
  chrome.addColorStop(0, '#f7f8fd')
  chrome.addColorStop(1, '#b6c3da')
  const hand = new Path2D(
    'M9 23 Q8 20 6 17 L2 12 Q1 10 3 9 Q4 9 5 10 L9 14 L6 5 Q6 3 8 3 Q9 3 9.5 5 L12 11 L10.5 2.5 Q10.5 0.5 12 0.5 Q13.5 0.5 14 2.5 L15.5 10 L15.5 2 Q15.5 0 17 0 Q18.5 0 18.5 2 L18.5 11 L20 5 Q20.5 3.5 22 4 Q23 4.5 22.5 6.5 L21.5 15 Q21 19 18 23 Z',
  )
  let board = dealSolitaire(),
    active = false,
    dialog = false,
    restart = false
  let cursor: Pick = { pile: 0, index: board.piles[0].length - 1 },
    held: Pick | undefined,
    remainder = 0
  function paintCard(c: Card, x: number, y: number) {
    ctx.fillStyle = '#294635'
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, 3.5)
    ctx.fill()
    // The two-tone paper follows each card, including cards fanned out in a pile.
    const paper = ctx.createLinearGradient(x, y, x + w, y + h * 0.7)
    paper.addColorStop(0, '#f5f7fc')
    paper.addColorStop(0.42, '#f3f5fa')
    paper.addColorStop(0.46, '#e6e9f0')
    paper.addColorStop(1, '#e2e5ec')
    ctx.fillStyle = paper
    ctx.beginPath()
    ctx.roundRect(x + 0.8, y + 0.4, w - 1.6, h - 1.6, 2.8)
    ctx.fill()
    if (!c.up) {
      ctx.fillStyle = '#3070c6'
      ctx.fillRect(x + 4, y + 3, w - 8, h - 7)
      // Keep the stock's diagonal pattern inside the printed blue panel.
      ctx.save()
      ctx.beginPath()
      ctx.rect(x + 4, y + 3, w - 8, h - 7)
      ctx.clip()
      ctx.strokeStyle = '#92b5ec'
      ctx.lineWidth = 0.6
      for (let i = 0; i < w - 8 + h - 7; i += 4) {
        ctx.beginPath()
        ctx.moveTo(x + 4 + Math.max(0, i - (h - 7)), y + 3 + Math.min(i, h - 7))
        ctx.lineTo(x + 4 + Math.min(i, w - 8), y + 3 + Math.max(0, i - (w - 8)))
        ctx.stroke()
      }
      ctx.restore()
      ctx.fillStyle = '#3977c6'
      ctx.fillRect(x + 10, y + 10, 20, 39)
      ctx.strokeStyle = '#a0c1ed'
      ctx.strokeRect(x + 9, y + 9, 22, 41)
      ctx.fillStyle = '#c5d9fb'
      ctx.beginPath()
      ctx.moveTo(x + 20, y + 24)
      ctx.bezierCurveTo(x + 8, y + 18, x + 12, y + 39, x + 19, y + 38)
      ctx.bezierCurveTo(x + 22, y + 36, x + 25, y + 40, x + 28, y + 32)
      ctx.bezierCurveTo(x + 24, y + 31, x + 24, y + 27, x + 28, y + 25)
      ctx.quadraticCurveTo(x + 25, y + 20, x + 20, y + 24)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(x + 22, y + 21, 3, 1.4, -0.8, 0, Math.PI * 2)
      ctx.fill()
      return
    }
    ctx.fillStyle = c.suit >= 2 ? '#be3634' : '#192435'
    ctx.font = 'bold 11.5px Arial'
    ctx.textAlign = 'left'
    ctx.fillText(ranks[c.rank] + suits[c.suit], x + 2, y + 11)
    ctx.textAlign = 'center'
    if (c.rank > 10) {
      if (court.naturalWidth) {
        ctx.drawImage(court, (c.rank - 11) * 72, 0, 72, 88, x + 2, y + 14, 36, 44)
        ctx.strokeStyle = '#bcc3ce'
        ctx.lineWidth = 0.5
        ctx.strokeRect(x + 1.75, y + 13.75, 36.5, 44.5)
      }
    } else {
      ctx.font = (c.rank === 1 ? '31' : c.rank >= 9 ? '14' : '15') + 'px Georgia, serif'
      for (const [dx, dy] of pips(Math.min(c.rank, 10)))
        ctx.fillText(suits[c.suit], x + 20 + dx * 10, y + 40 + dy * 17)
    }
  }
  const xAt = (pile: number) =>
    pile < 2 ? 4 + pile * 46 : pile < 6 ? 4 + (pile + 1) * 45 : 4 + (pile - 6) * 45
  function positions(): Pick[] {
    return board.piles.flatMap((cards, pile) => {
      if (held || pile < 6 || !cards.length) return [{ pile, index: Math.max(0, cards.length - 1) }]
      return cards.flatMap((c, index) => (c.up ? [{ pile, index }] : []))
    })
  }
  function draw() {
    if (!active) return
    ctx.fillStyle = green
    ctx.fillRect(0, 0, 320, 240)
    ctx.fillStyle = chrome
    ctx.fillRect(0, 0, 320, 24)
    ctx.fillStyle = '#283549'
    ctx.font = '600 17px "Source Sans 3", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('Solitaire', 160, 18)
    ctx.fillStyle = '#738193'
    ctx.fillRect(289, 6, 22, 10)
    ctx.fillRect(311, 9, 2, 4)
    ctx.fillStyle = '#8ec461'
    ctx.fillRect(291, 7, 16, 7)
    let handX = xAt(cursor.pile) + 10,
      handY = 40
    board.piles.forEach((cards, pile) => {
      const x = xAt(pile),
        y = pile < 6 ? 26 : 90
      const visible = held?.pile === pile ? cards.slice(0, held.index) : cards
      if (!visible.length) {
        ctx.beginPath()
        ctx.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, 2.5)
        ctx.fillStyle = 'rgba(14,65,33,.30)'
        ctx.fill()
        const bevel = ctx.createLinearGradient(x, y, x + w, y + h)
        bevel.addColorStop(0, 'rgba(12,49,25,.55)')
        bevel.addColorStop(0.5, 'rgba(33,90,46,.18)')
        bevel.addColorStop(1, 'rgba(176,223,153,.65)')
        ctx.strokeStyle = bevel
        ctx.lineWidth = 1
        ctx.stroke()
      }
      const from =
        pile === 1
          ? Math.max(0, visible.length - 3)
          : pile < 6
            ? Math.max(0, visible.length - 1)
            : 0
      const offsets = visible.map((c) => (c.up ? 14 : 4))
      const total = offsets.slice(0, -1).reduce((a, b) => a + b, 0)
      const scale = Math.min(1, (238 - y - h) / Math.max(1, total))
      let cy = y
      for (let i = from; i < visible.length; i++) {
        const cx = x + (pile === 1 ? (i - from) * 19 : 0)
        paintCard(visible[i], cx, cy)
        if (cursor.pile === pile && (held || i === cursor.index)) {
          handX = cx + 8
          handY = cy + (i === visible.length - 1 ? 18 : 2)
        }
        if (pile >= 6) cy += offsets[i] * scale
      }
      if (cursor.pile === pile && !visible.length) handY = y + 17
    })
    if (held) paintCard(board.piles[held.pile][held.index], 140, 178)
    ctx.save()
    ctx.translate(handX, handY)
    ctx.fillStyle = '#e7edfa'
    ctx.strokeStyle = '#2d405b'
    ctx.lineWidth = 0.9
    ctx.fill(hand)
    ctx.stroke(hand)
    ctx.restore()
    if (dialog || board.won) {
      ctx.fillStyle = '#edf1f7'
      ctx.fillRect(90, 90, 140, 64)
      ctx.textAlign = 'center'
      ctx.fillStyle = '#233247'
      ctx.font = 'bold 14px Arial'
      ctx.fillText(board.won ? 'You won!' : 'Solitaire', 160, 109)
      ctx.font = '13px Arial'
      ctx.fillText(
        board.won
          ? 'Center to deal again'
          : restart
            ? 'Resume  › New Deal'
            : '› Resume    New Deal',
        160,
        136,
      )
    }
    texture.needsUpdate = true
    onPaint()
  }
  court.onload = draw
  function reset() {
    board = dealSolitaire()
    cursor = { pile: 0, index: board.piles[0].length - 1 }
    held = undefined
    dialog = restart = false
    remainder = 0
  }
  return {
    texture,
    hint: 'Turn to select a card. Center picks up or places it. Play/Pause opens game options.',
    open() {
      active = true
      remainder = 0
      draw()
    },
    close() {
      active = false
      dialog = false
    },
    pause() {
      dialog = !dialog
      restart = false
      draw()
    },
    move(delta: number) {
      remainder += delta
      const steps = Math.trunc(remainder / 0.2)
      if (!steps) return
      remainder -= steps * 0.2
      if (dialog) {
        restart = steps > 0
        draw()
        return
      }
      const slots = positions(),
        idx = slots.findIndex((p) => p.pile === cursor.pile && (held || p.index === cursor.index))
      cursor = slots[(((Math.max(0, idx) + steps) % slots.length) + slots.length) % slots.length]
      draw()
    },
    press() {
      if (board.won || (dialog && restart)) {
        reset()
        draw()
        return
      }
      if (dialog) {
        dialog = false
        draw()
        return
      }
      if (held) {
        if (cursor.pile !== held.pile && !board.move(held, cursor.pile)) return
        held = undefined
        cursor.index = Math.max(0, board.piles[cursor.pile].length - 1)
      } else if (cursor.pile === 0) {
        board.draw()
        cursor.index = Math.max(0, board.piles[0].length - 1)
      } else {
        const dest = board.destinations(cursor)
        if (!dest.length) return
        held = { ...cursor }
        cursor = { pile: dest[0], index: Math.max(0, board.piles[dest[0]].length - 1) }
      }
      draw()
    },
  }
}

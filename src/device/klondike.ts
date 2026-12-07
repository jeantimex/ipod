export interface Card {
  rank: number
  suit: number
  up: boolean
}
export interface Pick {
  pile: number
  index: number
}
export const firstFoundation = 2,
  firstColumn = 6
const red = (card: Card) => card.suit >= 2

// Piles are ordered exactly as the wheel visits them: stock, waste, foundations, tableau.
export function dealSolitaire() {
  const piles = Array.from({ length: 13 }, () => [] as Card[])
  const stock = piles[0]
  for (let suit = 0; suit < 4; suit++)
    for (let rank = 1; rank <= 13; rank++) stock.push({ rank, suit, up: false })
  for (let i = stock.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[stock[i], stock[j]] = [stock[j], stock[i]]
  }
  for (let row = 0; row < 7; row++)
    for (let col = row; col < 7; col++) {
      const card = stock.pop()!
      card.up = row === col
      piles[firstColumn + col].push(card)
    }
  function fits(pick: Pick, to: number) {
    const from = piles[pick.pile],
      card = from[pick.index],
      top = piles[to].at(-1)
    if (!card?.up || to < firstFoundation || to === pick.pile) return false
    if (pick.pile < firstColumn && pick.index !== from.length - 1) return false
    if (to < firstColumn)
      return (
        pick.index === from.length - 1 &&
        (top ? top.suit === card.suit && top.rank + 1 === card.rank : card.rank === 1)
      )
    return top ? red(top) !== red(card) && top.rank === card.rank + 1 : card.rank === 13
  }
  function destinations(pick: Pick) {
    return piles.flatMap((_, i) => (fits(pick, i) ? [i] : []))
  }
  return {
    piles,
    destinations,
    draw() {
      if (!stock.length) {
        while (piles[1].length) {
          const c = piles[1].pop()!
          c.up = false
          stock.push(c)
        }
        return
      }
      for (let i = 0; i < 3 && stock.length; i++) {
        const c = stock.pop()!
        c.up = true
        piles[1].push(c)
      }
    },
    move(pick: Pick, to: number) {
      if (!fits(pick, to)) return false
      piles[to].push(...piles[pick.pile].splice(pick.index))
      const exposed = piles[pick.pile].at(-1)
      if (exposed && pick.pile >= firstColumn) exposed.up = true
      return true
    },
    get won() {
      return piles.slice(firstFoundation, firstColumn).every((p) => p.length === 13)
    },
  }
}

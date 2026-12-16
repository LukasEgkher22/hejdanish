// The fixed gap sentences and questions of a unit as a deck of cards: every card is in there twice,
// and a right answer takes one copy out. An empty deck is filled up again. Kept in this browser only.

import { shuffled } from './random'
import { load, saveQuietly } from './storage'

const KEY = 'deck'
const COPIES = 2

interface Card {
  asked: number
  right: number
}

type Deck = Record<string, Card>

/** Draws different cards; the ones asked least often come first, so none returns before the others had a turn. */
export function drawCards<T>(items: readonly T[], keyOf: (item: T) => string, count: number): T[] {
  const deck = load<Deck>(KEY, {})
  const asked = (item: T) => deck[keyOf(item)]?.asked ?? 0
  const inDeck = (item: T) => (deck[keyOf(item)]?.right ?? 0) < COPIES
  const drawn = shuffled(items.filter(inDeck)).sort((a, b) => asked(a) - asked(b)).slice(0, count)
  if (drawn.length >= Math.min(count, items.length)) return drawn

  // The deck ran out: put the finished cards back in and draw the rest from them.
  const finished = items.filter((item) => !inDeck(item))
  for (const item of finished) delete deck[keyOf(item)]
  saveQuietly(KEY, deck)
  return [...drawn, ...shuffled(finished).slice(0, count - drawn.length)]
}

/** Records an answer: right takes one copy out of the deck, wrong leaves it in. */
export function answerCard(key: string, right: boolean): void {
  const deck = load<Deck>(KEY, {})
  const card = deck[key] ?? { asked: 0, right: 0 }
  saveQuietly(KEY, { ...deck, [key]: { asked: card.asked + 1, right: card.right + (right ? 1 : 0) } })
}

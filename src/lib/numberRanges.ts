// The number ranges of the numbers trainer, and the "Mix" that goes through all of them.
// Shared by the trainer and the race, so both draw numbers the same way.

import { cardinalItem, ordinalItem, randomInt, type NumberItem } from './numberExercises'

export type Kind = 'cardinal' | 'year' | 'ordinal'

export interface Range {
  label: string
  min: number
  max: number
  kind: Kind
}

export const RANGES: Range[] = [
  { label: '0–20', min: 0, max: 20, kind: 'cardinal' },
  { label: '0–100', min: 0, max: 100, kind: 'cardinal' },
  { label: '0–1000', min: 0, max: 1000, kind: 'cardinal' },
  { label: '0–9999', min: 0, max: 9999, kind: 'cardinal' },
  { label: 'Years', min: 1900, max: 2100, kind: 'year' },
  { label: '1st–31st', min: 1, max: 31, kind: 'ordinal' },
]

/**
 * "Mix" goes through every kind of number in a shuffled order (0–20 is left out: 0–100 covers it),
 * so ordinals, years and big numbers all come up regularly instead of by chance.
 */
const MIX = RANGES.filter((r) => r.label !== '0–20')

function shuffledMix(): Range[] {
  return [...MIX].sort(() => Math.random() - 0.5)
}

export function makeItem(n: number, kind: Kind): NumberItem {
  return kind === 'ordinal' ? ordinalItem(n) : cardinalItem(n, kind === 'year')
}

/**
 * Returns a function that draws the next number from one range, or from the Mix when range is
 * undefined, without repeating any of the last few numbers.
 */
export function numberDrawer(range?: Range): () => NumberItem {
  let queue: Range[] = []
  let recent: string[] = []
  // Remember up to 8 numbers, but at most half the range, so small ranges still work.
  const memory = range ? Math.min(8, Math.floor((range.max - range.min + 1) / 2)) : 8
  return () => {
    let from = range
    if (!from) {
      if (queue.length === 0) queue = shuffledMix()
      from = queue.shift()!
    }
    const draw = () => makeItem(randomInt(from.min, from.max), from.kind)
    let next = draw()
    while (recent.slice(-memory).includes(next.display)) next = draw()
    recent = [...recent, next.display].slice(-8)
    return next
  }
}

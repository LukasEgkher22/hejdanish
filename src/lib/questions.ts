// Picks Danish questions for a session: a mix of a unit's written questions and generated ones.

import type { Unit } from '../data/types'
import { CONTENT } from './content'
import type { GeneratedCloze, StoryQuestion } from './content/types'
import { drawCards } from './deck'
import { pick, shuffled } from './random'

/** A written question carries its key in the deck; a generated one is new every time. */
export type SessionQuestion = StoryQuestion & { deckKey?: string }

export function deckKey(unit: Unit, text: string): string {
  return `${unit.id}|${text}`
}

/** `count` questions for a unit, without duplicates. */
export function unitQuestions(unit: Unit, count: number): SessionQuestion[] {
  const generators = CONTENT[unit.id]?.questions ?? []
  const pool: SessionQuestion[] = drawCards(unit.questions, (q) => deckKey(unit, q.q), count).map((q) => ({
    ...q,
    deckKey: deckKey(unit, q.q),
  }))
  const chosen: SessionQuestion[] = []
  const seen = new Set<string>()
  let attempts = 0
  while (chosen.length < count && attempts++ < 50) {
    const useGenerated = generators.length > 0 && (pool.length === 0 || Math.random() < 0.6)
    let q: SessionQuestion | undefined
    if (useGenerated) q = pick(generators)()
    else if (pool.length > 0) q = pool.shift()
    if (!q) break
    if (seen.has(q.q)) continue
    seen.add(q.q)
    chosen.push(q)
  }
  return chosen
}

/** `count` structure drills for a unit, from different patterns where possible, without duplicates. */
export function unitDrills(unit: Unit, count: number): GeneratedCloze[] {
  const makers = CONTENT[unit.id]?.drills ?? []
  const drills: GeneratedCloze[] = []
  let attempts = 0
  while (drills.length < count && makers.length > 0 && attempts++ < 50) {
    for (const make of shuffled(makers)) {
      if (drills.length === count) break
      const drill = make()
      if (!drills.some((d) => d.text === drill.text && d.answers[0] === drill.answers[0])) drills.push(drill)
    }
  }
  return drills
}

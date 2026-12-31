// Learning new words: each word fades out while you type it. First you copy it, then you fill in
// more and more missing letters, then you write it from memory. The words of a round take turns.
// First every word of the unit is learned once; after that only tricky words come back.

import { wordId } from '../data/units'
import type { Unit, Word } from '../data/types'
import type { CheckResult } from './check'
import { expectedDanish } from './exercises'
import { errorRate, isWordSeen, wordCategory } from './words'

/** New words per round. */
export const ROUND_SIZE = 5

export const STAGES = ['copy', 'gaps', 'firstLetters', 'memory'] as const
export type Stage = (typeof STAGES)[number]

export interface LearnItem {
  id: string
  word: Word
  stage: Stage
  /** Mistakes when writing the word from memory; decides how soon it comes back in Review. */
  slips: number
  /** The slips that were really wrong, not just a typo or a missing en/et. */
  misses: number
}

export interface LearnCounts {
  total: number
  /** Never answered, in any unit. */
  fresh: number
  /** Wrong more than half of the time. */
  tricky: number
}

// Marks set by hand count first: a word marked as known once or well known is not new any more,
// and a word marked tricky comes back with the tricky ones.
const isFresh = (word: Word) => wordCategory(word) === 'new'
const isTricky = (word: Word) => wordCategory(word) === 'tricky'

export function learnCounts(unit: Unit): LearnCounts {
  return {
    total: unit.words.length,
    fresh: unit.words.filter(isFresh).length,
    tricky: unit.words.filter(isTricky).length,
  }
}

/**
 * The next words to learn: new ones in the unit's order. Once there are none left, the tricky ones,
 * worst first; you have seen those before, so they start with gaps.
 */
export function startRound(unit: Unit): LearnItem[] {
  const fresh = unit.words.filter(isFresh)
  const words = fresh.length > 0 ? fresh : unit.words.filter(isTricky).sort((a, b) => errorRate(b) - errorRate(a))
  // Words you have answered before start with gaps; a word marked tricky before any answer starts with copying.
  const stageOf = (word: Word): Stage => (isWordSeen(word) ? 'gaps' : 'copy')
  return words.slice(0, ROUND_SIZE).map((word) => ({ id: wordId(unit.id, word.da), word, stage: stageOf(word), slips: 0, misses: 0 }))
}

/**
 * The queue after answering its first word. Right: the word moves on a stage and waits until the
 * others had their turn; after "memory" it is done and leaves the queue. Wrong: it goes back one
 * stage and returns after two other words. A small slip (almost): it returns at the same stage.
 */
export function afterAnswer(queue: LearnItem[], verdict: 'correct' | 'almost' | 'wrong'): LearnItem[] {
  const [item, ...rest] = queue
  const at = STAGES.indexOf(item.stage)
  if (verdict === 'correct') {
    return item.stage === 'memory' ? rest : [...rest, { ...item, stage: STAGES[at + 1] }]
  }
  const back: LearnItem = {
    ...item,
    stage: verdict === 'wrong' ? STAGES[Math.max(0, at - 1)] : item.stage,
    slips: item.slips + (item.stage === 'memory' ? 1 : 0),
    misses: item.misses + (item.stage === 'memory' && verdict === 'wrong' ? 1 : 0),
  }
  return [...rest.slice(0, 2), back, ...rest.slice(2)]
}

/** How far the round is, from 0 to 1. */
export function roundProgress(queue: LearnItem[], size: number): number {
  const left = queue.reduce((sum, item) => sum + STAGES.length - STAGES.indexOf(item.stage), 0)
  return size === 0 ? 1 : 1 - left / (size * STAGES.length)
}

const LETTER = /\p{L}/u
const VOWEL = /[aeiouyæøåé]/i

/**
 * The word as shown at a stage, with _ for each hidden letter; null when nothing is shown.
 * gaps: the vowels are missing (the article stays). firstLetters: only first letters are left, so
 * en/et has to be remembered too. The "at" of a verb always stays.
 */
export function maskedWord(word: Word, stage: Stage): string | null {
  const full = expectedDanish(word)
  if (stage === 'copy') return full
  if (stage === 'memory') return null
  return full
    .split(' ')
    .map((part, i) => {
      if (i === 0 && (part === 'at' || (word.gender && stage === 'gaps'))) return part
      const letters = [...part]
      if (stage === 'gaps') {
        const gaps = letters.map((c) => (VOWEL.test(c) ? '_' : c)).join('')
        if (gaps !== part) return gaps
      }
      const first = letters.findIndex((c) => LETTER.test(c))
      const alone = letters.filter((c) => LETTER.test(c)).length === 1
      return letters.map((c, j) => (LETTER.test(c) && (j !== first || alone) ? '_' : c)).join('')
    })
    .join(' ')
}

/** The hint button: the first letters and the number of letters, "e_ __ ____" for "en ny bil". */
export function letterHint(word: Word): string {
  return maskedWord(word, 'firstLetters')!
}

/**
 * A right answer after a hint isn't from memory, so it is graded as wrong and the word comes back
 * soon. Typing it still helps more than only reading the answer.
 */
export function afterHint(result: CheckResult, hinted: boolean): CheckResult {
  if (!hinted || result.verdict === 'wrong') return result
  return { ...result, verdict: 'wrong', withHint: true, hint: 'It counts as not known yet, so the word comes back soon.' }
}

/**
 * A hint for writing from memory when the English alone isn't enough, because another word in the
 * unit has the same meaning (du and I are both "you").
 */
export function memoryHint(unit: Unit, word: Word): string | undefined {
  const twins = unit.words.filter((w) => w.en === word.en && w.da !== word.da)
  return twins.length > 0 ? `not: ${twins.map((w) => w.da).join(', ')}` : undefined
}

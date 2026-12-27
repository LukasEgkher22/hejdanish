import type { Word } from '../data/types'
import { UNITS, wordId } from '../data/units'
import { getMark, wordKey, type Mark } from './marks'
import { answerHistory, isLearned, isSeen } from './srs'

export interface WordEntry {
  id: string
  word: Word
}

/** Every word of every unit, with its spaced-repetition id. */
export function allWords(): WordEntry[] {
  return UNITS.flatMap((u) => u.words.map((w) => ({ id: wordId(u.id, w.da), word: w })))
}

// The same word can be in several units (en by: P1, P6 and the nouns). Each has its own card, but
// knowing the word in one unit counts everywhere.

const key = wordKey

const IDS = new Map<string, string[]>()
for (const { id, word } of allWords()) IDS.set(key(word), [...(IDS.get(key(word)) ?? []), id])

/** The word's ids in all units that have it. */
export function idsOf(word: Word): string[] {
  return IDS.get(key(word)) ?? []
}

/** Answered at least once, in any unit. */
export function isWordSeen(word: Word): boolean {
  return idsOf(word).some(isSeen)
}

/** Learned in any unit, or marked as well known. A different mark overrules the answers. */
export function isWordLearned(word: Word): boolean {
  const mark = getMark(word)
  return mark ? mark === 'known' : idsOf(word).some(isLearned)
}

/** Share of wrong answers among the word's latest ones, from 0 to 1 (0 without answers). */
export function errorRate(word: Word): number {
  const answers = idsOf(word).map(answerHistory).join('')
  return answers ? [...answers].filter((a) => a === '0').length / answers.length : 0
}

/** Where a word stands: new, known once, tricky or well known. */
export type Category = 'new' | Mark

/** What the answers say: never answered, wrong more than half of the time, learned, or in between. */
export function autoCategory(word: Word): Category {
  if (!isWordSeen(word)) return 'new'
  if (errorRate(word) > 0.5) return 'tricky'
  if (idsOf(word).some(isLearned)) return 'known'
  return 'once'
}

/** The learner's own mark if there is one, otherwise what the answers say. */
export function wordCategory(word: Word): Category {
  return getMark(word) ?? autoCategory(word)
}

/** Marked as well known by hand: the word stays out of new words, practice and reviews. */
export function isMarkedKnown(word: Word): boolean {
  return getMark(word) === 'known'
}

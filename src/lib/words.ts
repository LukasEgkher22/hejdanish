import type { Word } from '../data/types'
import { UNITS, wordId } from '../data/units'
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

const key = (word: Word) => `${word.gender ?? ''} ${word.da}${word.homonym ? ` = ${word.en}` : ''}`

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

/** Learned in any unit. */
export function isWordLearned(word: Word): boolean {
  return idsOf(word).some(isLearned)
}

/** Share of wrong answers among the word's latest ones, from 0 to 1 (0 without answers). */
export function errorRate(word: Word): number {
  const answers = idsOf(word).map(answerHistory).join('')
  return answers ? [...answers].filter((a) => a === '0').length / answers.length : 0
}

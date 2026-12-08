import type { Word } from '../data/types'
import { UNITS, wordId } from '../data/units'

export interface WordEntry {
  id: string
  word: Word
}

/** Every word of every unit, with its spaced-repetition id. */
export function allWords(): WordEntry[] {
  return UNITS.flatMap((u) => u.words.map((w) => ({ id: wordId(u.id, w.da), word: w })))
}

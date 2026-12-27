// Words the learner sorted by hand: "known once", "tricky" or "well known". A mark overrides what the
// app works out from the answers. Well-known words leave the new words and the practice; tricky words
// come back first. Marks belong to the word, so marking it in one unit counts in every unit.

import type { Word } from '../data/types'
import { load, save } from './storage'

export type Mark = 'once' | 'tricky' | 'known'

/** A mark with the time it was set. `null` means the mark was taken away (so merging keeps that). */
export interface StoredMark {
  mark: Mark | null
  at: string
}

export type MarkStore = Record<string, StoredMark>

const KEY = 'marks'

/** The same word in different units shares one key (see words.ts). */
export function wordKey(word: Word): string {
  return `${word.gender ?? ''} ${word.da}${word.homonym ? ` = ${word.en}` : ''}`
}

let store: MarkStore = load<MarkStore>(KEY, {})

export function getMark(word: Word): Mark | null {
  return store[wordKey(word)]?.mark ?? null
}

/** Sets a mark, or takes it away with `null` (then the app decides again from the answers). */
export function setMark(word: Word, mark: Mark | null, now = new Date()): void {
  store = { ...store, [wordKey(word)]: { mark, at: now.toISOString() } }
  save(KEY, store)
}

/** Sets the same mark on many words at once (one save). */
export function setMarks(words: Word[], mark: Mark | null, now = new Date()): void {
  const at = now.toISOString()
  const next = { ...store }
  for (const w of words) next[wordKey(w)] = { mark, at }
  store = next
  save(KEY, store)
}

/** Reads the marks from storage again, e.g. after progress was merged with the user's account. */
export function reloadMarks(): void {
  store = load<MarkStore>(KEY, {})
}

/** For every word the more recently set mark wins. */
export function mergeMarks(a: MarkStore, b: MarkStore): MarkStore {
  const merged: MarkStore = { ...a }
  for (const [key, mark] of Object.entries(b)) {
    const mine = merged[key]
    if (!mine || Date.parse(mark.at) > Date.parse(mine.at)) merged[key] = mark
  }
  return merged
}

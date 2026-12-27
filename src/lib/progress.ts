// All of a learner's progress as one object, and how to merge two copies of it
// (this browser and the account) without losing anything.

import { mergeMarks, type MarkStore } from './marks'
import { load, remove, saveQuietly } from './storage'

/** A spaced-repetition card as stored in JSON (dates are strings). */
export interface StoredCard {
  due: string
  last_review?: string
  reps: number
  [field: string]: unknown
}

export interface StoredStats {
  answered: number
  correct: number
  streak: number
  lastDay: string | null
}

export interface Progress {
  cards: Record<string, StoredCard>
  stats: StoredStats | null
  /** Words sorted by hand (see marks.ts). Older saved progress has none. */
  marks?: MarkStore
}

export function readProgress(): Progress {
  return {
    cards: load<Record<string, StoredCard>>('cards', {}),
    stats: load<StoredStats | null>('stats', null),
    marks: load<MarkStore>('marks', {}),
  }
}

/** Writes progress to this browser without triggering another sync. */
export function writeProgress(progress: Progress): void {
  saveQuietly('cards', progress.cards)
  if (progress.stats) saveQuietly('stats', progress.stats)
  if (progress.marks) saveQuietly('marks', progress.marks)
}

/** Removes all progress from this browser (after it has been uploaded to the account). */
export function clearProgress(): void {
  remove('cards')
  remove('stats')
  remove('marks')
  remove('deck')
  remove('recent')
}

function reviewedAt(card: StoredCard): number {
  return card.last_review ? Date.parse(card.last_review) : 0
}

/**
 * Merges two copies of progress: for every word the more recently reviewed card wins
 * (ties go to the card with more reviews), and the stats with more answers win.
 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const cards: Record<string, StoredCard> = { ...a.cards }
  for (const [id, card] of Object.entries(b.cards)) {
    const mine = cards[id]
    if (!mine || reviewedAt(card) > reviewedAt(mine) || (reviewedAt(card) === reviewedAt(mine) && card.reps > mine.reps)) {
      cards[id] = card
    }
  }
  const stats = !a.stats ? b.stats : !b.stats ? a.stats : b.stats.answered > a.stats.answered ? b.stats : a.stats
  return { cards, stats, marks: mergeMarks(a.marks ?? {}, b.marks ?? {}) }
}

/** Accepts whatever comes back from the database and turns it into valid progress. */
export function asProgress(data: unknown): Progress {
  const d = (data ?? {}) as Partial<Progress>
  return {
    cards: d.cards && typeof d.cards === 'object' ? d.cards : {},
    stats: d.stats && typeof d.stats === 'object' ? d.stats : null,
    marks: d.marks && typeof d.marks === 'object' ? d.marks : {},
  }
}

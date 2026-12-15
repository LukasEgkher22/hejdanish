// Spaced repetition with FSRS (the algorithm Anki uses).
// Every word has a card; answering updates when the word is due again.

import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs'
import { WORD_ALIASES } from '../data/units'
import { load, save } from './storage'

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }))
const KEY = 'cards'

/** A card plus the word's latest answers, oldest first: "1" right (or nearly), "0" wrong. */
type WordCard = Card & { history?: string }

type CardStore = Record<string, WordCard>

/** How many answers per word are remembered. */
const HISTORY = 10

function readStore(): CardStore {
  const raw = load<CardStore>(KEY, {})
  // Dates come back from JSON as strings; turn them into Date objects again.
  const store: CardStore = {}
  for (const [rawId, card] of Object.entries(raw)) {
    const parsed = {
      ...card,
      due: new Date(card.due),
      last_review: card.last_review ? new Date(card.last_review) : undefined,
    }
    // Words of merged units keep their progress under their new id. If the word was studied
    // under both ids, the more recently reviewed card wins.
    const id = WORD_ALIASES[rawId] ?? rawId
    const existing = store[id]
    if (!existing || (parsed.last_review?.getTime() ?? 0) > (existing.last_review?.getTime() ?? 0)) store[id] = parsed
  }
  return store
}

let store: CardStore = readStore()

export function getCard(id: string): Card | undefined {
  return store[id]
}

/**
 * Record an answer for a word and schedule its next review. `answers` says what goes into the
 * word's history when there was more than one try (true = right).
 */
export function review(id: string, grade: Grade, now = new Date(), answers = [grade !== Rating.Again]): Card {
  const card: WordCard = store[id] ?? createEmptyCard(now)
  const history = ((card.history ?? '') + answers.map((a) => (a ? '1' : '0')).join('')).slice(-HISTORY)
  const next: WordCard = { ...scheduler.next(card, now, grade).card, history }
  store = { ...store, [id]: next }
  save(KEY, store)
  return next
}

/** Words that have been studied and are due for review now. */
export function dueIds(ids: string[], now = new Date()): string[] {
  return ids.filter((id) => {
    const card = store[id]
    return card !== undefined && card.due.getTime() <= now.getTime()
  })
}

/** A word counts as "learned" once it has reached the review stage. */
export function isLearned(id: string): boolean {
  return store[id]?.state === State.Review
}

export function isSeen(id: string): boolean {
  return store[id] !== undefined
}

/** The word's latest answers, e.g. "0110" (see WordCard). */
export function answerHistory(id: string): string {
  return store[id]?.history ?? ''
}

/** Turn an answer check into an FSRS grade. */
export function gradeFor(verdict: 'correct' | 'almost' | 'wrong'): Grade {
  if (verdict === 'correct') return Rating.Good
  if (verdict === 'almost') return Rating.Hard
  return Rating.Again
}

/** Human-friendly "next review" text, e.g. "in 3 days". */
export function dueLabel(card: Card, now = new Date()): string {
  const minutes = Math.round((card.due.getTime() - now.getTime()) / 60000)
  if (minutes < 60) return `in ${Math.max(minutes, 1)} min`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `in ${hours} h`
  const days = Math.round(hours / 24)
  return `in ${days} day${days === 1 ? '' : 's'}`
}

/** Reads the cards from storage again, e.g. after progress was merged with the user's account. */
export function reloadCards(): void {
  store = readStore()
}

export function resetAll(): void {
  store = {}
  save(KEY, store)
}

export { Rating }

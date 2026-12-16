// Spaced repetition with FSRS (the algorithm Anki uses).
// Every word has a card; answering updates when the word is due again.

import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from 'ts-fsrs'
import { WORD_ALIASES } from '../data/units'
import { load, save } from './storage'

const scheduler = fsrs(generatorParameters({ enable_fuzz: true }))
const KEY = 'cards'

/** A scheduler card plus what the app itself remembers about a word. */
type WordCard = Card & {
  /** The latest answers, oldest first: "1" right (or nearly), "0" wrong. */
  history?: string
  /** Day of the first fully right answer since the last wrong one. */
  rightSince?: string
  /** Fully right again on a later day than rightSince. */
  lasting?: boolean
}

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

/** The calendar day where the learner is, e.g. "2026-12-15". */
function dayOf(date: Date): string {
  const two = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

/**
 * Whether the word was right on two different days. Cards from before this was recorded are judged
 * by the scheduler's own data: in review, with the last answer at least a day after the one before.
 */
function isLasting(card: WordCard): boolean {
  return card.lasting ?? (card.rightSince === undefined && card.state === State.Review && card.elapsed_days >= 1)
}

/** The day tracking after an answer. Typos (Hard) change nothing; a wrong answer starts over. */
function daysAfter(card: WordCard, grade: Grade, now: Date): Pick<WordCard, 'rightSince' | 'lasting'> {
  if (grade === Rating.Again) return { rightSince: undefined, lasting: false }
  const before = card.state === State.Review && card.last_review ? dayOf(card.last_review) : undefined
  const since = card.rightSince ?? before
  const lasting = isLasting(card)
  if (grade === Rating.Hard) return { rightSince: since, lasting }
  const today = dayOf(now)
  return { rightSince: since ?? today, lasting: lasting || (since !== undefined && today > since) }
}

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
  const next: WordCard = { ...scheduler.next(card, now, grade).card, history, ...daysAfter(card, grade, now) }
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

/**
 * A word counts as "learned" once it was right on two different days, without a wrong answer in
 * between. A wrong answer takes that away until it was right on two days again.
 */
export function isLearned(id: string): boolean {
  const card = store[id]
  return card !== undefined && card.state === State.Review && isLasting(card)
}

export function isSeen(id: string): boolean {
  return store[id] !== undefined
}

/** The word's latest answers, e.g. "0110" (see WordCard). */
export function answerHistory(id: string): string {
  return store[id]?.history ?? ''
}

/** How often the word was right (or nearly) among its latest answers, whatever went wrong in between. */
export function timesRight(id: string): number {
  const card = store[id]
  if (!card) return 0
  // Cards from before answers were remembered only have the scheduler's counts.
  const before = Math.max(0, card.reps - card.lapses - (card.history?.length ?? 0))
  return before + (card.history ?? '').replace(/0/g, '').length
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

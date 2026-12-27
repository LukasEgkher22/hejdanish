// Builds a practice session from a unit. Every exercise is answered by typing Danish:
// no multiple choice, so you have to recall the word instead of ruling options out.

import type { Unit, Word } from '../data/types'
import { wordId } from '../data/units'
import { checkAnswer, normalize, type CheckResult } from './check'
import { CONTENT } from './content'
import type { UnitContent } from './content/types'
import { randomBeginnerItem, type NumberItem } from './numberExercises'
import { drawCards } from './deck'
import { deckKey, unitDrills, unitQuestions } from './questions'
import { saveRecent, shuffled } from './random'
import { getCard, isSeen, timesRight } from './srs'
import { getMark } from './marks'
import { idsOf } from './words'
import type { WordBank } from './wordBank'

export type Exercise =
  /** English word → write the Danish word (nouns with en/et). */
  | { kind: 'toDanish'; wordId: string; word: Word }
  /** Danish sentence with a gap. A fixed one carries its key in the deck (see deck.ts). */
  | { kind: 'cloze'; text: string; hint?: string; en: string; answers: string[]; deckKey?: string }
  /**
   * A question in Danish, answered in Danish. Story questions carry the story text, and
   * `almost` lists answers that are not wrong but not precise enough (e.g. "tante" for "moster").
   */
  | {
      kind: 'question'
      q: string
      en: string
      answers: string[]
      /** Story questions: the full sentences that count as correct; `answers` are then only almost right. */
      full?: string[]
      almost?: { answers: string[]; hint: string }
      story?: { da: string[]; en: string[] }
      deckKey?: string
    }
  /** A number or ordinal shown in digits → write it in Danish. */
  | { kind: 'number'; item: NumberItem; answers: string[] }
  /** A text with gaps and a box of words (language in use). */
  | { kind: 'wordBank'; bank: WordBank; deckKey: string }

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** The Danish form we expect: nouns with their article, e.g. "et æble". */
export function expectedDanish(word: Word): string {
  return word.gender ? `${word.gender} ${word.da}` : word.da
}

/**
 * Checks a word typed in Danish. Nouns need the right article (en/et), since that is
 * what you have to learn together with the word. Verbs are accepted with or without "at".
 */
export function checkWord(input: string, word: Word): CheckResult {
  const expected = expectedDanish(word)
  if (!word.gender) {
    const answers = [word.da, ...(word.alt ?? [])]
    if (word.da.startsWith('at ')) answers.push(word.da.slice(3))
    const result = checkAnswer(input, answers)
    // Job titles go without an article ("Jeg er lærer"), so "en lærer" is almost right.
    const bare = normalize(input).replace(/^(en|et) /, '')
    if (result.verdict === 'wrong' && bare !== normalize(input) && checkAnswer(bare, answers).verdict === 'correct') {
      return { verdict: 'almost', expected, hint: `Right word, but without the article: ${word.da}.` }
    }
    return result
  }

  // Look at the article first: "en æble" is a wrong article, not a typo.
  const given = normalize(input)
  const other = word.gender === 'en' ? 'et' : 'en'
  const bare = given.replace(/^(en|et) /, '')
  const forms = [word.da, ...(word.alt ?? [])]
  if (checkAnswer(bare, forms).verdict !== 'wrong') {
    if (given.startsWith(`${other} `)) {
      return { verdict: 'wrong', expected, hint: `${word.da} is an ${word.gender}-word.` }
    }
    if (bare === given) {
      return { verdict: 'almost', expected, hint: `Right word. Learn it with its article: ${expected}.` }
    }
  }
  return checkAnswer(input, [expected, ...(word.alt ?? []).map((a) => `${word.gender} ${a}`)])
}

/** A word leaves the lessons once it was right this often; from then on only the review asks it. */
const RIGHT_TO_FINISH = 2

/**
 * The words of a lesson, like cards from a deck: mostly new words, plus a few that were asked before
 * but not yet right twice (at most 2 of 5). Of those, the ones that waited longest come first, so a
 * word doesn't show up in one lesson after the other. Finished words only fill up an empty deck.
 * A word that is in several units counts as one.
 */
export function pickWords(unit: Unit, count: number): Word[] {
  const ids = (w: Word) => [...new Set([wordId(unit.id, w.da), ...idsOf(w)])]
  const lastAsked = (w: Word) => Math.max(...ids(w).map((id) => getCard(id)?.last_review?.getTime() ?? 0))
  const right = (w: Word) => ids(w).reduce((sum, id) => sum + timesRight(id), 0)
  const longestAgo = (words: Word[]) => [...words].sort((a, b) => lastAsked(a) - lastAsked(b))

  // Marks set by hand: well-known words only fill up an empty deck, tricky words come first among
  // the words asked again, and a word marked as known once counts as asked before.
  const all = shuffle(unit.words)
  const known = all.filter((w) => getMark(w) === 'known')
  const words = all.filter((w) => getMark(w) !== 'known')
  const seenOrMarked = (w: Word) => ids(w).some(isSeen) || getMark(w) !== null
  const fresh = words.filter((w) => !seenOrMarked(w))
  const seen = words.filter(seenOrMarked)
  const tricky = longestAgo(seen.filter((w) => getMark(w) === 'tricky'))
  const open = [...tricky, ...longestAgo(seen.filter((w) => getMark(w) !== 'tricky' && right(w) < RIGHT_TO_FINISH))]
  const finished = longestAgo(seen.filter((w) => getMark(w) !== 'tricky' && right(w) >= RIGHT_TO_FINISH))

  const again = open.slice(0, Math.floor(count * 0.4))
  const rest = [...fresh, ...open.slice(again.length), ...finished, ...longestAgo(known)]
  return [...again, ...rest].slice(0, count)
}

/**
 * How a session is put together. Units with generated content get structure drills (new words
 * and names every time) and end with a story; the numbers unit adds number exercises instead.
 */
interface Plan {
  words: number
  cloze: number
  questions: number
  drills: number
  numbers: number
  storyQuestions: number
}

function planFor(unit: Unit): Plan {
  const content = CONTENT[unit.id]
  if (!content) return { words: 6, cloze: 3, questions: 3, drills: 0, numbers: 0, storyQuestions: 0 }
  if (unit.id === 'tal') return { words: 3, cloze: 1, questions: 3, drills: 2, numbers: 3, storyQuestions: 0 }
  return {
    words: content.sessionWords ?? 4,
    cloze: 1,
    questions: content.questions ? 2 : 1,
    // Without a story at the end, the grammar drills fill the session instead.
    drills: content.story ? 3 : 6,
    numbers: 0,
    storyQuestions: content.story ? 4 : 0,
  }
}

function numberExercises(count: number): Exercise[] {
  const seen = new Set<string>()
  const exercises: Exercise[] = []
  while (exercises.length < count) {
    const item = randomBeginnerItem()
    if (seen.has(item.display)) continue
    seen.add(item.display)
    exercises.push({ kind: 'number', item, answers: item.answers })
  }
  return exercises
}

export function buildSession(unit: Unit): Exercise[] {
  const plan = planFor(unit)

  const exercises: Exercise[] = pickWords(unit, plan.words)
    .map((word) => ({ kind: 'toDanish', wordId: wordId(unit.id, word.da), word }))

  for (const c of drawCards(unit.cloze, (c) => deckKey(unit, c.text), plan.cloze)) {
    exercises.push({ kind: 'cloze', text: c.text, hint: c.hint, en: c.en, answers: c.answers, deckKey: deckKey(unit, c.text) })
  }
  for (const c of unitDrills(unit, plan.drills)) exercises.push({ kind: 'cloze', ...c })
  exercises.push(...numberExercises(plan.numbers))
  for (const q of unitQuestions(unit, plan.questions)) {
    exercises.push({ kind: 'question', q: q.q, en: q.en, answers: q.answers, almost: q.almost, deckKey: q.deckKey })
  }

  // The story comes last and its questions stay together, so you read it once.
  const story: Exercise[] = []
  const makeStory = CONTENT[unit.id]?.story
  if (makeStory && plan.storyQuestions) {
    const s = makeStory()
    for (const q of shuffled(s.questions).slice(0, plan.storyQuestions)) {
      story.push({ kind: 'question', ...q, story: { da: s.da, en: s.en } })
    }
  }

  saveRecent()

  // Units with word banks get harder step by step: words, then gap sentences and questions, then a
  // word bank with the words as they go in, then one where you change their form, then the story.
  const banks = CONTENT[unit.id]?.wordBanks
  if (banks?.length) {
    const words = exercises.filter((e) => e.kind === 'toDanish')
    const rest = exercises.filter((e) => e.kind !== 'toDanish')
    return [...shuffle(words), ...shuffle(rest), ...wordBankExercises(unit, banks), ...story]
  }
  return [...shuffle(exercises), ...story]
}

/** One word bank of level 1 and one of level 2, the ones asked least often first. */
function wordBankExercises(unit: Unit, banks: NonNullable<UnitContent['wordBanks']>): Exercise[] {
  const made = banks.map((b) => (typeof b === 'function' ? b() : b))
  const out: Exercise[] = []
  for (const level of [1, 2] as const) {
    const key = (b: WordBank) => `${unit.id}|wordbank|${b.title}`
    const [bank] = drawCards(made.filter((b) => b.level === level), key, 1)
    if (bank) out.push({ kind: 'wordBank', bank, deckKey: key(bank) })
  }
  return out
}

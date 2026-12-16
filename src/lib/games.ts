// Topics for the games (race and 1v1). Every topic makes questions in the same shape, so the games
// work the same for numbers, verbs, pronouns and vocabulary.

import { VERBS } from '../data/dtg1Lists'
import { UNITS } from '../data/units'
import type { Unit } from '../data/types'
import { checkAnswer } from './check'
import { pronomen } from './content/pronomen'
import { spoergeord } from './content/spoergeord'
import { numberInstruction } from './numberExercises'
import { numberDrawer } from './numberRanges'
import { cap, pick } from './random'
import { FORM_LABELS, formAnswers, formsOf } from './verbs'

/** One question in a game. Plain data, so it can be sent to the other player in 1v1. */
export interface GameItem {
  /** What to do, e.g. "Write this number in Danish". */
  instruction: string
  /** The question itself: "47", "Kan du hjælpe ___?", "at spise", "the house". */
  prompt: string
  /** Small help under the prompt: "as a year", "(him)", "past tense (datid)". */
  sub?: string
  /** Show the prompt big, like a number. */
  big?: boolean
  /** Whether the prompt is Danish (for pronunciation and spell checking). */
  danishPrompt?: boolean
  /** Accepted answers; the first is the one shown as the solution. */
  answers: string[]
  /** The solution in context, e.g. "Kan du hjælpe ham?". Defaults to the first answer. */
  solution?: string
}

export interface GameTopic {
  /** Stable id, also the leaderboard's topic in the database. */
  id: string
  title: string
  emoji: string
  description: string
  /** Placeholder for the answer field. */
  placeholder: string
  /** A new drawer for each game: it doesn't repeat recent questions. */
  drawer: () => () => GameItem
}

/** Only an exactly right answer counts in a game; a typo or a missing en/et is wrong. */
export function isGameCorrect(input: string, item: GameItem): boolean {
  return checkAnswer(input, item.answers).verdict === 'correct'
}

export function solutionOf(item: GameItem): string {
  return item.solution ?? item.answers[0]
}

/** Draws from make() but skips questions asked among the last few. */
function withoutRepeats(make: () => GameItem, memory = 8): () => GameItem {
  let recent: string[] = []
  return () => {
    let item = make()
    for (let tries = 0; tries < 20 && recent.includes(item.prompt + item.sub); tries++) item = make()
    recent = [...recent, item.prompt + item.sub].slice(-memory)
    return item
  }
}

const numbers: GameTopic = {
  id: 'numbers',
  title: 'Numbers',
  emoji: '🔢',
  description: 'Numbers, years and ordinals, all mixed.',
  placeholder: 'e.g. syvogfyrre',
  drawer: () => {
    const draw = numberDrawer()
    return () => {
      const n = draw()
      return { instruction: numberInstruction(n), prompt: n.display, sub: n.label, big: true, answers: n.answers, solution: n.say }
    }
  },
}

const verbs: GameTopic = {
  id: 'verbs',
  title: 'Verbs',
  emoji: '🔁',
  description: 'Write the asked form: present, past, perfect or imperative.',
  placeholder: 'e.g. spiste',
  drawer: () =>
    withoutRepeats(() => {
      const verb = pick(VERBS)
      const form = pick(formsOf(verb))
      return {
        instruction: `Write the ${FORM_LABELS[form].en} of this verb`,
        prompt: `at ${verb.inf}`,
        sub: `${FORM_LABELS[form].da} · ${verb.en}`,
        danishPrompt: true,
        answers: [...new Set(formAnswers(verb, form))],
      }
    }),
}

const pronouns: GameTopic = {
  id: 'pronouns',
  title: 'Pronouns',
  emoji: '👥',
  description: 'Fill the gap: han or ham, min or mit, sin or hans, den or det …',
  placeholder: 'e.g. ham',
  drawer: () =>
    withoutRepeats(() => {
      const cloze = pick(pronomen.drills ?? [])()
      return {
        instruction: 'Write the missing pronoun',
        prompt: cloze.text,
        sub: cloze.hint,
        danishPrompt: true,
        answers: cloze.answers,
        solution: fillGap(cloze.text, cloze.answers[0]),
      }
    }),
}

const questionWords: GameTopic = {
  id: 'question-words',
  title: 'Question words',
  emoji: '❓',
  description: 'The answer is there, the question word is missing: hvem, hvad, hvor, hvornår, hvilken …',
  placeholder: 'e.g. hvornår',
  drawer: () =>
    withoutRepeats(() => {
      const cloze = pick(spoergeord.drills ?? [])()
      return {
        instruction: 'Write the missing word',
        prompt: cloze.text,
        sub: cloze.hint || undefined,
        danishPrompt: true,
        answers: cloze.answers,
        solution: fillGap(cloze.text, cloze.answers[0]),
      }
    }),
}

/** "___ bor i Aarhus." + "de" → "De bor i Aarhus.": capitalised at the start of a sentence. */
export function fillGap(text: string, answer: string): string {
  return text.replace(/(^|[.!?] )___/, (_, before: string) => before + cap(answer)).replace('___', answer)
}

/** English → Danish words of a unit. Nouns need en/et. */
function wordsTopic(unit: Unit): GameTopic {
  return {
    id: `words-${unit.id}`,
    title: unit.title,
    emoji: unit.emoji,
    description: `Words from "${unit.titleEn}": English → Danish, nouns with en/et.`,
    placeholder: 'e.g. et hus',
    drawer: () =>
      withoutRepeats(() => {
        const word = pick(unit.words)
        // Words with the same English meaning are all right answers.
        const same = unit.words.filter((w) => w.en === word.en)
        const answers = same.flatMap((w) => [w.da, ...(w.alt ?? [])].map((da) => (w.gender ? `${w.gender} ${da}` : da)))
        return {
          instruction: word.gender ? 'Write in Danish, with en or et' : 'Write in Danish',
          prompt: word.en,
          answers: [...new Set(answers)],
        }
      }, Math.min(8, Math.floor(unit.words.length / 2))),
  }
}

/** Topics with their own leaderboard, in the order shown. */
export const GAME_TOPICS: GameTopic[] = [numbers, verbs, pronouns, questionWords]

/** Units with enough words for a vocabulary game. */
export const WORD_TOPICS: GameTopic[] = UNITS.filter((u) => u.words.length >= 10).map(wordsTopic)

export function topicById(id: string): GameTopic | undefined {
  return [...GAME_TOPICS, ...WORD_TOPICS].find((t) => t.id === id)
}

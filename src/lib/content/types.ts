// Shapes of generated content. Each unit can generate structure drills (gap sentences with new
// words every time), Danish questions, and a short story with questions about it.

import type { Question } from '../../data/types'
import type { WordBank } from '../wordBank'

export interface GeneratedCloze {
  text: string
  hint: string
  en: string
  answers: string[]
}

export interface StoryQuestion extends Question {
  /**
   * Accepted full sentences (see sentences.ts). With these, `answers` are the short answers: right,
   * but the learner is asked for a whole sentence.
   */
  full?: string[]
  /** Answers that are not wrong but not precise enough, with a hint. */
  almost?: { answers: string[]; hint: string }
}

export interface Story {
  /** The story, sentence by sentence, in Danish and English. */
  da: string[]
  en: string[]
  /** All questions that fit this story; a session picks a few. */
  questions: StoryQuestion[]
}

export interface UnitContent {
  /** How many vocabulary words a session asks (default 4); more for big word lists. */
  sessionWords?: number
  drills?: (() => GeneratedCloze)[]
  questions?: (() => StoryQuestion)[]
  story?: () => Story
  /**
   * Texts with a box of words (see wordBank.ts), fixed or generated. A session takes one of level 1
   * and one of level 2, after the drills and before the story, so it gets harder towards the end.
   */
  wordBanks?: (WordBank | (() => WordBank))[]
}

/** Collects story sentences in Danish and English side by side. */
export function storyWriter() {
  const da: string[] = []
  const en: string[] = []
  return {
    da,
    en,
    say(d: string, e: string) {
      da.push(d)
      en.push(e)
    },
  }
}

export type Gender = 'en' | 'et'

export interface Word {
  /** Danish word or short phrase, without the article. */
  da: string
  /** English meaning. Several meanings are separated with " / ". */
  en: string
  /** Article for nouns: "en" or "et". Left out for verbs, phrases and plurals. */
  gender?: Gender
  /** Optional extra info, e.g. an irregular plural. */
  note?: string
  /** Other accepted spellings or synonyms, e.g. "jordemor" for "jordemoder". */
  alt?: string[]
  /**
   * Same spelling as another word but a different meaning (hvis: "whose" and "if"). Progress is
   * shared between units for the same word, but not with a homonym.
   */
  homonym?: boolean
}

export interface Cloze {
  /** Danish sentence with ___ where the missing word goes. */
  text: string
  /** Accepted answers; the first one is shown as the solution. */
  answers: string[]
  /** English translation of the full sentence. */
  en: string
  /** Optional hint shown next to the gap, e.g. "(the apple)". */
  hint?: string
}

/** A question in Danish that is answered in Danish. */
export interface Question {
  /** The question, in Danish. */
  q: string
  /** Accepted answers; the first one is shown as the solution. */
  answers: string[]
  /** English translation of the question, shown on request. */
  en: string
}

/** Reference material to read before practising: a heading, a short text and/or a table. */
export interface LearnBlock {
  title: string
  text?: string
  points?: string[]
  /** First row is the header. */
  table?: string[][]
}

export interface Unit {
  id: string
  /** Course book the unit follows, e.g. "Danish to Go 1". Units without one are the general path. */
  book?: string
  title: string
  titleEn: string
  level: 'A1' | 'A2' | 'B1'
  emoji: string
  /** One or two sentences shown at the top: what this unit is about and what you will practise. */
  intro?: string
  /** Extra tables and lists to read first (shown with the grammar). */
  learn?: LearnBlock[]
  grammar: {
    title: string
    points: string[]
  }
  words: Word[]
  cloze: Cloze[]
  /** Danish questions to answer in Danish. Some units also get generated ones (see lib/questions.ts). */
  questions: Question[]
}

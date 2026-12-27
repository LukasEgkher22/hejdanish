// "Language in use" exercises: a short text with gaps and a box of words above it. You type each
// word into the right gap. Level 1 shows the words exactly as they go in; level 2 shows their base
// form (you change it to fit: past tense, adjective ending, plural …), plus a word or two that fit nowhere.

import { checkAnswer, type CheckResult } from './check'
import { shuffled } from './random'

export interface WordBankGap {
  /** Accepted answers, the first is the model answer. */
  answers: string[]
  /** Level 2: the form shown in the box (e.g. "investere" for "investeret"). */
  base?: string
}

export interface WordBank {
  level: 1 | 2
  /** A short title, also the key in the deck. */
  title: string
  /** The text in pieces: strings, and numbers for the gaps (index into `gaps`). */
  parts: (string | number)[]
  gaps: WordBankGap[]
  /** The words in the box, shuffled. */
  bank: string[]
  /** The whole text in English, shown after checking. */
  en: string
}

/**
 * Builds a word bank from a text with gaps written as [[answer]], [[answer|other answer]] or, for
 * level 2, [[answer>base form]]. `extra` are words for the box that fit no gap.
 *
 *   wordBank(1, 'Apps', 'Jeg [[bruger]] mange [[apps]] …', 'I use many apps …')
 *   wordBank(2, 'Penge', 'Hun [[investerede>investere]] …', 'She invested …', ['spare'])
 */
export function wordBank(level: 1 | 2, title: string, text: string, en: string, extra: string[] = []): WordBank {
  const parts: (string | number)[] = []
  const gaps: WordBankGap[] = []
  const re = /\[\[([^\]]+)\]\]/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const [answersPart, base] = m[1].split('>')
    const answers = answersPart.split('|').map((a) => a.trim())
    gaps.push(base ? { answers, base: base.trim() } : { answers })
    parts.push(gaps.length - 1)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  const shown = gaps.map((g) => (level === 2 ? (g.base ?? g.answers[0]) : g.answers[0]))
  return { level, title, parts, gaps, bank: shuffled([...shown, ...extra]), en }
}

/** The text with the model answers filled in. */
export function solvedText(wb: WordBank): string {
  return wb.parts.map((p) => (typeof p === 'number' ? wb.gaps[p].answers[0] : p)).join('')
}

/** Checks every gap. */
export function checkWordBank(wb: WordBank, inputs: string[]): CheckResult[] {
  return wb.gaps.map((gap, i) => checkAnswer(inputs[i] ?? '', gap.answers))
}

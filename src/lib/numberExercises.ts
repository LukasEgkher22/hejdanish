// Generates fresh number exercises, so the numbers unit never runs out of material.

import {
  acceptedDanishNumbers,
  acceptedDanishOrdinals,
  englishOrdinal,
  numberToDanish,
  ordinalToDanish,
  yearToDanish,
} from './numbers'
import { pick, randomInt } from './random'
import type { GeneratedCloze } from './content/types'

export { randomInt }
export type { GeneratedCloze }

export const MONTHS = [
  { da: 'januar', en: 'January', days: 31 },
  { da: 'februar', en: 'February', days: 28 },
  { da: 'marts', en: 'March', days: 31 },
  { da: 'april', en: 'April', days: 30 },
  { da: 'maj', en: 'May', days: 31 },
  { da: 'juni', en: 'June', days: 30 },
  { da: 'juli', en: 'July', days: 31 },
  { da: 'august', en: 'August', days: 31 },
  { da: 'september', en: 'September', days: 30 },
  { da: 'oktober', en: 'October', days: 31 },
  { da: 'november', en: 'November', days: 30 },
  { da: 'december', en: 'December', days: 31 },
] as const

type Template = () => GeneratedCloze

function cardinal(min: number, max: number, text: string, en: (n: number) => string): Template {
  return () => {
    const n = randomInt(min, max)
    return { text, hint: `(${n})`, en: en(n), answers: acceptedDanishNumbers(n) }
  }
}

/** Gap sentences with a new random number every time. */
export const NUMBER_DRILLS: Template[] = [
  cardinal(16, 95, 'Jeg er ___ år.', (n) => `I am ${n} years old.`),
  cardinal(2, 999, 'Det koster ___ kroner.', (n) => `It costs ${n} kroner.`),
  cardinal(1, 99, 'Min bus er nummer ___.', (n) => `My bus is number ${n}.`),
  cardinal(1, 150, 'Jeg bor på Vestergade nummer ___.', (n) => `I live at number ${n} Vestergade.`),
  cardinal(8, 40, 'Der er ___ studerende på holdet.', (n) => `There are ${n} students in the class.`),
  cardinal(2, 59, 'Toget kører om ___ minutter.', (n) => `The train leaves in ${n} minutes.`),
  cardinal(2, 12, 'Min datter er ___ år gammel.', (n) => `My daughter is ${n} years old.`),
  () => {
    const year = randomInt(1940, 2025)
    return {
      text: 'Jeg er født i ___.',
      hint: `(${year})`,
      en: `I was born in ${year}.`,
      answers: [yearToDanish(year), ...acceptedDanishNumbers(year)],
    }
  },
  () => {
    const month = pick(MONTHS)
    const day = randomInt(1, month.days)
    return {
      text: `I dag er det den ___ ${month.da}.`,
      hint: `(${day}.)`,
      en: `Today is the ${englishOrdinal(day)} of ${month.en}.`,
      answers: acceptedDanishOrdinals(day).filter((a) => !a.startsWith('den ')),
    }
  },
  () => {
    const month = pick(MONTHS)
    const day = randomInt(1, month.days)
    return {
      text: `Min fødselsdag er den ___ ${month.da}.`,
      hint: `(${day}.)`,
      en: `My birthday is on the ${englishOrdinal(day)} of ${month.en}.`,
      answers: acceptedDanishOrdinals(day).filter((a) => !a.startsWith('den ')),
    }
  },
  () => {
    const floor = randomInt(1, 6)
    return {
      text: 'Jeg bor på ___ sal.',
      hint: `(${floor}.)`,
      en: `I live on the ${englishOrdinal(floor)} floor.`,
      answers: acceptedDanishOrdinals(floor).filter((a) => !a.startsWith('den ')),
    }
  },
]

/** `count` gap sentences, each from a different template, with new random numbers every time. */
export function generateNumberCloze(count: number): GeneratedCloze[] {
  const templates = [...NUMBER_DRILLS].sort(() => Math.random() - 0.5).slice(0, count)
  return templates.map((t) => t())
}

export interface NumberItem {
  /** The value, e.g. 47 or 5 for "5th". */
  value: number
  kind: 'number' | 'year' | 'ordinal'
  /** How it is shown on screen, e.g. "47" or "5." */
  display: string
  /** Helper label under the number, e.g. "5th" or "as a year". */
  label?: string
  /** What is read aloud and shown as the solution. */
  say: string
  /** Accepted Danish spellings. */
  answers: string[]
  /** Not wrong, but not what was asked: a year said as a number or the other way round. */
  almost?: { answers: string[]; hint: string }
}

/** 1100–1999 are said differently as a year (nitten hundrede …) than as a number (et tusind ni hundrede …). */
function differsAsYear(n: number): boolean {
  return yearToDanish(n) !== numberToDanish(n)
}

const INSTRUCTIONS: Record<NumberItem['kind'], string> = {
  number: 'Write this number in Danish',
  year: 'Write this year in Danish',
  ordinal: 'Write this ordinal in Danish',
}

export function numberInstruction(item: NumberItem): string {
  return INSTRUCTIONS[item.kind]
}

export function cardinalItem(n: number, asYear = false): NumberItem {
  if (asYear) {
    const say = yearToDanish(n)
    return {
      value: n,
      kind: 'year',
      display: String(n),
      label: 'as a year',
      say,
      answers: differsAsYear(n) ? [say] : acceptedDanishNumbers(n),
      almost: differsAsYear(n)
        ? { answers: acceptedDanishNumbers(n), hint: `That is the number. As a year, Danes say ${say}.` }
        : undefined,
    }
  }
  const say = numberToDanish(n)
  return {
    value: n,
    kind: 'number',
    display: String(n),
    label: differsAsYear(n) ? 'as a number, not a year' : undefined,
    say,
    answers: acceptedDanishNumbers(n),
    almost: differsAsYear(n)
      ? { answers: [yearToDanish(n)], hint: `That is how you say it as a year. As a number: ${say}.` }
      : undefined,
  }
}

export function ordinalItem(n: number): NumberItem {
  return {
    value: n,
    kind: 'ordinal',
    display: `${n}.`,
    label: englishOrdinal(n),
    say: ordinalToDanish(n),
    answers: acceptedDanishOrdinals(n),
  }
}

/** A random number for a beginner: mostly 11–99, sometimes hundreds, thousands or an ordinal. */
export function randomBeginnerItem(): NumberItem {
  const r = Math.random()
  if (r < 0.5) return cardinalItem(randomInt(11, 99))
  if (r < 0.7) return cardinalItem(randomInt(100, 999))
  if (r < 0.8) return cardinalItem(randomInt(1000, 9999))
  return ordinalItem(randomInt(1, 31))
}

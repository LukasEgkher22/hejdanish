// Tal: gap sentences with new numbers, sums and "which number comes after …" in Danish.

import { NUMBER_DRILLS } from '../numberExercises'
import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { randomInt } from '../random'
import type { StoryQuestion, UnitContent } from './types'

function sumQuestion(): StoryQuestion {
  const op = randomInt(0, 2)
  let a: number, b: number, result: number, word: string, sign: string
  if (op === 0) {
    a = randomInt(2, 60)
    b = randomInt(2, 39)
    result = a + b
    word = 'plus'
    sign = '+'
  } else if (op === 1) {
    a = randomInt(10, 99)
    b = randomInt(2, a)
    result = a - b
    word = 'minus'
    sign = '−'
  } else {
    a = randomInt(2, 10)
    b = randomInt(2, 10)
    result = a * b
    word = 'gange'
    sign = '×'
  }
  return {
    q: `Hvad er ${numberToDanish(a)} ${word} ${numberToDanish(b)}?`,
    answers: acceptedDanishNumbers(result),
    en: `What is ${a} ${sign} ${b}?`,
  }
}

function nextNumberQuestion(): StoryQuestion {
  const n = randomInt(10, 98)
  if (Math.random() < 0.5) {
    return {
      q: `Hvilket tal kommer efter ${numberToDanish(n)}?`,
      answers: acceptedDanishNumbers(n + 1),
      en: `Which number comes after ${n}?`,
    }
  }
  return {
    q: `Hvilket tal kommer før ${numberToDanish(n)}?`,
    answers: acceptedDanishNumbers(n - 1),
    en: `Which number comes before ${n}?`,
  }
}

export const tal: UnitContent = {
  drills: NUMBER_DRILLS,
  questions: [sumQuestion, nextNumberQuestion],
}

import { beforeEach, describe, expect, it } from 'vitest'
import { UNITS, wordId } from '../data/units'
import { checkWord, expectedDanish } from './exercises'
import { afterAnswer, afterHint, letterHint, learnCounts, maskedWord, memoryHint, ROUND_SIZE, roundProgress, STAGES, startRound } from './learn'
import { answerHistory, Rating, resetAll, review } from './srs'
import { errorRate } from './words'

const unit = UNITS[0]
const now = new Date()

beforeEach(resetAll)

describe('fading letters', () => {
  const fridge = { da: 'køleskab', en: 'fridge', gender: 'et' as const }

  it('hides more at every stage', () => {
    expect(maskedWord(fridge, 'copy')).toBe('et køleskab')
    expect(maskedWord(fridge, 'gaps')).toBe('et k_l_sk_b')
    expect(maskedWord(fridge, 'firstLetters')).toBe('e_ k_______')
    expect(maskedWord(fridge, 'memory')).toBeNull()
  })

  it('keeps "at" and hides one-letter words', () => {
    expect(maskedWord({ da: 'at spise', en: 'eat' }, 'firstLetters')).toBe('at s____')
    expect(maskedWord({ da: 'I', en: 'you' }, 'firstLetters')).toBe('_')
  })

  it('always hides something, and the full word is always accepted', () => {
    for (const u of UNITS) {
      for (const word of u.words) {
        for (const stage of ['gaps', 'firstLetters'] as const) {
          expect(maskedWord(word, stage), `${u.id}: ${word.da}`).toContain('_')
        }
        expect(checkWord(expectedDanish(word), word).verdict, `${u.id}: ${word.da}`).toBe('correct')
        // Nobody has to type the dots of "både … og".
        expect(checkWord(expectedDanish(word).replace('…', ''), word).verdict, `${u.id}: ${word.da}`).toBe('correct')
      }
    }
  })
})

describe('a learning round', () => {
  it('starts with new words', () => {
    expect(startRound(unit)).toHaveLength(Math.min(ROUND_SIZE, unit.words.length))
    expect(learnCounts(unit)).toEqual({ total: unit.words.length, fresh: unit.words.length, tricky: 0 })
  })

  it('ends after every word was written right at every stage', () => {
    let queue = startRound(unit)
    const size = queue.length
    let steps = 0
    while (queue.length > 0) {
      const last = queue[0].id
      queue = afterAnswer(queue, 'correct')
      steps++
      if (queue.length > 1) expect(queue[0].id).not.toBe(last)
    }
    expect(steps).toBe(size * STAGES.length)
    expect(roundProgress(queue, size)).toBe(1)
  })

  it('takes a wrong word back one stage and shows it again soon', () => {
    const queue = startRound(unit).map((i) => ({ ...i, stage: 'memory' as const }))
    const next = afterAnswer(queue, 'wrong')
    expect(next).toHaveLength(queue.length)
    expect(next[2]).toMatchObject({ id: queue[0].id, stage: 'firstLetters', slips: 1 })
    expect(afterAnswer(queue, 'almost')[2]).toMatchObject({ id: queue[0].id, stage: 'memory', slips: 1 })
  })

  it('also works when only one word is left', () => {
    const [one] = startRound(unit)
    expect(afterAnswer([one], 'wrong')).toEqual([one])
  })
})

describe('which words come next', () => {
  const answer = (u: typeof unit, da: string, answers: boolean[]) =>
    review(wordId(u.id, da), answers.at(-1) ? Rating.Good : Rating.Again, now, answers)

  it('skips a word already answered, also in another unit', () => {
    const inBoth = unit.words.find((w) => UNITS[5].words.some((x) => x.da === w.da && x.gender === w.gender))!
    const before = learnCounts(unit).fresh
    answer(UNITS[5], inBoth.da, [true])
    expect(learnCounts(unit).fresh).toBe(before - 1)
  })

  it('has only new words while there are any, even fewer than five', () => {
    for (const w of unit.words.slice(0, -2)) answer(unit, w.da, [false])
    expect(startRound(unit).map((i) => i.word)).toEqual(unit.words.slice(-2))
  })

  it('then brings back only words that were wrong more than half of the time, worst first', () => {
    for (const w of unit.words) answer(unit, w.da, [true])
    expect(startRound(unit)).toEqual([])
    const [half, mostly, always] = unit.words
    answer(unit, half.da, [false])
    answer(unit, mostly.da, [false, false])
    answer(unit, always.da, [false, false, false, false])
    expect(errorRate(half)).toBe(0.5)
    expect(startRound(unit).map((i) => i.word)).toEqual([always, mostly])
    expect(learnCounts(unit)).toMatchObject({ fresh: 0, tricky: 2 })
    answer(unit, mostly.da, [true])
    expect(startRound(unit).map((i) => i.word)).toEqual([always])
  })

  it('remembers the last ten answers', () => {
    answer(unit, unit.words[0].da, [...Array(10).fill(false), ...Array(6).fill(true)])
    expect(answerHistory(wordId(unit.id, unit.words[0].da))).toBe('0000111111')
  })
})

describe('the hint button', () => {
  it('shows the first letters and the length', () => {
    expect(letterHint({ da: 'bil', en: 'car', gender: 'en' })).toBe('e_ b__')
    expect(letterHint({ da: 'at spise', en: 'to eat' })).toBe('at s____')
  })

  it('grades a right answer after a hint as wrong', () => {
    const right = { verdict: 'correct' as const, expected: 'en bil' }
    expect(afterHint(right, false).verdict).toBe('correct')
    expect(afterHint(right, true)).toMatchObject({ verdict: 'wrong', withHint: true })
    expect(afterHint({ verdict: 'wrong', expected: 'en bil' }, true).verdict).toBe('wrong')
  })
})

describe('memoryHint', () => {
  it('tells words with the same meaning apart', () => {
    const du = { da: 'du', en: 'you' }
    const u = { ...unit, words: [du, { da: 'I', en: 'you' }, { da: 'hun', en: 'she' }] }
    expect(memoryHint(u, du)).toBe('not: I')
    expect(memoryHint(u, u.words[2])).toBeUndefined()
  })
})

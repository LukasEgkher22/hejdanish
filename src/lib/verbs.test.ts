import { describe, expect, it } from 'vitest'
import { VERBS } from '../data/dtg1Lists'
import { checkAnswer } from './check'
import { formAnswers, formsOf, verbType } from './verbs'

describe('verb trainer', () => {
  it('sorts verbs into types', () => {
    const byInf = (inf: string) => VERBS.find((v) => v.inf === inf)!
    expect(verbType(byInf('arbejde'))).toBe(1)
    expect(verbType(byInf('bo'))).toBe(1)
    expect(verbType(byInf('læse'))).toBe(2)
    expect(verbType(byInf('være'))).toBe('irregular')
    expect(verbType(byInf('gå'))).toBe('irregular')
  })

  it('accepts the perfect with and without the auxiliary', () => {
    const se = VERBS.find((v) => v.inf === 'se')!
    expect(checkAnswer('har set', formAnswers(se, 'perfect')).verdict).toBe('correct')
    expect(checkAnswer('set', formAnswers(se, 'perfect')).verdict).toBe('correct')
    const gaa = VERBS.find((v) => v.inf === 'gå')!
    expect(checkAnswer('er gået', formAnswers(gaa, 'perfect')).verdict).toBe('correct')
  })

  it('has an answer for every form of every verb', () => {
    for (const v of VERBS) {
      for (const f of formsOf(v)) {
        const answers = formAnswers(v, f)
        expect(answers.length).toBeGreaterThan(0)
        expect(answers[0]).not.toBe('-')
      }
    }
  })
})

import { describe, expect, it } from 'vitest'
import { UNITS } from '../data/units'
import { TRAINER_VERBS as VERBS } from '../data/verbs'
import { checkAnswer } from './check'
import { formAnswers, formsOf, verbsFor, verbType } from './verbs'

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

  it('has every verb of the units’ word lists, in the right module', () => {
    const missing: string[] = []
    for (const u of UNITS) {
      const module = u.book?.startsWith('Danish to Go 2') ? 2 : u.book?.startsWith('Danish to Go 4') ? 4 : 1
      const known = new Set(verbsFor(module).map((v) => v.inf.split(' ')[0]))
      for (const w of u.words) {
        const verb = w.da.match(/^at (\S+)/)?.[1]
        if (verb && !known.has(verb)) missing.push(`${u.id}: ${w.da}`)
      }
    }
    expect(missing).toEqual([])
  })

  it('lists every verb once and filters by module', () => {
    expect(new Set(VERBS.map((v) => v.inf)).size).toBe(VERBS.length)
    expect(verbsFor('both')).toHaveLength(VERBS.length)
    const has = (module: 1 | 2, inf: string) => verbsFor(module).some((v) => v.inf === inf)
    expect([has(1, 'købe'), has(2, 'købe')]).toEqual([true, false])
    expect([has(1, 'savne'), has(2, 'savne')]).toEqual([false, true])
    expect([has(1, 'få'), has(2, 'få')]).toEqual([true, true])
    expect(verbsFor(2, true).every((v) => verbType(v) === 'irregular')).toBe(true)
  })

  it('accepts a second correct past form', () => {
    const nyse = VERBS.find((v) => v.inf === 'nyse')!
    expect(checkAnswer('nyste', formAnswers(nyse, 'past')).verdict).toBe('correct')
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

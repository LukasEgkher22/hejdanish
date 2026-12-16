import { describe, expect, it } from 'vitest'
import { UNITS } from '../data/units'
import { checkSentence } from './check'
import { CONTENT } from './content'
import { sentences } from './content/sentences'

describe('sentences', () => {
  it('writes out all combinations, also nested ones', () => {
    expect(sentences('{Anna|Hun} bor {|her }i Odense.')).toEqual([
      'Anna bor i Odense.',
      'Anna bor her i Odense.',
      'Hun bor i Odense.',
      'Hun bor her i Odense.',
    ])
    expect(sentences('Han havde besøg{| af en ven{| fra Polen}}.')).toHaveLength(3)
  })
})

describe('checkSentence', () => {
  const question = {
    full: sentences('{Anna|Hun} arbejder som lærer i tre timer.'),
    answers: ['lærer', 'som lærer'],
    almost: { answers: ['en lærer'], hint: 'No article.' },
  }

  it('wants a full sentence and tells right facts from wrong ones', () => {
    expect(checkSentence('hun arbejder som lærer i tre timer', question).verdict).toBe('correct')
    expect(checkSentence('lærer', question)).toMatchObject({ verdict: 'almost', expected: 'Anna arbejder som lærer i tre timer.' })
    expect(checkSentence('Hun arbejder som lærer i 3 timer', question).hint).toContain('in words')
    expect(checkSentence('Anna er en lærer', question).hint).toBe('No article.')
    expect(checkSentence('Jeg tror, hun er lærer', question).verdict).toBe('almost')
    expect(checkSentence('Hun er ikke lærer', question).verdict).toBe('wrong')
    expect(checkSentence('Hun arbejder som tjener i tre timer', question).verdict).toBe('wrong')
  })

  it('works for every story question', () => {
    for (const unit of UNITS) {
      for (let i = 0; i < 60; i++) {
        for (const q of CONTENT[unit.id]?.story?.().questions ?? []) {
          if (!q.full) {
            // Only "find the verb in the text" asks for a single word.
            expect(q.q).toContain('Find verbet')
            continue
          }
          const { full } = q
          expect(full[0], q.q).toMatch(/^["\p{Lu}].* .*\.$/u)
          for (const s of full) expect(s, q.q).not.toMatch(/[{}]|undefined| [.,]/)
          expect(checkSentence(full[full.length - 1], { ...q, full }).verdict, q.q).toBe('correct')
          // Short answers are never called wrong, and most are not enough.
          for (const a of q.answers) expect(checkSentence(a, { ...q, full }).verdict, `${q.q} ${a}`).not.toBe('wrong')
        }
      }
    }
  }, 60_000)
})

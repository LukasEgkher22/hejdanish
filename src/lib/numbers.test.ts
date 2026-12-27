import { describe, expect, it } from 'vitest'
import { acceptedDanishNumbers, acceptedDanishOrdinals, englishOrdinal, numberToDanish, ordinalToDanish, yearToDanish } from './numbers'
import { generateNumberCloze, randomBeginnerItem } from './numberExercises'
import { checkAnswer } from './check'

describe('numberToDanish', () => {
  it.each([
    [0, 'nul'],
    [7, 'syv'],
    [13, 'tretten'],
    [20, 'tyve'],
    [21, 'enogtyve'],
    [35, 'femogtredive'],
    [42, 'toogfyrre'],
    [50, 'halvtreds'],
    [67, 'syvogtres'],
    [70, 'halvfjerds'],
    [88, 'otteogfirs'],
    [99, 'nioghalvfems'],
    [100, 'et hundrede'],
    [101, 'et hundrede og en'],
    [245, 'to hundrede og femogfyrre'],
    [1000, 'et tusind'],
    [1005, 'et tusind og fem'],
    [2026, 'to tusind og seksogtyve'],
  ])('%i → %s', (n, expected) => {
    expect(numberToDanish(n)).toBe(expected)
  })

  it('rejects numbers out of range', () => {
    expect(() => numberToDanish(10000)).toThrow()
    expect(() => numberToDanish(-1)).toThrow()
  })

  it('says years the Danish way', () => {
    expect(yearToDanish(1984)).toBe('nitten hundrede og fireogfirs')
    expect(yearToDanish(1900)).toBe('nitten hundrede')
    expect(yearToDanish(2026)).toBe('to tusind og seksogtyve')
  })

  it('accepts hundrede without "et"', () => {
    expect(acceptedDanishNumbers(100)).toContain('hundrede')
  })
})

describe('checkAnswer', () => {
  it('accepts words with or without the accent on é', () => {
    expect(checkAnswer('på cafe', ['på café']).verdict).toBe('correct')
    expect(checkAnswer('en god idé', ['en god ide']).verdict).toBe('correct')
  })

  it('ignores case, spaces and punctuation', () => {
    expect(checkAnswer('  Hedder! ', ['hedder']).verdict).toBe('correct')
  })

  it('accepts numbers written without spaces', () => {
    expect(checkAnswer('tohundredeogfemogfyrre', acceptedDanishNumbers(245)).verdict).toBe('correct')
  })

  it('marks ae/oe/aa as almost and explains why', () => {
    const result = checkAnswer('broedre', ['brødre'])
    expect(result.verdict).toBe('almost')
    expect(result.hint).toMatch(/æ, ø and å/)
  })

  it('marks a single typo in a longer word as almost', () => {
    expect(checkAnswer('kollgea', ['kollega']).verdict).toBe('wrong')
    expect(checkAnswer('kolega', ['kollega']).verdict).toBe('almost')
  })

  it('marks a wrong answer as wrong', () => {
    expect(checkAnswer('kat', ['hund']).verdict).toBe('wrong')
  })
})

describe('ordinalToDanish', () => {
  it.each([
    [1, 'første'],
    [2, 'anden'],
    [3, 'tredje'],
    [6, 'sjette'],
    [11, 'ellevte'],
    [12, 'tolvte'],
    [20, 'tyvende'],
    [21, 'enogtyvende'],
    [24, 'fireogtyvende'],
    [29, 'niogtyvende'],
    [30, 'tredivte'],
    [31, 'enogtredivte'],
  ])('%i → %s', (n, expected) => {
    expect(ordinalToDanish(n)).toBe(expected)
  })

  it('rejects ordinals out of range', () => {
    expect(() => ordinalToDanish(0)).toThrow()
    expect(() => ordinalToDanish(32)).toThrow()
  })

  it('accepts "den" and "andet"', () => {
    expect(checkAnswer('den femte', acceptedDanishOrdinals(5)).verdict).toBe('correct')
    expect(checkAnswer('andet', acceptedDanishOrdinals(2)).verdict).toBe('correct')
  })

  it('labels English ordinals', () => {
    expect([1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 31].map(englishOrdinal)).toEqual([
      '1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '23rd', '31st',
    ])
  })
})

describe('generated number exercises', () => {
  it('builds gap sentences with valid answers', () => {
    for (let i = 0; i < 200; i++) {
      for (const c of generateNumberCloze(3)) {
        expect(c.text).toContain('___')
        expect(c.answers.length).toBeGreaterThan(0)
        expect(c.answers.every((a) => a.length > 0)).toBe(true)
      }
    }
  })

  it('makes numbers that fit the generator', () => {
    for (let i = 0; i < 500; i++) {
      const item = randomBeginnerItem()
      expect(item.answers).toContain(item.say)
    }
  })
})

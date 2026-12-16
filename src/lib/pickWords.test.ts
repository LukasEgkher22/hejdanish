import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Unit } from '../data/types'

const unit: Unit = {
  id: 'test',
  title: 'Test',
  titleEn: 'Test',
  level: 'A1',
  emoji: '🧪',
  grammar: { title: '', points: [] },
  words: Array.from({ length: 20 }, (_, i) => ({ da: `ord${i}`, en: `word ${i}` })),
  cloze: [],
  questions: [],
}

describe('pickWords', () => {
  // A fresh copy of the modules, so every test starts without saved words.
  let pickWords: typeof import('./exercises').pickWords
  let srs: typeof import('./srs')
  let wordId: typeof import('../data/units').wordId
  beforeEach(async () => {
    vi.resetModules()
    ;({ pickWords } = await import('./exercises'))
    srs = await import('./srs')
    ;({ wordId } = await import('../data/units'))
  })

  const start = new Date('2026-12-16T10:00:00').getTime()
  /** Plays a lesson and returns its words. */
  function lesson(n: number, verdict: 'correct' | 'wrong' = 'correct'): string[] {
    const words = pickWords(unit, 5).map((w) => w.da)
    words.forEach((da) => srs.review(wordId(unit.id, da), srs.gradeFor(verdict), new Date(start + n * 600_000)))
    return words
  }

  it('brings at least three new words per lesson while there are any', () => {
    const seen = new Set<string>()
    for (let n = 0; n < 5; n++) {
      const words = lesson(n)
      expect(new Set(words).size).toBe(5)
      expect(words.filter((w) => !seen.has(w)).length).toBeGreaterThanOrEqual(3)
      words.forEach((w) => seen.add(w))
    }
  })

  it('asks every word twice before any word a third time', () => {
    const asked: Record<string, number> = {}
    for (let n = 0; n < 8; n++) for (const w of lesson(n)) asked[w] = (asked[w] ?? 0) + 1
    expect(Object.keys(asked)).toHaveLength(20)
    expect(Object.values(asked).every((times) => times === 2)).toBe(true)
  })

  it('drops a word that was right twice, even if it was wrong in between', () => {
    const id = wordId(unit.id, 'ord0')
    for (const verdict of ['correct', 'wrong', 'correct'] as const) srs.review(id, srs.gradeFor(verdict), new Date(start))
    expect(srs.timesRight(id)).toBe(2)
    for (let i = 0; i < 50; i++) expect(pickWords(unit, 5).map((w) => w.da)).not.toContain('ord0')
  })

  it('keeps asking a word that was wrong', () => {
    const wrong = lesson(0, 'wrong')
    const next = [...lesson(1), ...lesson(2), ...lesson(3)]
    expect(wrong.every((w) => next.includes(w))).toBe(true)
  })
})

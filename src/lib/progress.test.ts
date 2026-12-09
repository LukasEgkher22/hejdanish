import { describe, expect, it } from 'vitest'
import { asProgress, mergeProgress, type Progress, type StoredCard } from './progress'

const card = (lastReview: string | undefined, reps: number): StoredCard => ({
  due: '2026-12-20T00:00:00.000Z',
  last_review: lastReview,
  reps,
})

describe('mergeProgress', () => {
  it('keeps words from both sides', () => {
    const a: Progress = { cards: { 'mad:æble': card('2026-12-01T10:00:00Z', 2) }, stats: null }
    const b: Progress = { cards: { 'tal:to': card('2026-12-02T10:00:00Z', 1) }, stats: null }
    expect(Object.keys(mergeProgress(a, b).cards).sort()).toEqual(['mad:æble', 'tal:to'])
  })

  it('takes the more recently reviewed card for the same word', () => {
    const older = card('2026-12-01T10:00:00Z', 5)
    const newer = card('2026-12-03T10:00:00Z', 3)
    expect(mergeProgress({ cards: { w: older }, stats: null }, { cards: { w: newer }, stats: null }).cards.w).toBe(newer)
    expect(mergeProgress({ cards: { w: newer }, stats: null }, { cards: { w: older }, stats: null }).cards.w).toBe(newer)
  })

  it('keeps the stats with more answers', () => {
    const few = { answered: 10, correct: 8, streak: 2, lastDay: '2026-12-08' }
    const many = { answered: 50, correct: 40, streak: 5, lastDay: '2026-12-07' }
    expect(mergeProgress({ cards: {}, stats: few }, { cards: {}, stats: many }).stats).toBe(many)
    expect(mergeProgress({ cards: {}, stats: many }, { cards: {}, stats: null }).stats).toBe(many)
  })

  it('turns missing or broken online data into empty progress', () => {
    expect(asProgress(null)).toEqual({ cards: {}, stats: null })
    expect(asProgress({ cards: 'oops' })).toEqual({ cards: {}, stats: null })
  })
})

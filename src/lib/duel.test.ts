import { describe, expect, it } from 'vitest'
import { DUEL_WIN, duelItem, duelNumber, newDuelCode, parseDuelCode, Referee } from './duel'
import { cardinalItem, ordinalItem } from './numberExercises'

const n = { value: 47, kind: 'number' as const }

describe('duel codes', () => {
  it('makes readable codes and parses typed ones', () => {
    for (let i = 0; i < 50; i++) {
      const code = newDuelCode()
      expect(code).toMatch(/^[A-Z2-9]{4}$/)
      expect(parseDuelCode(code.toLowerCase())).toBe(code)
    }
    expect(parseDuelCode(' k7p2 ')).toBe('K7P2')
    expect(parseDuelCode('K7P')).toBeNull()
    expect(parseDuelCode('O1AB')).toBeNull()
  })
})

describe('duel numbers', () => {
  it('rebuilds the same exercise on both sides', () => {
    for (const item of [cardinalItem(47), cardinalItem(1984, true), cardinalItem(1984), ordinalItem(5)]) {
      expect(duelItem(duelNumber(item))).toEqual(item)
    }
  })
})

describe('referee', () => {
  it('gives the point to the first correct answer only', () => {
    const ref = new Referee(['a', 'b'])
    ref.nextRound(n)
    expect(ref.handle({ t: 'solved', round: 1, userId: 'b' })).toEqual({ t: 'point', round: 1, winner: 'b', scores: { a: 0, b: 1 } })
    expect(ref.handle({ t: 'solved', round: 1, userId: 'a' })).toBeNull()
    expect(ref.scores).toEqual({ a: 0, b: 1 })
  })

  it('ignores messages for another round or from strangers', () => {
    const ref = new Referee(['a', 'b'])
    ref.nextRound(n)
    ref.handle({ t: 'solved', round: 1, userId: 'a' })
    ref.nextRound(n)
    expect(ref.handle({ t: 'solved', round: 1, userId: 'b' })).toBeNull()
    expect(ref.handle({ t: 'solved', round: 2, userId: 'x' })).toBeNull()
    expect(ref.handle({ t: 'solved', round: 2, userId: 'b' })?.t).toBe('point')
  })

  it('skips the number without a point when both give up', () => {
    const ref = new Referee(['a', 'b'])
    ref.nextRound(n)
    expect(ref.handle({ t: 'pass', round: 1, userId: 'a' })).toBeNull()
    expect(ref.handle({ t: 'pass', round: 1, userId: 'a' })).toBeNull()
    expect(ref.handle({ t: 'pass', round: 1, userId: 'b' })).toEqual({ t: 'point', round: 1, winner: null, scores: { a: 0, b: 0 } })
  })

  it('still lets the other player win the number after one gave up', () => {
    const ref = new Referee(['a', 'b'])
    ref.nextRound(n)
    ref.handle({ t: 'pass', round: 1, userId: 'a' })
    expect(ref.handle({ t: 'solved', round: 1, userId: 'b' })?.t).toBe('point')
  })

  it(`ends the game at ${DUEL_WIN} points`, () => {
    const ref = new Referee(['a', 'b'])
    for (let i = 0; i < DUEL_WIN; i++) {
      expect(ref.finish()).toBeNull()
      ref.nextRound(n)
      ref.handle({ t: 'solved', round: ref.round, userId: 'a' })
    }
    expect(ref.finish()).toEqual({ t: 'end', winner: 'a', scores: { a: DUEL_WIN, b: 0 } })
  })
})

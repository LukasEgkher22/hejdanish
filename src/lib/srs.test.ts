import { createEmptyCard, fsrs, generatorParameters, type Card } from 'ts-fsrs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { isLearned, Rating, reloadCards, resetAll, review } from './srs'
import { save } from './storage'

const at = (day: number, hour = 12, minute = 0) => new Date(2026, 11, day, hour, minute)
const ID = 'dtg1-p1:tak'

beforeEach(resetAll)
afterEach(() => vi.unstubAllGlobals())

describe('learned', () => {
  it('needs right answers on two different days', () => {
    review(ID, Rating.Good, at(1))
    review(ID, Rating.Good, at(1, 12, 10))
    review(ID, Rating.Good, at(1, 20))
    expect(isLearned(ID)).toBe(false)
    review(ID, Rating.Good, at(2, 8))
    expect(isLearned(ID)).toBe(true)
  })

  it('also works with one right answer per day', () => {
    review(ID, Rating.Good, at(1))
    expect(isLearned(ID)).toBe(false)
    review(ID, Rating.Good, at(2))
    expect(isLearned(ID)).toBe(true)
  })

  it('is lost with a wrong answer until the word was right on two days again', () => {
    review(ID, Rating.Good, at(1))
    review(ID, Rating.Good, at(2))
    review(ID, Rating.Again, at(4))
    expect(isLearned(ID)).toBe(false)
    review(ID, Rating.Good, at(5))
    review(ID, Rating.Good, at(5, 13))
    expect(isLearned(ID)).toBe(false)
    review(ID, Rating.Good, at(7))
    expect(isLearned(ID)).toBe(true)
  })

  it('is neither given nor taken by a typo', () => {
    review(ID, Rating.Good, at(1))
    review(ID, Rating.Good, at(1, 13))
    review(ID, Rating.Hard, at(3))
    expect(isLearned(ID)).toBe(false)
    review(ID, Rating.Good, at(6))
    review(ID, Rating.Hard, at(20))
    expect(isLearned(ID)).toBe(true)
  })

  it('judges older cards by their last interval', () => {
    const data = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => data.set(k, v),
      removeItem: (k: string) => data.delete(k),
    })
    const s = fsrs(generatorParameters({ enable_fuzz: false }))
    const good = (card: Card, when: Date): Card => s.next(card, when, Rating.Good).card
    const sameDay = good(good(createEmptyCard<Card>(at(1)), at(1)), at(1, 12, 10))
    const nextDay = good(sameDay, at(4))
    save('cards', { same: sameDay, later: nextDay })
    reloadCards()
    expect(isLearned('same')).toBe(false)
    expect(isLearned('later')).toBe(true)
    review('same', Rating.Good, at(3))
    expect(isLearned('same')).toBe(true)
  })
})

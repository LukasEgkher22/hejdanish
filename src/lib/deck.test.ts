import { beforeEach, describe, expect, it, vi } from 'vitest'
import { answerCard, drawCards } from './deck'
import { pick, pickSome } from './random'

const items = ['a', 'b', 'c', 'd', 'e', 'f']
const key = (s: string) => `test|${s}`

describe('deck', () => {
  beforeEach(() => {
    const stored = new Map<string, string>()
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => stored.get(k) ?? null,
      setItem: (k: string, v: string) => stored.set(k, v),
      removeItem: (k: string) => stored.delete(k),
    })
  })

  const ask = (right: (card: string) => boolean) => {
    const [card] = drawCards(items, key, 1)
    answerCard(key(card), right(card))
    return card
  }

  it('asks every card once, then every card again, then starts over', () => {
    for (let round = 0; round < 4; round++) {
      expect(new Set(items.map(() => ask(() => true))).size).toBe(items.length)
    }
  })

  it('keeps a card in until it was right twice', () => {
    for (let i = 0; i < 12; i++) ask((card) => card !== 'a')
    // Everything else is out, so only "a" is left.
    expect([ask(() => true), ask(() => true)]).toEqual(['a', 'a'])
    expect(drawCards(items, key, 6)).toHaveLength(6)
  })

  it('fills up from the finished cards without drawing one twice', () => {
    for (let i = 0; i < 12; i++) ask((card) => card !== 'a')
    expect(new Set(drawCards(items, key, 4)).size).toBe(4)
  })
})

describe('pick', () => {
  const countries = Array.from({ length: 12 }, (_, i) => ({ name: `land${i}` }))

  it('does not repeat an item before most of the others had a turn', () => {
    const picked = Array.from({ length: 200 }, () => pick(countries).name)
    picked.forEach((name, i) => expect(picked.slice(Math.max(0, i - 8), i)).not.toContain(name))
    expect(new Set(picked).size).toBe(12)
  })

  it('also works for filtered lists and several at once', () => {
    const first = pickSome(countries, 4)
    const next = pickSome(countries.filter((c) => c !== first[0]), 4)
    expect(new Set([...first, ...next]).size).toBe(8)
  })
})

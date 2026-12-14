import { describe, expect, it } from 'vitest'
import { markDifferences } from './check'
import { cardinalItem, ordinalItem } from './numberExercises'
import { numberDrawer } from './numberRanges'
import { isGameCorrect, type GameItem } from './games'
import type { NumberItem } from './numberExercises'
import { formatRaceTime, isValidRaceTime, isValidUsername } from './race'

/** Only exactly right answers count in a game. */
const isRaceCorrect = (input: string, n: NumberItem) =>
  isGameCorrect(input, { instruction: '', prompt: n.display, answers: n.answers } satisfies GameItem)

describe('race rules', () => {
  it('counts only exactly right answers', () => {
    expect(isRaceCorrect('syvogfyrre', cardinalItem(47))).toBe(true)
    expect(isRaceCorrect('Syvogfyrre!', cardinalItem(47))).toBe(true)
    expect(isRaceCorrect('syvogfyre', cardinalItem(47))).toBe(false)
    expect(isRaceCorrect('femte', ordinalItem(5))).toBe(true)
    expect(isRaceCorrect('fem', ordinalItem(5))).toBe(false)
  })

  it('counts a year written as a number as wrong', () => {
    const year = cardinalItem(1984, true)
    expect(isRaceCorrect('nitten hundrede og fireogfirs', year)).toBe(true)
    expect(isRaceCorrect('et tusind ni hundrede og fireogfirs', year)).toBe(false)
  })

  it('refuses impossible times', () => {
    expect(isValidRaceTime(9_999)).toBe(false)
    expect(isValidRaceTime(10_000)).toBe(true)
    expect(isValidRaceTime(42_317)).toBe(true)
    expect(isValidRaceTime(3_600_001)).toBe(false)
    expect(isValidRaceTime(12_000.5)).toBe(false)
  })

  it('formats times', () => {
    expect(formatRaceTime(42_317)).toBe('42.3 s')
    expect(formatRaceTime(9_990)).toBe('9.9 s')
    expect(formatRaceTime(65_200)).toBe('1:05.2')
    expect(formatRaceTime(600_000)).toBe('10:00.0')
  })

  it('checks usernames', () => {
    expect(isValidUsername('lukas_22')).toBe(true)
    expect(isValidUsername('lu')).toBe(false)
    expect(isValidUsername('søren')).toBe(false)
    expect(isValidUsername('two words')).toBe(false)
    expect(isValidUsername('a'.repeat(21))).toBe(false)
  })
})

describe('mix drawer', () => {
  it('draws every kind of number without repeating the last few', () => {
    const draw = numberDrawer()
    const items = Array.from({ length: 50 }, draw)
    const kinds = new Set(items.map((i) => i.kind))
    expect(kinds).toEqual(new Set(['number', 'year', 'ordinal']))
    for (let i = 1; i < items.length; i++) {
      expect(items.slice(Math.max(0, i - 8), i).map((x) => x.display)).not.toContain(items[i].display)
    }
  })
})

describe('markDifferences', () => {
  const show = (segments: { text: string; differs: boolean }[]) =>
    segments.map((s) => (s.differs ? `[${s.text}]` : s.text)).join('')

  // With a double letter either one can be the missing or extra one; the first is marked.
  it('marks a missing letter in the right answer', () => {
    const { given, expected } = markDifferences('syvogfyre', ['syvogfyrre'])
    expect(show(given)).toBe('syvogfyre')
    expect(show(expected)).toBe('syvogfy[r]re')
  })

  it('marks wrong letters on both sides', () => {
    const { given, expected } = markDifferences('halvtres', ['halvtreds'])
    expect(show(given)).toBe('halvtres')
    expect(show(expected)).toBe('halvtre[d]s')
    const swapped = markDifferences('femoghalvfjers', ['femoghalvfjerds'])
    expect(show(swapped.expected)).toBe('femoghalvfjer[d]s')
    const wrong = markDifferences('seksoghalvfems', ['syvoghalvfems'])
    expect(show(wrong.given)).toBe('s[eks]oghalvfems')
    expect(show(wrong.expected)).toBe('s[yv]oghalvfems')
  })

  it('marks extra letters in what was written', () => {
    expect(show(markDifferences('femmte', ['femte']).given)).toBe('fe[m]mte')
  })

  it('compares with the closest accepted answer', () => {
    const { expected } = markDifferences('et hundrede og fem', ['hundrede og fem', 'et hundrede og fem'])
    expect(show(expected)).toBe('et hundrede og fem')
  })
})

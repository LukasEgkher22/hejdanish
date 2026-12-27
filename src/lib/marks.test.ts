import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Unit } from '../data/types'

const unit: Unit = {
  id: 'test',
  title: 'Test',
  titleEn: 'Test',
  level: 'A1',
  emoji: '🧪',
  grammar: { title: '', points: [] },
  words: Array.from({ length: 10 }, (_, i) => ({ da: `ord${i}`, en: `word ${i}` })),
  cloze: [],
  questions: [],
}

describe('marks', () => {
  // Fresh modules, so every test starts without saved words or marks.
  let marks: typeof import('./marks')
  let learn: typeof import('./learn')
  let exercises: typeof import('./exercises')
  let words: typeof import('./words')
  beforeEach(async () => {
    vi.resetModules()
    marks = await import('./marks')
    learn = await import('./learn')
    exercises = await import('./exercises')
    words = await import('./words')
  })

  it('keeps well-known words out of the new words and the practice', () => {
    marks.setMarks(unit.words.slice(0, 8), 'known')
    expect(learn.learnCounts(unit).fresh).toBe(2)
    expect(learn.startRound(unit).map((i) => i.word.da).sort()).toEqual(['ord8', 'ord9'])
    expect(exercises.pickWords(unit, 2).map((w) => w.da).sort()).toEqual(['ord8', 'ord9'])
    // When nothing else is left, well-known words still fill a lesson.
    expect(exercises.pickWords(unit, 5)).toHaveLength(5)
  })

  it('brings words marked tricky back once the new words are done', () => {
    marks.setMarks(unit.words.slice(0, 9), 'known')
    marks.setMark(unit.words[9], 'tricky')
    expect(learn.learnCounts(unit)).toMatchObject({ fresh: 0, tricky: 1 })
    expect(learn.startRound(unit).map((i) => i.word.da)).toEqual(['ord9'])
  })

  it('counts a well-known word as learned, and removing the mark undoes it', () => {
    marks.setMark(unit.words[0], 'known')
    expect(words.isWordLearned(unit.words[0])).toBe(true)
    expect(words.wordCategory(unit.words[0])).toBe('known')
    marks.setMark(unit.words[0], null)
    expect(words.isWordLearned(unit.words[0])).toBe(false)
    expect(words.wordCategory(unit.words[0])).toBe('new')
  })
})

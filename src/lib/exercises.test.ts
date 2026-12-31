import { describe, expect, it } from 'vitest'
import { UNITS, WORD_ALIASES } from '../data/units'
import { buildSession, checkWord } from './exercises'
import { CONTENT } from './content'
import { timeToDanish } from './content/tid'
import { unitDrills, unitQuestions } from './questions'
import { checkAnswer } from './check'

const apple = { da: 'æble', en: 'apple', gender: 'et' as const }

describe('checkWord', () => {
  it('needs the article for nouns', () => {
    expect(checkWord('et æble', apple).verdict).toBe('correct')
    expect(checkWord('æble', apple).verdict).toBe('almost')
    expect(checkWord('en æble', apple).verdict).toBe('wrong')
    expect(checkWord('en æble', apple).hint).toMatch(/et-word/)
  })

  it('accepts other spellings, and treats an article before a job title as almost', () => {
    const midwife = { da: 'jordemoder', en: 'midwife', alt: ['jordemor'] }
    expect(checkWord('jordemor', midwife).verdict).toBe('correct')
    expect(checkWord('en jordemoder', midwife).verdict).toBe('almost')
    expect(checkWord('en jordemoder', midwife).hint).toMatch(/without the article/)
  })

  it('accepts verbs with or without "at"', () => {
    const word = { da: 'at løbe', en: 'to run' }
    expect(checkWord('løbe', word).verdict).toBe('correct')
    expect(checkWord('at løbe', word).verdict).toBe('correct')
  })
})

describe('timeToDanish', () => {
  it.each([
    [15, 0, 'tre'],
    [13, 0, 'et'],
    [15, 15, 'kvart over tre'],
    [15, 30, 'halv fire'],
    [8, 45, 'kvart i ni'],
    [12, 30, 'halv et'],
    [10, 10, 'ti over ti'],
    [10, 50, 'ti i elleve'],
    [23, 40, 'tyve i tolv'],
  ])('%i:%i → %s', (h, m, expected) => {
    expect(timeToDanish(h, m)[0]).toBe(expected)
  })

  it('also accepts "over halv" and "i halv"', () => {
    expect(timeToDanish(12, 35)).toContain('fem minutter over halv et')
    expect(timeToDanish(12, 35)).toContain('fem over halv et')
    expect(timeToDanish(9, 25)).toContain('fem i halv ti')
    expect(timeToDanish(9, 20)).toContain('ti minutter i halv ti')
    expect(timeToDanish(9, 40)).toContain('ti over halv ti')
    expect(timeToDanish(9, 10)).not.toContain('tyve i halv ti')
    expect(timeToDanish(9, 50)).not.toContain('tyve over halv ti')
  })
})

describe('sessions', () => {
  it('only contains typed exercises and works for every unit', () => {
    for (const unit of UNITS) {
      for (let i = 0; i < 20; i++) {
        const session = buildSession(unit)
        expect(session.length).toBeGreaterThanOrEqual(10)
        for (const ex of session) {
          expect(['toDanish', 'cloze', 'question', 'number', 'wordBank']).toContain(ex.kind)
          if (ex.kind === 'wordBank') {
            expect(ex.bank.gaps.length).toBeGreaterThan(0)
            for (const gap of ex.bank.gaps) expect(gap.answers[0]).toBeTruthy()
          } else if (ex.kind !== 'toDanish') expect(ex.answers.length).toBeGreaterThan(0)
        }
      }
    }
  })

  it('asks Danish questions with a Danish answer', () => {
    const tid = UNITS.find((u) => u.id === 'dtg1-tid')!
    for (let i = 0; i < 100; i++) {
      for (const q of unitQuestions(tid, 3)) {
        expect(checkAnswer(q.answers[0], q.answers).verdict).toBe('correct')
      }
    }
  })
})

describe('generated content', () => {
  it('builds stories and drills for every unit whose answers all check out', () => {
    for (const unit of UNITS) {
      const content = CONTENT[unit.id]
      if (!content) continue
      for (let i = 0; i < 150; i++) {
        if (content.story) {
          const story = content.story()
          expect(story.da.length).toBe(story.en.length)
          expect(story.questions.length).toBeGreaterThanOrEqual(4)
          for (const q of story.questions) expect(checkAnswer(q.answers[0], q.answers).verdict).toBe('correct')
        }
        for (const c of unitDrills(unit, 3)) {
          expect(c.text).toContain('___')
          expect(checkAnswer(c.answers[0], c.answers).verdict).toBe('correct')
        }
        for (const q of unitQuestions(unit, 2)) expect(q.answers[0]).toBeTruthy()
      }
    }
  })

  it('ends a session with the story questions together', () => {
    for (const unit of UNITS.filter((u) => CONTENT[u.id]?.story)) {
      const session = buildSession(unit)
      const story = session.filter((e) => e.kind === 'question' && e.story)
      expect(story.length).toBe(4)
      expect(session.slice(-4)).toEqual(story)
    }
  })
})

describe('merged units', () => {
  it('maps every word of a merged unit to a word that still exists', () => {
    const ids = new Set(UNITS.flatMap((u) => u.words.map((w) => `${u.id}:${w.da}`)))
    for (const [from, to] of Object.entries(WORD_ALIASES)) {
      expect(ids.has(from)).toBe(false)
      expect(ids.has(to)).toBe(true)
    }
  })
})

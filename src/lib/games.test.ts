import { describe, expect, it } from 'vitest'
import { fillGap, GAME_TOPICS, isGameCorrect, solutionOf, topicById, WORD_TOPICS } from './games'

const ALL = [...GAME_TOPICS, ...WORD_TOPICS]

describe('game topics', () => {
  it('have unique ids the database accepts', () => {
    const ids = ALL.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]{1,40}$/)
    expect(WORD_TOPICS.length).toBeGreaterThan(3)
  })

  it('make questions whose own solution counts as correct', () => {
    for (const topic of ALL) {
      const draw = topic.drawer()
      for (let i = 0; i < 40; i++) {
        const item = draw()
        expect(item.prompt, topic.id).toBeTruthy()
        expect(item.answers.length, `${topic.id}: ${item.prompt}`).toBeGreaterThan(0)
        expect(isGameCorrect(item.answers[0], item), `${topic.id}: ${item.prompt} → ${item.answers[0]}`).toBe(true)
        expect(solutionOf(item)).toBeTruthy()
      }
    }
  })

  it("don't repeat a question right away", () => {
    for (const topic of GAME_TOPICS) {
      const draw = topic.drawer()
      let last = ''
      for (let i = 0; i < 30; i++) {
        const item = draw()
        const key = item.prompt + item.sub
        expect(key, topic.id).not.toBe(last)
        last = key
      }
    }
  })

  it('need en/et for nouns in the word games', () => {
    const topic = WORD_TOPICS.find((t) => t.drawer()().answers.length > 0)!
    const draw = topic.drawer()
    for (let i = 0; i < 40; i++) {
      const item = draw()
      const first = item.answers[0]
      if (/^(en|et) /.test(first)) {
        expect(isGameCorrect(first.replace(/^(en|et) /, ''), item)).toBe(false)
        return
      }
    }
  })

  it('capitalise a pronoun that starts a sentence in the solution', () => {
    expect(fillGap('___ bor i Aarhus.', 'de')).toBe('De bor i Aarhus.')
    expect(fillGap('Mette og Lars er gift. ___ bor i Aarhus.', 'de')).toBe('Mette og Lars er gift. De bor i Aarhus.')
    expect(fillGap('Jeg så ___ i går.', 'jer')).toBe('Jeg så jer i går.')
  })

  it('accept the perfect with or without har in the verb game', () => {
    const draw = topicById('verbs')!.drawer()
    for (let i = 0; i < 200; i++) {
      const item = draw()
      if (item.sub?.startsWith('førnutid') && item.answers[0].startsWith('har ')) {
        expect(isGameCorrect(item.answers[0].slice(4), item)).toBe(true)
        return
      }
    }
    throw new Error('no perfect with har drawn')
  })
})

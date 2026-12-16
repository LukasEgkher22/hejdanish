import { describe, expect, it } from 'vitest'
import { UNITS } from '../data/units'
import { expectedDanish } from './exercises'
import { synonymHint } from './synonyms'

const word = (da: string) => UNITS.flatMap((u) => u.words).find((w) => w.da === da)!

describe('synonymHint', () => {
  it('recognises another word for the same English, with or without its article', () => {
    expect(synonymHint('et rundstykke', word('bolle'))).toContain('starts with "b"')
    expect(synonymHint('rundstykke', word('bolle'))).toContain('"b"')
    expect(synonymHint('hjemme', word('derhjemme'))).toContain('"d"')
    expect(synonymHint('at gøre', word('at lave'))).toContain('"l"')
  })

  it('leaves right answers and real mistakes alone', () => {
    expect(synonymHint('en bolle', word('bolle'))).toBeUndefined()
    expect(synonymHint('et bolle', word('bolle'))).toBeUndefined()
    expect(synonymHint('et hus', word('bolle'))).toBeUndefined()
    // The English tells these apart.
    expect(synonymHint('en kusine', word('fætter'))).toBeUndefined()
    expect(synonymHint('en farbror', word('morbror'))).toBeUndefined()
    expect(synonymHint('i teatret', word('i biografen'))).toBeUndefined()
    expect(synonymHint('rigtig', word('højre'))).toBeUndefined()
  })

  it('never gets in the way of the expected answer', () => {
    for (const w of UNITS.flatMap((u) => u.words)) expect(synonymHint(expectedDanish(w), w)).toBeUndefined()
  })
})

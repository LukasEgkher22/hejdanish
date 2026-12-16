import { describe, expect, it } from 'vitest'
import { splitSpeaker, splitTurns } from './dialog'

describe('splitSpeaker', () => {
  it('finds the speaker of a dialogue line', () => {
    expect(splitSpeaker('Søren: Hej! Klokken er 10:30.')).toEqual({ speaker: 'Søren', text: 'Hej! Klokken er 10:30.' })
    expect(splitSpeaker('The waiter: Cash or card?')).toEqual({ speaker: 'The waiter', text: 'Cash or card?' })
  })

  it('leaves narration alone', () => {
    expect(splitSpeaker('Anna og Bo er på café.')).toBeNull()
    expect(splitSpeaker('På menuen står der: en øl 50 kr.')).toBeNull()
  })
})

describe('splitTurns', () => {
  it('splits only where the speaker changes', () => {
    expect(splitTurns('Er du ny? – Ja, det ___ jeg.')).toEqual(['Er du ny?', 'Ja, det ___ jeg.'])
    expect(splitTurns('Jeg har ikke ___ sofa – jeg skal have en.')).toHaveLength(1)
    expect(splitTurns('Hvor er bogen? Jeg kan ikke finde ___.')).toHaveLength(1)
  })
})

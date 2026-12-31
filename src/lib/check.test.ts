import { describe, expect, it } from 'vitest'
import { answerInSentence } from './check'

describe('answerInSentence', () => {
  it('finds the answer in a sentence made from the question', () => {
    expect(answerInSentence('Lars er dansker', 'Lars kommer fra Danmark. Hvad er han?')).toBe('dansker')
    expect(answerInSentence('Han er dansker.', 'Lars kommer fra Danmark. Hvad er han?')).toBe('dansker')
    expect(answerInSentence('I forgårs var det lørdag', 'I dag er det mandag. Hvad dag var det i forgårs?')).toBe('lørdag')
    expect(answerInSentence('Det var lørdag', 'I dag er det mandag. Hvad dag var det i forgårs?')).toBe('lørdag')
    expect(answerInSentence('Hun hedder Anna', 'Hvad hedder hun?')).toBe('anna')
  })

  it('rejects a wrong word order or a verb that is not in the question', () => {
    expect(answerInSentence('Forgårs det var lørdag', 'I dag er det mandag. Hvad dag var det i forgårs?')).toBeNull()
    expect(answerInSentence('I forgårs lørdag', 'I dag er det mandag. Hvad dag var det i forgårs?')).toBeNull()
    expect(answerInSentence('Lars bor dansker', 'Lars kommer fra Danmark. Hvad er han?')).toBeNull()
    expect(answerInSentence('dansker', 'Lars kommer fra Danmark. Hvad er han?')).toBeNull()
  })
})

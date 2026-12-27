import { describe, expect, it } from 'vitest'
import { checkWordBank, solvedText, wordBank } from './wordBank'

describe('wordBank', () => {
  it('splits the text into pieces and gaps', () => {
    const wb = wordBank(1, 'T', 'Jeg [[bruger]] mange [[apps|programmer]] hver dag.', 'I use many apps every day.')
    expect(wb.parts).toEqual(['Jeg ', 0, ' mange ', 1, ' hver dag.'])
    expect(wb.gaps[1].answers).toEqual(['apps', 'programmer'])
    expect([...wb.bank].sort()).toEqual(['apps', 'bruger'])
    expect(solvedText(wb)).toBe('Jeg bruger mange apps hver dag.')
  })

  it('shows base forms and extra words on level 2', () => {
    const wb = wordBank(2, 'T', 'Hun [[investerede>investere]] alt.', 'She invested everything.', ['spare'])
    expect([...wb.bank].sort()).toEqual(['investere', 'spare'])
    expect(checkWordBank(wb, ['investerede']).map((r) => r.verdict)).toEqual(['correct'])
    expect(checkWordBank(wb, ['investere']).map((r) => r.verdict)).toEqual(['wrong'])
  })
})

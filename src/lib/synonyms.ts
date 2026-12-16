// Several Danish words can fit the same English prompt ("bread roll": en bolle, et rundstykke).
// Typing the other one isn't a mistake: the learner gets a hint and another try.

import type { Word } from '../data/types'
import { UNITS } from '../data/units'
import { normalize } from './check'
import { checkWord } from './exercises'

/** One meaning: "uncle (mother's brother)" → uncle + what it says in brackets. */
interface Meaning {
  text: string
  detail: string
}

function meanings(word: Word): Meaning[] {
  const isVerb = word.en.startsWith('to ')
  return word.en
    .toLowerCase()
    .split(' / ')
    .map((part) => {
      const detail = /\(([^)]*)\)/.exec(part)?.[1] ?? ''
      const text = part.replace(/\([^)]*\)/g, '').trim()
      // "to make / do" means "to make" and "to do".
      return { text: isVerb && !text.startsWith('to ') ? `to ${text}` : text, detail }
    })
    // "at / to the cinema" is one meaning, not "at".
    .filter((m) => m.text && m.text !== 'at')
}

/** Different details tell words apart: "cousin (male)" isn't "cousin (female)". */
function shareMeaning(a: Word, b: Word): boolean {
  if (a.da.startsWith('at ') !== b.da.startsWith('at ')) return false
  return meanings(a).some((x) =>
    meanings(b).some((y) => x.text === y.text && (!x.detail || !y.detail || x.detail === y.detail)),
  )
}

const ALL_WORDS = UNITS.flatMap((u) => u.words)

/** If the answer is another Danish word for the same English, a hint towards the word we want. */
export function synonymHint(input: string, word: Word): string | undefined {
  if (checkWord(input, word).verdict !== 'wrong') return undefined
  const typed = normalize(input)
  const other = ALL_WORDS.find(
    (w) =>
      normalize(w.da) !== normalize(word.da) &&
      (checkWord(input, w).verdict === 'correct' || typed === normalize(w.da)) &&
      shareMeaning(w, word),
  )
  if (!other) return undefined

  // As many letters as it takes to tell the two words apart.
  const wanted = word.da.replace(/^at /, '')
  const given = other.da.replace(/^at /, '').toLowerCase()
  let letters = 1
  while (letters < wanted.length - 1 && given.startsWith(wanted.slice(0, letters).toLowerCase())) letters++
  return `Right, but we're looking for another word: it starts with "${wanted.slice(0, letters)}". Try again!`
}

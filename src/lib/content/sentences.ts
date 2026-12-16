// Accepted full-sentence answers, written as compact patterns: "{Anna|Hun} bor {|her }i Odense."
// stands for every combination. The first option of each group makes the model answer.

import { cap } from '../random'

/** All sentences of the patterns; groups in braces can be nested and an option can be empty. */
export function sentences(...patterns: string[]): string[] {
  return [...new Set(patterns.flatMap(expand).map(tidy))]
}

/** No double spaces or spaces before punctuation from empty options, and a capital at the start. */
function tidy(sentence: string): string {
  return cap(sentence.replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim())
}

function expand(pattern: string): string[] {
  const group = /\{([^{}]*)\}/.exec(pattern)
  if (!group) return [pattern]
  const before = pattern.slice(0, group.index)
  const after = pattern.slice(group.index + group[0].length)
  return group[1].split('|').flatMap((option) => expand(before + option + after))
}

/** A group from a list, e.g. all spellings of a number. */
export function oneOf(options: readonly string[]): string {
  return `{${options.join('|')}}`
}

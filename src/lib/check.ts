// Checks a typed answer against the accepted answers and gives friendly feedback.

export type Verdict = 'correct' | 'almost' | 'wrong'

export interface CheckResult {
  verdict: Verdict
  /** The expected answer to show the learner. */
  expected: string
  /** Short explanation when the answer was close but not quite right. */
  hint?: string
}

/** Lowercase, trim, drop punctuation and collapse spaces. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[.,!?;:"'()]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Map the special letters to how people type them without a Danish keyboard. */
function asciiFold(text: string): string {
  return text.replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa')
}

/** Levenshtein edit distance between two strings. */
export function editDistance(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j]
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = temp
    }
  }
  return prev[b.length]
}

export function checkAnswer(input: string, accepted: string[]): CheckResult {
  const expected = accepted[0]
  const given = normalize(input)
  if (!given) return { verdict: 'wrong', expected }

  const targets = accepted.map(normalize)
  const noSpaces = (s: string) => s.replace(/ /g, '')

  if (targets.includes(given)) return { verdict: 'correct', expected }

  // Numbers like "to hundrede og fem" are sometimes written without spaces.
  if (targets.some((t) => noSpaces(t) === noSpaces(given))) {
    return { verdict: 'correct', expected }
  }

  // Typed "ae/oe/aa" instead of æ/ø/å: right word, wrong letters.
  if (targets.some((t) => asciiFold(t) === asciiFold(given))) {
    return {
      verdict: 'almost',
      expected,
      hint: 'Right word, but use the Danish letters æ, ø and å.',
    }
  }

  // One small typo in a longer word.
  const closest = Math.min(...targets.map((t) => editDistance(t, given)))
  if (closest === 1 && given.length > 4) {
    return { verdict: 'almost', expected, hint: 'Very close, check the spelling.' }
  }

  return { verdict: 'wrong', expected }
}

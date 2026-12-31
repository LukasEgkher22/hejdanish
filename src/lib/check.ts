// Checks a typed answer against the accepted answers and gives friendly feedback.

import { TRAINER_VERBS } from '../data/verbs'
import { numberToDanish } from './numbers'

export type Verdict = 'correct' | 'almost' | 'wrong'

export interface CheckResult {
  verdict: Verdict
  /** The expected answer to show the learner. */
  expected: string
  /** Short explanation when the answer was close but not quite right. */
  hint?: string
  /** The content was right, only the form was missing (a short answer, digits): worth a second try. */
  retry?: boolean
  /** Typed right, but after the hint button: graded as wrong, shown as right with a hint. */
  withHint?: boolean
}

/**
 * Lowercase, trim, drop punctuation and collapse spaces. The accent on é is optional in Danish
 * (café/cafe, idé/ide, entré/entre, én/en), so it never counts as a mistake.
 */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/é/g, 'e')
    .replace(/[.,!?;:"'()…]/g, '')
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

const SUBJECTS = new Set(['jeg', 'du', 'han', 'hun', 'den', 'det', 'vi', 'i', 'de', 'man', 'klokken'])
const QUESTION_WORDS = /^hv/
let verbForms: Set<string> | undefined

/** Present and past forms of all verbs: er, var, har, bor, kommer … */
function isVerbForm(word: string): boolean {
  verbForms ??= new Set(TRAINER_VERBS.flatMap((v) => [v.present, v.past].map((f) => f.split(' ')[0])))
  return verbForms.has(word)
}

/**
 * A short answer said as a sentence, for questions without their own list of full sentences:
 * "Lars er dansker" (subject + verb + answer) or "I forgårs var det lørdag" (time words from the
 * question + verb + subject + answer). The verb must be one from the question, and the subject a
 * pronoun or a name from it, so a wrong word order ("forgårs det var lørdag") doesn't pass.
 * Returns the answer part, or null when the input isn't such a sentence.
 */
export function answerInSentence(input: string, question: string): string | null {
  const words = normalize(input).split(' ')
  const asked = new Set(normalize(question).split(' '))
  const names = new Set([...question.matchAll(/\p{Lu}[\p{L}-]*/gu)].map((m) => normalize(m[0])).filter((w) => !QUESTION_WORDS.test(w)))
  const subject = (w: string) => SUBJECTS.has(w) || names.has(w)
  const verb = (w: string) => asked.has(w) && isVerbForm(w)
  // Subject + verb: "Lars er …", "Hun hedder …"
  if (words.length > 2 && subject(words[0]) && verb(words[1])) return words.slice(2).join(' ')
  // One or two time words + verb + subject: "I forgårs var det …", "I morgen er det …"
  for (const t of [1, 2]) {
    const time = words.slice(0, t)
    if (words.length > t + 2 && time.every((w) => asked.has(w) && !QUESTION_WORDS.test(w)) && verb(words[t]) && subject(words[t + 1])) {
      return words.slice(t + 2).join(' ')
    }
  }
  return null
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

/** Digits written as Danish words: "Hun er 30 år" → "Hun er tredive år". */
function numbersAsWords(text: string): string {
  return text.replace(/\d{1,4}/g, (digits) => ` ${numberToDanish(Number(digits))} `)
}

const NEGATION = /(^| )(ikke|aldrig|ingen)( |$)/

/**
 * Checks an answer that should be a full sentence. There are always more ways to say something than
 * the list knows, so a right short answer, or an unknown sentence with the right answer in it,
 * counts as almost right and shows a model sentence.
 */
export function checkSentence(
  input: string,
  { full, answers, almost }: { full: string[]; answers: string[]; almost?: { answers: string[]; hint: string } },
): CheckResult {
  const given = normalize(input)
  // The model sentence: the one closest to what was written, or the first for a short answer.
  const expected = given.includes(' ')
    ? full.reduce((best, s) => (editDistance(normalize(s), given) < editDistance(normalize(best), given) ? s : best))
    : full[0]

  const result = checkAnswer(input, full)
  if (result.verdict !== 'wrong') return { ...result, expected }

  const inWords = numbersAsWords(input)
  if (inWords !== input && checkAnswer(inWords, full).verdict === 'correct') {
    return { verdict: 'almost', expected, hint: 'Right! Now write the number in words.', retry: true }
  }

  const short = checkAnswer(inWords, [...answers, ...answers.map(numbersAsWords)]).verdict
  if (short === 'correct') return { verdict: 'almost', expected, hint: 'Right, but answer in a full sentence.', retry: true }
  if (almost && checkAnswer(inWords, almost.answers).verdict === 'correct') {
    return { verdict: 'almost', expected, hint: almost.hint }
  }
  if (short === 'almost') {
    return { verdict: 'almost', expected, hint: 'Very close. Check the spelling, and answer in a full sentence.' }
  }

  // The longest short answer inside the sentence: "en lærer" says more than "lærer".
  const words = ` ${normalize(inWords)} `
  const found = [...answers, ...(almost?.answers ?? [])]
    .filter((a) => normalize(a).length > 2 && normalize(a) !== 'nej' && words.includes(` ${normalize(a)} `))
    .sort((a, b) => b.length - a.length)[0]
  if (found && NEGATION.test(given) === NEGATION.test(normalize(full[0]))) {
    const hint =
      almost && !answers.includes(found)
        ? almost.hint
        : 'The right answer is in there. Your sentence may be fine too, compare it with this one.'
    return { verdict: 'almost', expected, hint }
  }
  return { verdict: 'wrong', expected }
}

/** A piece of an answer: right, or the part that differs from the other side. */
export interface Segment {
  text: string
  /** given: letters that are wrong or too many. expected: letters that were wrong or missing. */
  differs: boolean
}

/**
 * Compares a wrong answer with the closest accepted answer letter by letter, so the parts that
 * differ can be marked: in what was written (wrong or extra letters) and in the right answer
 * (letters that were wrong or missing). Both are compared lowercased and without punctuation.
 */
export function markDifferences(input: string, accepted: string[]): { given: Segment[]; expected: Segment[] } {
  const a = normalize(input)
  const b = accepted.map(normalize).reduce((best, t) => (editDistance(t, a) < editDistance(best, a) ? t : best))
  // Full edit-distance table, then walk back through it to see which letters match.
  const d = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  )
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    }
  }
  const given: { ch: string; differs: boolean }[] = []
  const expected: { ch: string; differs: boolean }[] = []
  let i = a.length
  let j = b.length
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) {
      given.unshift({ ch: a[--i], differs: false })
      expected.unshift({ ch: b[--j], differs: false })
    } else if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + 1) {
      given.unshift({ ch: a[--i], differs: true })
      expected.unshift({ ch: b[--j], differs: true })
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
      given.unshift({ ch: a[--i], differs: true })
    } else {
      expected.unshift({ ch: b[--j], differs: true })
    }
  }
  return { given: toSegments(given), expected: toSegments(expected) }
}

function toSegments(letters: { ch: string; differs: boolean }[]): Segment[] {
  const segments: Segment[] = []
  for (const { ch, differs } of letters) {
    const last = segments[segments.length - 1]
    if (last && last.differs === differs) last.text += ch
    else segments.push({ text: ch, differs })
  }
  return segments
}

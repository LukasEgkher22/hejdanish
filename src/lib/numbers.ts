// Danish number words (0–9999).
// Danish tens above 40 are based on scores of twenty ("halvtreds" = 2.5 × 20 = 50),
// and the ones come before the tens: 21 = "enogtyve" (one-and-twenty).

const UNITS = [
  'nul', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'syv', 'otte', 'ni',
  'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten',
]

const TENS: Record<number, string> = {
  20: 'tyve',
  30: 'tredive',
  40: 'fyrre',
  50: 'halvtreds',
  60: 'tres',
  70: 'halvfjerds',
  80: 'firs',
  90: 'halvfems',
}

/** 0–99 written as one word, e.g. 47 → "syvogfyrre". */
function belowHundred(n: number): string {
  if (n < 20) return UNITS[n]
  const tens = Math.floor(n / 10) * 10
  const ones = n % 10
  return ones === 0 ? TENS[tens] : `${UNITS[ones]}og${TENS[tens]}`
}

/**
 * The standard written form of a number, e.g.
 * 245 → "to hundrede og femogfyrre", 1000 → "et tusind".
 */
export function numberToDanish(n: number): string {
  if (!Number.isInteger(n) || n < 0 || n > 9999) {
    throw new RangeError(`numberToDanish supports whole numbers 0–9999, got ${n}`)
  }
  if (n < 100) return belowHundred(n)

  const parts: string[] = []
  const thousands = Math.floor(n / 1000)
  const hundreds = Math.floor((n % 1000) / 100)
  const rest = n % 100

  if (thousands > 0) parts.push(`${thousands === 1 ? 'et' : belowHundred(thousands)} tusind`)
  if (hundreds > 0) parts.push(`${hundreds === 1 ? 'et' : belowHundred(hundreds)} hundrede`)
  if (rest > 0) parts.push(`og ${belowHundred(rest)}`)

  return parts.join(' ')
}

/**
 * How Danes say a year: 1984 → "nitten hundrede og fireogfirs",
 * 2026 → "to tusind og seksogtyve".
 */
export function yearToDanish(year: number): string {
  if (year >= 1100 && year < 2000) {
    const century = Math.floor(year / 100)
    const rest = year % 100
    return `${belowHundred(century)} hundrede${rest ? ` og ${belowHundred(rest)}` : ''}`
  }
  return numberToDanish(year)
}

// Ordinals 1st–19th are irregular enough to list; 20th and up add "-ende" / "-te" to the tens.
const ORDINAL_UNITS = [
  '', 'første', 'anden', 'tredje', 'fjerde', 'femte', 'sjette', 'syvende', 'ottende', 'niende',
  'tiende', 'ellevte', 'tolvte', 'trettende', 'fjortende', 'femtende', 'sekstende', 'syttende', 'attende', 'nittende',
]

/** Ordinal numbers 1–31 (enough for every date), e.g. 3 → "tredje", 21 → "enogtyvende". */
export function ordinalToDanish(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 31) {
    throw new RangeError(`ordinalToDanish supports whole numbers 1–31, got ${n}`)
  }
  if (n < 20) return ORDINAL_UNITS[n]
  if (n === 20) return 'tyvende'
  if (n === 30) return 'tredivte'
  if (n < 30) return `${UNITS[n - 20]}ogtyvende`
  return 'enogtredivte'
}

/** Accepted spellings of an ordinal: with or without "den", and "andet" (neuter) for 2nd. */
export function acceptedDanishOrdinals(n: number): string[] {
  const main = ordinalToDanish(n)
  const forms = n === 2 ? [main, 'andet'] : [main]
  return [...forms, ...forms.map((f) => `den ${f}`)]
}

/** English ordinal label: 1 → "1st", 12 → "12th", 22 → "22nd". */
export function englishOrdinal(n: number): string {
  const lastTwo = n % 100
  if (lastTwo >= 11 && lastTwo <= 13) return `${n}th`
  const suffix = ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'
  return `${n}${suffix}`
}

/**
 * All spellings we accept as correct for a number. Danes often drop "et" before
 * hundrede/tusind, and 1 can be "en" or "et" depending on the noun.
 */
export function acceptedDanishNumbers(n: number): string[] {
  const main = numberToDanish(n)
  const variants = new Set([main])
  if (n === 1) variants.add('et')
  variants.add(main.replace(/^et (hundrede|tusind)/, '$1'))
  variants.add(main.replace(/\bet hundrede\b/g, 'hundrede'))
  return [...variants]
}

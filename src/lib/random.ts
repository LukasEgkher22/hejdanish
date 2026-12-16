// Small helpers shared by all generated content.

import { numberToDanish } from './numbers'
import { load, saveQuietly } from './storage'

export type Sex = 'f' | 'm'

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// Words, names and jobs in generated exercises are dealt like cards: one that was just used waits
// until most of the others had a turn. For that, every picked item remembers its last turn.
const RECENT_KEY = 'recent'
const RECENT_SIZE = 500
const lastTurn = new Map<unknown, number>(Object.entries(load<Record<string, number>>(RECENT_KEY, {})))
let turn = Math.max(0, ...lastTurn.values())
const objectKeys = new WeakMap<object, string>()

/** A short name for an item that is the same on the next visit; functions stand for themselves. */
function keyOf(item: unknown): unknown {
  if (typeof item === 'function') return item
  if (typeof item !== 'object' || item === null) return `${typeof item}:${String(item)}`
  let key = objectKeys.get(item)
  if (!key) {
    let hash = 5381
    for (const ch of JSON.stringify(item)) hash = (hash * 33 + ch.charCodeAt(0)) >>> 0
    key = hash.toString(36)
    objectKeys.set(item, key)
  }
  return key
}

/** Remembers the last turns for the next visit. */
export function saveRecent(): void {
  const latest = [...lastTurn].filter(([key]) => typeof key === 'string').sort((a, b) => b[1] - a[1])
  saveQuietly(RECENT_KEY, Object.fromEntries(latest.slice(0, RECENT_SIZE)))
}

/** A random item, from the third that wasn't used for the longest time. */
export function pick<T>(items: readonly T[]): T {
  const isFunctions = typeof items[0] === 'function'
  // With two or three things (hun/han, left/right) taking turns would give the answer away.
  if (items.length < 4 && !isFunctions) return items[Math.floor(Math.random() * items.length)]
  const waiting = shuffled(items)
    .map((item) => ({ item, last: lastTurn.get(keyOf(item)) ?? 0 }))
    .sort((a, b) => a.last - b.last)
  const choices = isFunctions ? Math.ceil(items.length / 2) : Math.max(2, Math.ceil(items.length / 3))
  const { item } = waiting[Math.floor(Math.random() * choices)]
  lastTurn.set(keyOf(item), ++turn)
  return item
}

export function shuffled<T>(items: readonly T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5)
}

/** `count` different items. */
export function pickSome<T>(items: readonly T[], count: number): T[] {
  const left = [...items]
  const chosen: T[] = []
  while (chosen.length < count && left.length > 0) {
    const item = pick(left)
    chosen.push(item)
    left.splice(left.indexOf(item), 1)
  }
  return shuffled(chosen)
}

export function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

export const NAMES: Record<Sex, string[]> = {
  f: ['Anna', 'Ida', 'Freja', 'Emma', 'Sofie', 'Clara', 'Laura', 'Mette', 'Hanne', 'Karen', 'Inge', 'Birthe', 'Louise', 'Camilla', 'Maja', 'Signe'],
  m: ['Lars', 'Jonas', 'Mikkel', 'Emil', 'Oskar', 'Søren', 'Peter', 'Henrik', 'Jens', 'Niels', 'Kasper', 'Mads', 'Frederik', 'Anders', 'William', 'Rasmus'],
}

export const CITIES = ['København', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Roskilde', 'Vejle', 'Horsens'] as const

/** Personal pronouns for a person: subject, object and possessive. */
export function pronouns(sex: Sex) {
  return sex === 'f'
    ? { sub: 'hun', Sub: 'Hun', obj: 'hende', his: 'hendes', en: 'she', En: 'She', enObj: 'her', enHis: 'her' }
    : { sub: 'han', Sub: 'Han', obj: 'ham', his: 'hans', en: 'he', En: 'He', enObj: 'him', enHis: 'his' }
}

/** Draws names without repeats, so a story never has two people with the same name. */
export function nameDrawer() {
  const used = new Set<string>()
  return (sex: Sex) => {
    const name = pick(NAMES[sex].filter((n) => !used.has(n)))
    used.add(name)
    return name
  }
}

/** Danish genitive: Anna → Annas, Lars → Lars'. */
export function genitive(name: string): string {
  return /[sxz]$/.test(name) ? `${name}'` : `${name}s`
}

/** Number word for counting et-words like "år" and "barn": 1 → "et". */
export function etCount(n: number): string {
  return n === 1 ? 'et' : numberToDanish(n)
}

/** Subject pronouns with what English needs to build a matching sentence. */
export const SUBJECTS = [
  { da: 'jeg', en: 'I', third: false, be: 'am' },
  { da: 'du', en: 'you', third: false, be: 'are' },
  { da: 'han', en: 'he', third: true, be: 'is' },
  { da: 'hun', en: 'she', third: true, be: 'is' },
  { da: 'vi', en: 'we', third: false, be: 'are' },
  { da: 'de', en: 'they', third: false, be: 'are' },
] as const

export type Subject = (typeof SUBJECTS)[number]

/** English present tense: "play" → "plays" after he/she. Pass the -s form for irregular ones. */
export function enPresent(subject: Subject, base: string, third = `${base}s`): string {
  return subject.third ? third : base
}

/** "a teacher", "an engineer", "an HR employee"; uses the first meaning for titles like "lecturer / instructor". */
export function aOrAn(word: string): string {
  const short = word.split(' / ')[0].replace(/ \(.*\)$/, '')
  return /^([aeiou]|hr\b)/i.test(short) ? `an ${short}` : `a ${short}`
}

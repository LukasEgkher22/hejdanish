// Small helpers shared by all generated content.

import { numberToDanish } from './numbers'

export type Sex = 'f' | 'm'

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function shuffled<T>(items: readonly T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5)
}

/** `count` different items. */
export function pickSome<T>(items: readonly T[], count: number): T[] {
  return shuffled(items).slice(0, count)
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

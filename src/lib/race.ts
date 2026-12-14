// Rules of the numbers race: write 10 numbers correctly as fast as possible. A wrong answer is not
// counted, the next number comes right away; only the time until the 10th correct answer counts.

import { checkAnswer } from './check'
import type { NumberItem } from './numberExercises'

/** Correct answers needed to finish a race. */
export const RACE_TARGET = 10
/** Faster than this is not humanly possible; the database refuses it too (see supabase/schema.sql). */
export const MIN_RACE_MS = 10_000
/** Slower than this is not saved (an hour). */
export const MAX_RACE_MS = 3_600_000

/**
 * In a race only an exactly right answer counts. A typo, a year written as a number and the like
 * count as wrong: the number is skipped.
 */
export function isRaceCorrect(input: string, item: NumberItem): boolean {
  return checkAnswer(input, item.answers).verdict === 'correct'
}

/** Whether a finished race's time can be saved on the leaderboard. */
export function isValidRaceTime(ms: number): boolean {
  return Number.isInteger(ms) && ms >= MIN_RACE_MS && ms <= MAX_RACE_MS
}

/** 42 300 → "42.3 s", 65 200 → "1:05.2". Tenths are cut off, never rounded up. */
export function formatRaceTime(ms: number): string {
  const tenths = Math.floor(ms / 100)
  const minutes = Math.floor(tenths / 600)
  const seconds = (tenths % 600) / 10
  if (minutes === 0) return `${seconds.toFixed(1)} s`
  return `${minutes}:${seconds.toFixed(1).padStart(4, '0')}`
}

/** Usernames: 3–20 letters, digits or _, like the check in the database. */
export const USERNAME_PATTERN = /^[A-Za-z0-9_]{3,20}$/

export function isValidUsername(name: string): boolean {
  return USERNAME_PATTERN.test(name)
}

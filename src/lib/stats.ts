// Daily streak and answer counts, kept in local storage.

import { load, save } from './storage'

interface Stats {
  answered: number
  correct: number
  streak: number
  lastDay: string | null
}

const KEY = 'stats'
const today = () => new Date().toISOString().slice(0, 10)

export function getStats(): Stats {
  const stats = load<Stats>(KEY, { answered: 0, correct: 0, streak: 0, lastDay: null })
  // A streak only counts if you practised today or yesterday.
  if (stats.lastDay) {
    const days = (Date.parse(today()) - Date.parse(stats.lastDay)) / 86_400_000
    if (days > 1) return { ...stats, streak: 0 }
  }
  return stats
}

export function recordAnswer(correct: boolean): void {
  const stats = getStats()
  const day = today()
  let streak = stats.streak
  if (stats.lastDay !== day) {
    const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10)
    streak = stats.lastDay === yesterday ? streak + 1 : 1
  }
  save(KEY, {
    answered: stats.answered + 1,
    correct: stats.correct + (correct ? 1 : 0),
    streak,
    lastDay: day,
  })
}

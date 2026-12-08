// Small wrapper around localStorage that never throws
// (private windows and blocked storage make localStorage fail).

const PREFIX = 'hejdanish:'

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function save<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage unavailable: progress simply isn't kept between visits.
  }
}

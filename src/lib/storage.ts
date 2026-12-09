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

const listeners = new Set<() => void>()

/** Called after every save, e.g. to sync progress to the user's account. */
export function onSave(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Writes without notifying listeners (used when applying progress downloaded from the account). */
export function saveQuietly<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage unavailable: progress simply isn't kept between visits.
  }
}

export function remove(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    // Nothing to remove.
  }
}

export function save<T>(key: string, value: T): void {
  saveQuietly(key, value)
  for (const listener of listeners) listener()
}

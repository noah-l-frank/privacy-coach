export function readSessionValue<T>(key: string, fallback: T): T {
  let value: string | null | undefined

  try {
    value = globalThis.sessionStorage?.getItem(key)
  } catch {
    return fallback
  }

  if (!value) return fallback

  try {
    return JSON.parse(value) as T
  } catch {
    removeSessionValue(key)
    return fallback
  }
}

export function writeSessionValue(key: string, value: unknown) {
  try {
    globalThis.sessionStorage?.setItem(key, JSON.stringify(value))
  } catch {
    // Pinia still holds the current state when storage is unavailable or full.
  }
}

export function removeSessionValue(key: string) {
  try {
    globalThis.sessionStorage?.removeItem(key)
  } catch {
    // Clearing the in-memory state does not depend on storage permissions.
  }
}

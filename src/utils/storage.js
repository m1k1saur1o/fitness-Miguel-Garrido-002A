const PREFIX = 'fitness-app:'

// Un valor ausente o corrupto no debe impedir que la aplicación cargue.
export function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(PREFIX + key)) ?? fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key, value) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value))
}

export function removeStorage(key) {
  localStorage.removeItem(PREFIX + key)
}

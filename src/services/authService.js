import { readStorage, removeStorage, writeStorage } from '../utils/storage'

const SESSION_KEY = 'session'

// Credenciales de prueba: no existe autenticación real.
const TEST_USER = { username: 'admin', password: '123456' }

export function login(username, password) {
  if (username !== TEST_USER.username || password !== TEST_USER.password) {
    return null
  }

  const session = { username }
  writeStorage(SESSION_KEY, session)
  return session
}

export function logout() {
  removeStorage(SESSION_KEY)
}

export function getSession() {
  return readStorage(SESSION_KEY, null)
}

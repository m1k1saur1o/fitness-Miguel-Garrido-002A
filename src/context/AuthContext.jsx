import { createContext, useContext, useState } from 'react'
import * as authService from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.getSession)

  function login(username, password) {
    const session = authService.login(username, password)
    setUser(session)
    return session !== null
  }

  function logout() {
    authService.logout()
    setUser(null)
  }

  return <AuthContext value={{ user, login, logout }}>{children}</AuthContext>
}

export function useAuth() {
  return useContext(AuthContext)
}

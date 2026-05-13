import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import * as api from '../lib/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('jwt_token'))
  const [loading, setLoading] = useState(true)

  // Validate stored token on mount
  useEffect(() => {
    if (!token) {
      setLoading(false)
      return
    }
    api
      .getMe(token)
      .then((u) => setUser(u))
      .catch(() => {
        localStorage.removeItem('jwt_token')
        setToken(null)
      })
      .finally(() => setLoading(false))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const login = useCallback(async (email, password) => {
    const { token: t, user: u } = await api.login(email, password)
    localStorage.setItem('jwt_token', t)
    setToken(t)
    setUser(u)
  }, [])

  const register = useCallback(async (email, password) => {
    const { token: t, user: u } = await api.register(email, password)
    localStorage.setItem('jwt_token', t)
    setToken(t)
    setUser(u)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('jwt_token')
    setToken(null)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

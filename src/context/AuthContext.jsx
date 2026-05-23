import { createContext, useContext, useState, useCallback } from 'react'
import { MOCK_PROFILES } from '../data/mockData'

const AuthContext = createContext(null)

const STORAGE_KEY = 'vanguard_auth'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* ignore */
  }
  return null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser)

  const loginAs = useCallback((profileKey) => {
    const profile = MOCK_PROFILES[profileKey]
    if (!profile) return
    setUser(profile)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  const isAdmin = user?.role === 'admin'
  const isVendor = user?.role === 'vendor'
  const isCustomer = user?.role === 'customer'

  return (
    <AuthContext.Provider
      value={{
        user,
        loginAs,
        logout,
        isAdmin,
        isVendor,
        isCustomer,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

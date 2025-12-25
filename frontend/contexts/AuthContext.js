'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { getAuthToken, setAuthToken, removeAuthToken, getCurrentUser } from '../lib/auth'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in on mount
    const token = getAuthToken()
    if (token) {
      setAuthToken(token)
      loadUser()
    } else {
      setLoading(false)
    }
  }, [])

  const loadUser = async () => {
    try {
      const token = getAuthToken()
      if (token) {
        const response = await getCurrentUser(token)
        setUser(response.data)
      }
    } catch (error) {
      console.error('Error loading user:', error)
      removeAuthToken()
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = (userData, token) => {
    setAuthToken(token)
    setUser(userData)
  }

  const logout = () => {
    removeAuthToken()
    setUser(null)
  }

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}


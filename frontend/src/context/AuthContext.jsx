"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [loading, setLoading] = useState(true)

  // Initialize user on mount
  useEffect(() => {
    const initializeUser = async () => {
      if (token) {
        try {
          // For frontend-only, use mock user data
          const mockUser = {
            id: "1",
            email: "ayushkumar32339@gmail.com",
            firstName: "Ayush",
            lastName: "Kumar",
            role: "seller"
          }
          setUser(mockUser)
        } catch (error) {
          console.error("Failed to fetch user:", error)
          logout()
        }
      }
      setLoading(false)
    }

    initializeUser()
  }, [token])

  const login = (userData, authToken) => {
    setUser(userData)
    setToken(authToken)
    localStorage.setItem("token", authToken)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("token")
  }

  const signup = (userData, authToken) => {
    login(userData, authToken)
  }

  return <AuthContext.Provider value={{ user, token, loading, login, logout, signup }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

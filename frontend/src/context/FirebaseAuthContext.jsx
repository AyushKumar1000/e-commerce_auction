"use client"

import { createContext, useContext, useState, useEffect } from 'react'
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  getIdToken
} from 'firebase/auth'
import { auth } from '../firebase/config'
import { auth as authService } from '../services/api'

const FirebaseAuthContext = createContext()

export const FirebaseAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get Firebase ID token
          const idToken = await getIdToken(firebaseUser)

          // Verify token with backend and get user data
          const response = await authService.verifyToken(idToken)
          setUser(response.user)

          // Store token for API calls
          if (response.token) {
            localStorage.setItem("token", response.token)
          } else {
            console.error("No token received from backend")
          }
        } catch (error) {
          console.error("Token verification failed:", error)
          // Fallback to Firebase user with uid
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName
          })
        }
      } else {
        setUser(null)
        localStorage.removeItem("token")
      }
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const loginWithEmail = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password)
      return result.user
    } catch (error) {
      throw new Error(error.message)
    }
  }

  const signupWithEmail = async (email, password, firstName, lastName, role = 'buyer') => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password)
      // User is created in Firebase, backend will handle user creation on first token verification
      return result.user
    } catch (error) {
      throw new Error(error.message)
    }
  }

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      return result.user
    } catch (error) {
      throw new Error(error.message)
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      localStorage.removeItem("token")
    } catch (error) {
      throw new Error(error.message)
    }
  }

  const value = {
    user,
    loading,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    logout
  }

  return (
    <FirebaseAuthContext.Provider value={value}>
      {children}
    </FirebaseAuthContext.Provider>
  )
}

export const useFirebaseAuth = () => {
  const context = useContext(FirebaseAuthContext)
  if (!context) {
    throw new Error('useFirebaseAuth must be used within FirebaseAuthProvider')
  }
  return context
}

"use client"

import { Navigate } from "react-router-dom"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"

export default function ProtectedRoute({ children, roles = null }) {
  const { user, loading } = useFirebaseAuth()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />
  }

  return children
}

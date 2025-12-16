"use client"

import { Link } from "react-router-dom"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"

export default function Header() {
  const { user, logout } = useFirebaseAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950 bg-opacity-95 backdrop-blur">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 bg-orange-500 rounded"></div>
            <span className="text-xl font-bold text-orange-500">BidHive</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/auctions" className="text-slate-300 hover:text-orange-500 transition">
              Browse Auctions
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className="text-slate-300 hover:text-orange-500 transition">
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className="text-slate-300 hover:text-orange-500 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-orange-500 transition">
                  Login
                </Link>
                <Link to="/signup" className="text-orange-500 hover:text-orange-400 font-semibold transition">
                  Sign Up
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-slate-300 hover:text-orange-500 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

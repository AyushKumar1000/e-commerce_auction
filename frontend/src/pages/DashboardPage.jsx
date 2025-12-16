"use client"

import { useState } from "react"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"
import { useNavigate } from "react-router-dom"
import BuyerDashboard from "../components/BuyerDashboard"
import SellerDashboard from "../components/SellerDashboard"

export default function DashboardPage() {
  const { user } = useFirebaseAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState("overview")

  if (!user) {
    navigate("/login")
    return null
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome, {user.displayName || user.firstName || user.email}!</p>
          <p className="text-sm text-slate-500 uppercase tracking-wider mt-1">{user.role}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-800">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 font-semibold border-b-2 transition ${activeTab === "overview"
                ? "text-orange-500 border-orange-500"
                : "text-slate-400 border-transparent hover:text-white"
              }`}
          >
            {user.role === 'seller' ? 'My Auctions' : 'My Bids'}
          </button>

          {user.role === 'seller' ? (
            <button
              onClick={() => setActiveTab("create")}
              className={`px-4 py-2 font-semibold border-b-2 transition ${activeTab === "create"
                  ? "text-orange-500 border-orange-500"
                  : "text-slate-400 border-transparent hover:text-white"
                }`}
            >
              Create Auction
            </button>
          ) : (
            <button
              onClick={() => setActiveTab("won")}
              className={`px-4 py-2 font-semibold border-b-2 transition ${activeTab === "won"
                  ? "text-orange-500 border-orange-500"
                  : "text-slate-400 border-transparent hover:text-white"
                }`}
            >
              Won Auctions
            </button>
          )}
        </div>

        {/* Content */}
        {user.role === 'seller' ? (
          <SellerDashboard activeTab={activeTab} setActiveTab={setActiveTab} />
        ) : (
          <BuyerDashboard activeTab={activeTab} />
        )}
      </div>
    </div>
  )
}

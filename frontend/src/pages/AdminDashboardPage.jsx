"use client"

import { useState } from "react"

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAuctions: 0,
    activeAuctions: 0,
    totalRevenue: 0,
  })

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard label="Total Users" value={stats.totalUsers} />
          <StatCard label="Total Auctions" value={stats.totalAuctions} />
          <StatCard label="Active Auctions" value={stats.activeAuctions} />
          <StatCard label="Total Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} />
        </div>

        {/* Admin Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4">User Management</h2>
            <p className="text-slate-400 mb-4">Manage user accounts and suspend bad actors</p>
            <button className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition">
              View Users
            </button>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-white mb-4">Auction Moderation</h2>
            <p className="text-slate-400 mb-4">Review and remove inappropriate auctions</p>
            <button className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition">
              View Auctions
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
      <p className="text-slate-400 text-sm mb-2">{label}</p>
      <p className="text-3xl font-bold text-orange-500">{value}</p>
    </div>
  )
}

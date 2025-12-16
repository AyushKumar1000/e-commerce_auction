"use client"

import { useState } from "react"
import { useAuction } from "../context/AuctionContext"
import AuctionCard from "../components/AuctionCard"

export default function BrowseAuctionsPage() {
  const { auctions, auctionsLoading, filters, updateFilters } = useAuction()
  const [showFilters, setShowFilters] = useState(false)

  const categories = ["General", "Electronics", "Art", "Collectibles", "Jewelry", "Fashion"]

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Live Auctions</h1>
          <p className="text-slate-400">Browse and bid on thousands of active auctions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 sticky top-20">
              <h2 className="text-lg font-bold text-white mb-4">Filters</h2>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search items..."
                  value={filters.search}
                  onChange={(e) => updateFilters({ search: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition text-sm"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => updateFilters({ category: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition text-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Sort By</label>
                <select
                  value={filters.sort}
                  onChange={(e) => updateFilters({ sort: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition text-sm"
                >
                  <option value="newest">Newest</option>
                  <option value="ending-soon">Ending Soon</option>
                  <option value="most-bids">Most Bids</option>
                </select>
              </div>
            </div>
          </div>

          {/* Auctions Grid */}
          <div className="md:col-span-3">
            {auctionsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-slate-800 rounded-lg h-80 animate-pulse"></div>
                ))}
              </div>
            ) : auctions.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {auctions.map((auction) => (
                  <AuctionCard key={auction._id} auction={auction} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-400 text-lg">No auctions found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { useState } from "react"
import { bids } from "../services/api"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"

export default function BidForm({ auctionId, currentBid }) {
  const { user } = useFirebaseAuth()
  const [bidAmount, setBidAmount] = useState(currentBid + 10)
  const [autoBid, setAutoBid] = useState(false)
  const [maxAutoBid, setMaxAutoBid] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handlePlaceBid = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    if (bidAmount <= currentBid) {
      setError(`Bid must be higher than $${currentBid}`)
      return
    }

    if (autoBid && !maxAutoBid) {
      setError("Please enter a maximum bid for auto-bidding")
      return
    }

    setLoading(true)

    try {
      const result = await bids.place(auctionId, bidAmount, autoBid, autoBid ? Number.parseFloat(maxAutoBid) : null)
      setSuccess("Bid placed successfully!")
      setBidAmount(result.auction.currentHighestBid + 10)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handlePlaceBid} className="space-y-4">
      {error && <div className="p-3 bg-red-900 border border-red-700 rounded text-red-200 text-sm">{error}</div>}
      {success && (
        <div className="p-3 bg-green-900 border border-green-700 rounded text-green-200 text-sm">{success}</div>
      )}

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Your Bid (₹)</label>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(Number.parseFloat(e.target.value) || 0)}
              min={currentBid + 0.01}
              step="1"
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition text-lg"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition disabled:bg-slate-600 disabled:cursor-not-allowed text-lg"
          >
            {loading ? "Placing..." : "Place Bid"}
          </button>
        </div>
      </div>

      {/* Auto Bid Section */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
        <label className="flex items-center gap-2 cursor-pointer mb-3">
          <input
            type="checkbox"
            checked={autoBid}
            onChange={(e) => setAutoBid(e.target.checked)}
            className="w-4 h-4 accent-orange-500"
          />
          <span className="text-sm font-medium text-slate-300">Enable Auto Bidding</span>
        </label>

        {autoBid && (
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Maximum Bid Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                value={maxAutoBid}
                onChange={(e) => setMaxAutoBid(e.target.value)}
                min={bidAmount}
                step="1"
                placeholder="Set maximum"
                className="w-full pl-7 pr-4 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-orange-500 transition"
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">
              The system will automatically place bids on your behalf up to this amount.
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500">
        ⚠️ Minimum bid increment: $1. Make sure you have a valid payment method on file.
      </p>
    </form>
  )
}

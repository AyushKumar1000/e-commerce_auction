"use client"

import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

export default function AuctionCard({ auction }) {
  const [timeLeft, setTimeLeft] = useState("")

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const endTime = new Date(auction.endTime).getTime()
      const difference = endTime - now

      if (difference <= 0) {
        setTimeLeft("Ended")
        return
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((difference / 1000 / 60) % 60)

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h`)
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`)
      } else {
        setTimeLeft(`${minutes}m`)
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 60000)
    return () => clearInterval(timer)
  }, [auction.endTime])

  return (
    <Link to={`/auctions/${auction._id}`}>
      <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden hover:border-orange-500 transition group cursor-pointer">
        {/* Image Placeholder */}
        <div className="w-full h-48 sm:h-56 bg-slate-800 flex items-center justify-center group-hover:bg-slate-700 transition">
          {auction.imageUrl ? (
            <img
              src={auction.imageUrl}
              alt={auction.itemName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-slate-600 text-4xl">📦</div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          <h3 className="font-semibold text-white mb-2 truncate text-base sm:text-lg">{auction.itemName}</h3>

          {/* Bid Info */}
          <div className="mb-3">
            <p className="text-sm text-slate-400">Current Bid</p>
            <p className="text-xl sm:text-2xl font-bold text-orange-500">₹{Math.floor(auction.currentHighestBid || auction.startingPrice)}</p>
          </div>

          {/* Stats */}
          <div className="flex justify-between text-sm text-slate-400 mb-3 pb-3 border-b border-slate-800">
            <span>{auction.bidCount} bids</span>
            <span className={timeLeft === "Ended" ? "text-red-500" : ""}>{timeLeft}</span>
          </div>

          {/* Seller Info */}
          <p className="text-xs text-slate-500">
            by {auction.sellerId?.firstName} {auction.sellerId?.lastName}
          </p>
        </div>
      </div>
    </Link>
  )
}

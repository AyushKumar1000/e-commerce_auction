"use client"

import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { auctions, bids as bidsAPI } from "../services/api"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"
import { useSocket } from "../hooks/useSocket"
import BidForm from "../components/BidForm"
import BidHistory from "../components/BidHistory"
import Timer from "../components/Timer"

export default function AuctionDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, token } = useFirebaseAuth()
  const socket = useSocket(token, id)

  const [auction, setAuction] = useState(null)
  const [bidHistory, setBidHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Fetch auction details
  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const data = await auctions.getById(id)
        // Backend returns the auction object directly, not wrapped in { auction: ... }
        setAuction(data)

        try {
          const bidsData = await bidsAPI.getHistory(id)
          setBidHistory(bidsData.bids || [])
        } catch (bidErr) {
          console.warn("Failed to load bid history", bidErr)
          // Don't fail the whole page if bids fail to load
        }
      } catch (err) {
        setError("Failed to load auction")
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchAuction()
  }, [id])

  // Socket.IO listeners
  useEffect(() => {
    if (!socket || !auction) return

    socket.on("bid_placed", (data) => {
      setAuction((prev) => ({
        ...prev,
        currentHighestBid: data.currentHighestBid,
        bidCount: data.bidCount,
        endTime: data.endTime,
      }))
    })

    socket.on("auction_ended", (data) => {
      setAuction((prev) => ({
        ...prev,
        status: "ended",
      }))
    })

    return () => {
      socket.off("bid_placed")
      socket.off("auction_ended")
    }
  }, [socket, auction])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen text-white">Loading...</div>
  }

  if (error || !auction) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">{error}</div>
  }

  const isActive = auction.isActive && new Date() < new Date(auction.endTime)
  const isWinner = auction.highestBidderId === user?.uid
  const canCheckout = !auction.isActive && isWinner && user

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 py-8">
        <button onClick={() => navigate("/auctions")} className="text-orange-500 hover:text-orange-400 mb-6 text-sm">
          ← Back to Auctions
        </button>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Image Section */}
          <div className="md:col-span-2">
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 h-96 flex items-center justify-center">
              {auction.imageUrl ? (
                <img
                  src={auction.imageUrl}
                  alt={auction.itemName}
                  className="max-h-full max-w-full object-cover rounded"
                />
              ) : (
                <div className="text-slate-600 text-9xl">📦</div>
              )}
            </div>

            {/* Bid History */}
            <div className="mt-8 bg-slate-900 border border-slate-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4">Bid History</h3>
              <BidHistory bids={bidHistory} />
            </div>
          </div>

          {/* Info Section */}
          <div className="md:col-span-1">
            {/* Status Badge */}
            <div className="mb-4">
              <span
                className={`inline-block px-3 py-1 rounded text-sm font-semibold ${isActive ? "bg-green-900 text-green-200" : "bg-red-900 text-red-200"
                  }`}
              >
                {isActive ? "Active" : "Ended"}
              </span>
            </div>

            {/* Title & Description */}
            <h1 className="text-3xl font-bold text-white mb-2">{auction.itemName}</h1>
            <p className="text-slate-400 mb-6">{auction.description}</p>

            {/* Current Bid */}
            <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
              <p className="text-slate-400 text-sm mb-1">Current Bid</p>
              <p className="text-4xl font-bold text-orange-500 mb-4">
                ₹{Math.floor(auction.currentHighestBid || auction.startingPrice)}
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Starting Price:</span>
                  <span>₹{Math.floor(auction.startingPrice)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Total Bids:</span>
                  <span>{auction.bidCount}</span>
                </div>
              </div>
            </div>

            {/* Timer */}
            <Timer endTime={auction.endTime} onExpire={() => { }} />

            {/* Bid Form or Checkout */}
            {canCheckout ? (
              <button
                onClick={() => navigate(`/checkout?auctionId=${id}`)}
                className="w-full py-3 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
              >
                Proceed to Checkout
              </button>
            ) : isActive && user ? (
              <BidForm auctionId={id} currentBid={auction.currentHighestBid || auction.startingPrice} />
            ) : isActive ? (
              <button
                onClick={() => navigate("/login")}
                className="w-full py-3 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition"
              >
                Login to Bid
              </button>
            ) : (
              <div className="bg-slate-800 rounded-lg p-4 text-center text-slate-400">Auction has ended</div>
            )}

            {/* Seller Info */}
            <div className="mt-6 bg-slate-800 border border-slate-700 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-2">Seller</p>
              <p className="text-white font-semibold">
                {auction.sellerId?.firstName} {auction.sellerId?.lastName}
              </p>
              <p className="text-orange-500 text-sm">⭐ {auction.sellerId?.sellerRating} rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

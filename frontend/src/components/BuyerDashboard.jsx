"use client"

import { useEffect, useState } from "react"
import { users, bids } from "../services/api"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"

export default function BuyerDashboard({ activeTab }) {
  const { user } = useFirebaseAuth()
  const [userBids, setUserBids] = useState([])
  const [wonAuctions, setWonAuctions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (activeTab === "overview") {
          const data = await bids.getUserBids()
          setUserBids(data.bids)
        } else if (activeTab === "won") {
          const data = await users.getWonAuctions(user.id)
          setWonAuctions(data.transactions)
        }
      } catch (error) {
        console.error("Failed to fetch data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [activeTab, user.id])

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  if (activeTab === "overview") {
    return (
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">My Bids</h2>
        {userBids.length > 0 ? (
          <div className="space-y-4">
            {userBids.map((bid) => (
              <div
                key={bid._id}
                className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <p className="text-white font-semibold">{bid.auctionId?.itemName}</p>
                  <p className="text-slate-400 text-sm">Bid Amount: ₹{Math.floor(bid.bidAmount)}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded text-sm font-semibold ${bid.auctionId?.status === "active" ? "bg-green-900 text-green-200" : "bg-slate-800 text-slate-300"
                    }`}
                >
                  {bid.auctionId?.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400">No bids placed yet</p>
        )}
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Won Auctions</h2>
      {wonAuctions.length > 0 ? (
        <div className="space-y-4">
          {wonAuctions.map((transaction) => (
            <div
              key={transaction._id}
              className="bg-slate-900 border border-slate-800 rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <p className="text-white font-semibold">{transaction.auctionId?.itemName}</p>
                <p className="text-slate-400 text-sm">Final Price: ₹{Math.floor(transaction.finalPrice)}</p>
              </div>
              <span
                className={`px-3 py-1 rounded text-sm font-semibold ${transaction.paymentStatus === "completed"
                  ? "bg-green-900 text-green-200"
                  : "bg-yellow-900 text-yellow-200"
                  }`}
              >
                {transaction.paymentStatus}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-slate-400">No won auctions yet</p>
      )}
    </div>
  )
}

"use client"

import { useEffect, useState } from "react"
import { users } from "../services/api"
import { auctions as auctionService } from "../services/api"
import { useFirebaseAuth } from "../context/FirebaseAuthContext"
import { useNavigate } from "react-router-dom"

export default function SellerDashboard({ activeTab, setActiveTab }) {
  const { user } = useFirebaseAuth()
  const navigate = useNavigate()
  const [auctions, setAuctions] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    itemName: "",
    description: "",
    startingPrice: "",
    duration: "3600",
    category: "General",
    image: null,
  })

  useEffect(() => {
    if (activeTab === "overview") {
      const fetchAuctions = async () => {
        try {
          console.log('Fetching auctions for user UID:', user?.uid)
          console.log('Full user object:', user)
          // Use demo user ID for testing
          const data = await users.getActiveAuctions('demo-user-123')
          console.log('Fetched auctions:', data)
          setAuctions(data.auctions)
        } catch (error) {
          console.error("Failed to fetch auctions:", error)
        } finally {
          setLoading(false)
        }
      }

      fetchAuctions()
    }
  }, [activeTab, user?.uid])

  const handleCreateAuction = async (e) => {
    e.preventDefault()
    try {
      const formDataToSend = new FormData()
      formDataToSend.append('itemName', formData.itemName)
      formDataToSend.append('description', formData.description)
      formDataToSend.append('startingPrice', formData.startingPrice)
      formDataToSend.append('duration', formData.duration)
      formDataToSend.append('category', formData.category)
      formDataToSend.append('sellerId', 'demo-user-123')

      if (formData.image) {
        formDataToSend.append('image', formData.image)
      }

      await auctionService.create(formDataToSend)
      alert("Auction created successfully!")

      // Reset form
      setFormData({
        itemName: "",
        description: "",
        startingPrice: "",
        duration: "3600",
        startingPrice: "",
        duration: "3600",
        category: "General",
        image: null
      })

      // Switch to overview tab to see the new auction
      setActiveTab("overview")

      // Refetch auctions to show the newly created one
      const data = await users.getActiveAuctions('demo-user-123')
      setAuctions(data.auctions)
    } catch (error) {
      alert("Failed to create auction: " + error.message)
    }
  }

  if (activeTab === "overview") {
    if (loading) return <div className="text-white">Loading...</div>

    return (
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">My Active Auctions</h2>
        {auctions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {auctions.map((auction) => (
              <div key={auction._id} className="bg-slate-900 border border-slate-800 rounded-lg p-6">
                {auction.imageUrl && (
                  <img src={auction.imageUrl} alt={auction.itemName} className="w-full h-48 object-cover rounded mb-4" />
                )}
                <h3 className="text-lg font-bold text-white mb-2">{auction.itemName}</h3>
                <p className="text-slate-400 mb-4">{auction.description.substring(0, 100)}...</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>Current Bid:</span>
                    <span className="text-orange-500 font-semibold">₹{Math.floor(auction.currentHighestBid)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Total Bids:</span>
                    <span>{auction.bidCount}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Ends:</span>
                    <span>{new Date(auction.endTime).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400">No active auctions</p>
        )}
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Create New Auction</h2>
      <form onSubmit={handleCreateAuction} className="bg-slate-900 border border-slate-800 rounded-lg p-6 max-w-2xl">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Item Name</label>
            <input
              type="text"
              value={formData.itemName}
              onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
              required
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows="4"
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Item Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition"
            />
            {formData.image && (
              <p className="text-sm text-slate-400 mt-1">Selected: {formData.image.name}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Starting Price (₹)</label>
              <input
                type="number"
                value={formData.startingPrice}
                onChange={(e) => setFormData({ ...formData, startingPrice: e.target.value })}
                required
                min="0"
                step="1"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Duration</label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition"
              >
                <option value="3600">1 Hour</option>
                <option value="86400">1 Day</option>
                <option value="604800">1 Week</option>
                <option value="2592000">30 Days</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded text-white focus:outline-none focus:border-orange-500 transition"
            >
              <option>General</option>
              <option>Electronics</option>
              <option>Art</option>
              <option>Collectibles</option>
              <option>Jewelry</option>
              <option>Fashion</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition"
          >
            Create Auction
          </button>
        </div>
      </form>
    </div>
  )
}

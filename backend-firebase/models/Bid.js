import mongoose from 'mongoose'

const bidSchema = new mongoose.Schema({
  auctionId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Auction'
  },
  bidderId: {
    type: String,
    required: true,
    ref: 'User'
  },
  bidAmount: {
    type: Number,
    required: true,
    min: 0
  },
  isAutoBid: {
    type: Boolean,
    default: false
  },
  maxAutoBidAmount: {
    type: Number,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

// Index for efficient queries
bidSchema.index({ auctionId: 1, bidAmount: -1 })
bidSchema.index({ bidderId: 1 })

export default mongoose.model('Bid', bidSchema)

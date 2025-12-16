import mongoose from 'mongoose'

const auctionSchema = new mongoose.Schema({
  sellerId: {
    type: String,
    required: true,
    ref: 'User'
  },
  itemName: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: false
  },
  startingPrice: {
    type: Number,
    required: true,
    min: 0
  },
  currentHighestBid: {
    type: Number,
    default: 0
  },
  bidCount: {
    type: Number,
    default: 0
  },
  endTime: {
    type: Date,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['General', 'Electronics', 'Art', 'Collectibles', 'Jewelry', 'Fashion']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  winnerId: {
    type: String,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

// Update the updatedAt field before saving
auctionSchema.pre('save', function (next) {
  this.updatedAt = Date.now()
  next()
})

export default mongoose.model('Auction', auctionSchema)

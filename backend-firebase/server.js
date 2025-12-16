import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import morgan from 'morgan'
import jwt from 'jsonwebtoken'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

// Load environment variables
dotenv.config()

const app = express()

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: false,
}))
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}))
app.use(express.json({ limit: '10mb' }))
app.use(morgan('combined'))

// Configure Multer for file uploads
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    // Sanitize filename: remove special chars, replace spaces with hyphens
    const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9.]/g, '-').replace(/-+/g, '-')
    cb(null, Date.now() + '-' + sanitizedName)
  }
})

const upload = multer({ storage: storage })

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later.'
})

app.use('/api/', apiLimiter)

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/e-auction')
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection failed:', error)
    process.exit(1)
  }
}

connectDB()

// Simple auth middleware
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split('Bearer ')[1]
    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

// Models
import User from './models/User.js'
import Auction from './models/Auction.js'
import Bid from './models/Bid.js'

// Routes

// Auth routes - simple token verification
app.post('/api/auth/verify-token', async (req, res) => {
  try {
    const { idToken } = req.body

    // For demo, create a simple user if not exists
    let user = await User.findOne({ email: 'demo@user.com' })

    if (!user) {
      user = new User({
        uid: 'demo-user-123',
        email: 'demo@user.com',
        firstName: 'Demo',
        lastName: 'User',
        role: 'seller'
      })
      await user.save()
    }

    // Create a simple JWT token
    const token = jwt.sign(
      { uid: user.uid, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    )

    res.json({
      user: {
        id: user._id,
        uid: user.uid,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role
      },
      token
    })
  } catch (error) {
    console.error('Token verification error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Auction routes
app.get('/api/auctions', async (req, res) => {
  try {
    const auctions = await Auction.find({ isActive: true })
      .sort({ createdAt: -1 })
    res.json({ auctions })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/auctions', upload.single('image'), async (req, res) => {
  try {
    const { itemName, description, startingPrice, duration, category, sellerId } = req.body
    let imageUrl = req.body.imageUrl

    if (req.file) {
      imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
    }

    const auction = new Auction({
      sellerId,
      itemName,
      description,
      imageUrl,
      startingPrice,
      currentHighestBid: startingPrice,
      endTime: new Date(Date.now() + parseInt(duration) * 1000),
      category,
      isActive: true
    })

    await auction.save()
    res.status(201).json(auction)
  } catch (error) {
    console.error('Auction creation error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/auctions/:id', async (req, res) => {
  try {
    const auction = await Auction.findById(req.params.id)
    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' })
    }

    // Manually populate seller since store sellerId is a string UID, not ObjectId
    const seller = await User.findOne({ uid: auction.sellerId }).select('firstName lastName sellerRating')

    // Convert to object to attach seller info
    const auctionObj = auction.toObject()
    auctionObj.sellerId = seller || { firstName: 'Unknown', lastName: 'Seller' }

    res.json(auctionObj)
  } catch (error) {
    console.error("Error fetching auction:", error)
    res.status(500).json({ error: 'Server error' })
  }
})

// Bid routes
app.get('/api/bids/auction/:id', async (req, res) => {
  try {
    const bids = await Bid.find({ auctionId: req.params.id })
      .sort({ createdAt: -1 })
      .populate('bidderId', 'firstName lastName')
    res.json({ bids })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.post('/api/bids', authMiddleware, async (req, res) => {
  try {
    const { auctionId, bidAmount } = req.body

    // Find user to get _id for reference
    const user = await User.findOne({ uid: req.user.uid })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const bidderId = user._id // Use _id for Mongoose population to work

    const auction = await Auction.findById(auctionId)
    if (!auction) {
      return res.status(404).json({ error: 'Auction not found' })
    }

    if (!auction.isActive || new Date(auction.endTime) < new Date()) {
      return res.status(400).json({ error: 'Auction has ended' })
    }

    if (bidAmount <= auction.currentHighestBid) {
      return res.status(400).json({ error: 'Bid must be higher than current bid' })
    }

    const bid = new Bid({
      auctionId,
      bidderId,
      bidAmount
    })

    await bid.save()

    // Update auction
    auction.currentHighestBid = bidAmount
    auction.bidCount += 1
    auction.winnerId = bidderId
    await auction.save()

    res.status(201).json({ bid, auction })
  } catch (error) {
    console.error('Bid placement error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/api/bids/user/history', authMiddleware, async (req, res) => {
  try {
    // Need to find the user's _id first because bids allow store _id as bidderId
    const user = await User.findOne({ uid: req.user.uid })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const bids = await Bid.find({ bidderId: user._id })
      .sort({ createdAt: -1 })
      .populate('auctionId')
    res.json({ bids })
  } catch (error) {
    console.error('Fetch user bids error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// User routes
app.get('/api/users/:uid/auctions/active', async (req, res) => {
  try {
    const auctions = await Auction.find({
      sellerId: req.params.uid,
      isActive: true
    }).sort({ createdAt: -1 })

    res.json({ auctions })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
const PORT = process.env.PORT || 5001
app.listen(PORT, () => {
  console.log(`BidHive server running on port ${PORT}`)
})

export default app

# BidHive - E-commerce Auction Platform

BidHive is a full-stack e-commerce auction application that allows users to list items for auction, place bids, and track their bidding history.

## Technology Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS 4
- **State Management**: SWR (Stale-While-Revalidate)
- **Routing**: React Router 7
- **HTTP Client**: Native fetch / SWR

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: Custom JWT (JSON Web Tokens)
- **File Uploads**: Multer
- **Security**: Helmet, Rate Limit, CORS

## Project Structure

```
E-commerce_Auction/
├── src/                # Frontend React source code
│   ├── components/     # Reusable UI components
│   ├── pages/         # Application pages/routes
│   ├── styles/        # CSS and Tailwind setup
│   └── ...
├── backend-firebase/   # Backend Node.js/Express server
│   ├── models/        # Mongoose database models (User, Auction, Bid)
│   ├── uploads/       # Directory for uploaded images
│   ├── server.js      # Main server entry point
│   └── package.json   # Backend dependencies
├── package.json        # Frontend dependencies and scripts
└── README.md           # This file
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (Local instance or Atlas URI)

### Installation

1. **Clone the repository** (if not already local).

2. **Setup Frontend**:
   ```bash
   # In the root directory
   npm install
   ```

3. **Setup Backend**:
   ```bash
   cd backend-firebase
   npm install
   ```

## Configuration

### Backend Environment Variables
Create a `.env` file in `backend-firebase/` with the following variables:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/e-auction
JWT_SECRET=your_super_secret_key_here
```

## Running the Application

### Start the Backend Server
```bash
cd backend-firebase
npm run dev
# Server runs on http://localhost:5001
```

### Start the Frontend Development Server
```bash
# In the root directory
npm run dev
# Frontend runs on http://localhost:5173
```

## Features

- **User Authentication**: Sign up and login (currently using simplified demo auth/JWT).
- **Create Auctions**: Sellers can list items with descriptions, starting prices, and images.
- **Bidding System**: Users can place bids on active auctions. Real-time validation ensures bids are higher than the current maximum.
- **Image Uploads**: Products can have images uploaded directly to the server.
- **Dashboard**: Users can view their active auctions and bidding history.
- **Responsive Design**: precise UI built with Tailwind CSS.

## API Endpoints

### Auth
- `POST /api/auth/verify-token` - Authenticate/Register user.

### Auctions
- `GET /api/auctions` - List all active auctions.
- `POST /api/auctions` - Create a new auction (Multipart form data for image).
- `GET /api/auctions/:id` - Get details of a specific auction.
- `GET /api/users/:uid/auctions/active` - Get active auctions for a specific seller.

### Bids
- `GET /api/bids/auction/:id` - Get all bids for an auction.
- `POST /api/bids` - Place a new bid.
- `GET /api/bids/user/history` - Get bidding history for the logged-in user.

## Notes
- The current authentication implementation in `server.js` uses a simplified flow for demonstration.
- Images are stored locally in `backend-firebase/uploads`.

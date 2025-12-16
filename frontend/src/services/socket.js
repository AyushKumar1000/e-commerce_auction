import io from "socket.io-client"

let socket = null

export const initializeSocket = (token) => {
  socket = io(import.meta.env.VITE_SOCKET_URL, {
    auth: {
      token,
    },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  })

  socket.on("connect", () => {
    console.log("[Socket] Connected:", socket.id)
  })

  socket.on("error", (error) => {
    console.error("[Socket] Error:", error)
  })

  socket.on("disconnect", () => {
    console.log("[Socket] Disconnected")
  })

  return socket
}

export const getSocket = () => socket

export const joinAuction = (auctionId) => {
  if (socket) {
    socket.emit("join_auction", auctionId)
  }
}

export const leaveAuction = (auctionId) => {
  if (socket) {
    socket.emit("leave_auction", auctionId)
  }
}

export const placeBid = (data) => {
  if (socket) {
    socket.emit("place_bid", data)
  }
}

export const onBidPlaced = (callback) => {
  if (socket) {
    socket.on("bid_placed", callback)
  }
}

export const onAuctionEnded = (callback) => {
  if (socket) {
    socket.on("auction_ended", callback)
  }
}

export const onAuctionState = (callback) => {
  if (socket) {
    socket.on("auction_state", callback)
  }
}

export const onBidHistory = (callback) => {
  if (socket) {
    socket.on("bid_history", callback)
  }
}

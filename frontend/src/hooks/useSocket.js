"use client"

import { useEffect, useRef } from "react"
import { initializeSocket, getSocket, joinAuction } from "../services/socket"

export const useSocket = (token, auctionId) => {
  const socketRef = useRef(null)

  useEffect(() => {
    if (!token) return

    // Initialize socket if not already done
    if (!socketRef.current) {
      socketRef.current = initializeSocket(token)
    }

    // Join auction room
    if (auctionId) {
      joinAuction(auctionId)
    }

    return () => {
      // Cleanup is handled by socket.io-client
    }
  }, [token, auctionId])

  return socketRef.current || getSocket()
}

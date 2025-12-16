"use client"

import { createContext, useContext, useState, useCallback } from "react"
import useSWR from "swr"

const AuctionContext = createContext()

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api"

const fetcher = async (url, token) => {
  const response = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  })

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}))
    throw new Error(errorBody.error || "Failed to load auctions")
  }

  return response.json()
}

export const AuctionProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    category: "",
    search: "",
    sort: "newest",
  })

  const queryString = new URLSearchParams({
    ...(filters.category && { category: filters.category }),
    ...(filters.search && { search: filters.search }),
    sort: filters.sort,
  }).toString()

  const {
    data: auctionsData,
    isLoading: auctionsLoading,
    mutate: mutateAuctions,
  } = useSWR(`${API_BASE_URL}/auctions?${queryString}`, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  })

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  return (
    <AuctionContext.Provider
      value={{
        auctions: auctionsData?.auctions || [],
        auctionsLoading,
        filters,
        updateFilters,
        mutateAuctions,
      }}
    >
      {children}
    </AuctionContext.Provider>
  )
}

export const useAuction = () => {
  const context = useContext(AuctionContext)
  if (!context) {
    throw new Error("useAuction must be used within AuctionProvider")
  }
  return context
}

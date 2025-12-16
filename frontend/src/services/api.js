const API_URL = 'http://localhost:5001/api'

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token")
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  }

  // Don't set Content-Type for FormData, browser sets it with boundary
  if (options.body instanceof FormData) {
    delete headers["Content-Type"]
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "API call failed")
  }

  return response.json()
}

export const auth = {
  // Firebase handles auth, this is for token verification
  verifyToken: (idToken) =>
    apiCall("/auth/verify-token", {
      method: "POST",
      body: JSON.stringify({ idToken }),
    }),
}

export const auctions = {
  getAll: (params) => {
    const query = new URLSearchParams(params).toString()
    return apiCall(`/auctions?${query}`)
  },

  getById: (id) => apiCall(`/auctions/${id}`),

  create: (data) =>
    apiCall("/auctions", {
      method: "POST",
      body: data instanceof FormData ? data : JSON.stringify(data),
    }),

  update: (id, data) =>
    apiCall(`/auctions/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
}

export const bids = {
  place: (auctionId, bidAmount, autoBid = false, maxAutoBidAmount = null) =>
    apiCall("/bids", {
      method: "POST",
      body: JSON.stringify({
        auctionId,
        bidAmount,
        autoBid,
        maxAutoBidAmount,
      }),
    }),

  getHistory: (auctionId) => apiCall(`/bids/auction/${auctionId}`),

  getUserBids: () => apiCall("/bids/user/history"),
}

export const payments = {
  createIntent: (auctionId, shippingAddress) =>
    apiCall("/payments/create-intent", {
      method: "POST",
      body: JSON.stringify({ auctionId, shippingAddress }),
    }),

  confirm: (transactionId) =>
    apiCall("/payments/confirm", {
      method: "POST",
      body: JSON.stringify({ transactionId }),
    }),
}

export const users = {
  getProfile: (id) => apiCall(`/users/${id}`),

  updateProfile: (data) =>
    apiCall("/users", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getActiveAuctions: (id) => apiCall(`/users/${id}/auctions/active`),

  getWonAuctions: (id) => apiCall(`/users/${id}/auctions/won`),
}

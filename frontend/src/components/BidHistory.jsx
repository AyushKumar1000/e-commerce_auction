export default function BidHistory({ bids }) {
  if (!bids || bids.length === 0) {
    return <p className="text-slate-400 text-sm text-center py-4">No bids yet</p>
  }

  return (
    <div className="space-y-3">
      {bids.map((bid, index) => (
        <div
          key={bid._id || index}
          className="flex justify-between items-center py-2 border-b border-slate-700 last:border-0"
        >
          <div>
            <p className="text-white font-medium">
              {bid.bidderId?.firstName} {bid.bidderId?.lastName}
            </p>
            <p className="text-xs text-slate-500">
              {new Date(bid.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>
          <p className="text-orange-500 font-semibold">₹{Math.floor(bid.bidAmount)}</p>
        </div>
      ))}
    </div>
  )
}

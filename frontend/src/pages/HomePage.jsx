import { Link } from "react-router-dom"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl font-bold text-white mb-4">Welcome to BidHive</h1>
        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Experience the thrill of live bidding with real-time updates. Bid on exclusive items, win auctions, or sell
          your own.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/auctions"
            className="px-8 py-3 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition"
          >
            Browse Auctions
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-orange-500 mb-3">Real-Time Bidding</h3>
          <p className="text-slate-300 text-sm">Live updates for all auction activity</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-orange-500 mb-3">Secure Platform</h3>
          <p className="text-slate-300 text-sm">Safe and secure auction experience</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-orange-500 mb-3">Easy to Use</h3>
          <p className="text-slate-300 text-sm">Simple and intuitive interface</p>
        </div>
      </section>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950 bg-opacity-95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-orange-500 rounded"></div>
            <span className="text-xl font-bold text-orange-500">BidHive</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Live E-Commerce
          <br />
          <span className="text-orange-500">Auction Platform</span>
        </h1>
        <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          BidHive is a production-ready full-stack auction platform with real-time bidding, anti-sniping protection,
          auto-bidding, and secure payments. Experience the thrill of competitive bidding with instant updates.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <a
            href="#features"
            className="px-8 py-4 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition"
          >
            Explore Features
          </a>
          <a
            href="#tech-stack"
            className="px-8 py-4 bg-slate-800 text-white font-semibold rounded hover:bg-slate-700 transition"
          >
            View Tech Stack
          </a>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-12 grid md:grid-cols-4 gap-6 mb-12">
        <StatCard label="Real-Time Bidding" value="Socket.IO" />
        <StatCard label="Auto Bidding" value="Enabled" />
        <StatCard label="Secure Payments" value="Stripe" />
        <StatCard label="Admin Dashboard" value="Full Control" />
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Platform Features</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            title="Real-Time Bidding"
            description="WebSocket-powered live updates ensure all bidders see the latest bids instantly without page refreshes."
          />
          <FeatureCard
            title="Anti-Sniping Protection"
            description="Auctions automatically extend by 30 seconds when bids are placed in the final moments, ensuring fair competition."
          />
          <FeatureCard
            title="Auto-Bidding System"
            description="Set your maximum bid and let the system automatically bid on your behalf up to that limit."
          />
          <FeatureCard
            title="Seller Dashboard"
            description="Create auctions, monitor live bids, track analytics, and manage all your listings from one place."
          />
          <FeatureCard
            title="Buyer Features"
            description="Browse active auctions, place bids, track won items, manage watchlist, and secure checkout."
          />
          <FeatureCard
            title="Admin Control"
            description="Comprehensive dashboard for user management, auction moderation, analytics, and platform settings."
          />
          <FeatureCard
            title="Secure Payments"
            description="Stripe integration ensures PCI-compliant, encrypted payment processing for all transactions."
          />
          <FeatureCard
            title="User Authentication"
            description="JWT-based auth with role-based access control (buyer, seller, admin) and secure password hashing."
          />
          <FeatureCard
            title="Notifications"
            description="Real-time alerts for outbids, auction endings, payment confirmations, and other important events."
          />
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech-stack" className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Technology Stack</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Backend */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-orange-500 mb-6">Backend</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Node.js & Express</p>
                  <p className="text-sm text-slate-400">
                    RESTful API with middleware for auth, validation, rate limiting
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Socket.IO</p>
                  <p className="text-sm text-slate-400">
                    Real-time bidding, live auction updates, WebSocket communication
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">MongoDB & Mongoose</p>
                  <p className="text-sm text-slate-400">
                    Document database with schemas for users, auctions, bids, transactions
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">JWT & bcrypt</p>
                  <p className="text-sm text-slate-400">Secure authentication and password hashing</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Stripe API</p>
                  <p className="text-sm text-slate-400">Secure payment processing for auctions</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Node-cron</p>
                  <p className="text-sm text-slate-400">
                    Background scheduler for auction timers and auto-bid processing
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Frontend */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-orange-500 mb-6">Frontend</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">React 18</p>
                  <p className="text-sm text-slate-400">Component-based UI with hooks and context API</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Vite</p>
                  <p className="text-sm text-slate-400">Lightning-fast build tool for development and production</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">React Router</p>
                  <p className="text-sm text-slate-400">Client-side routing for SPA navigation</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Socket.IO Client</p>
                  <p className="text-sm text-slate-400">Real-time WebSocket client for live bidding</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">SWR</p>
                  <p className="text-sm text-slate-400">Data fetching library with caching and revalidation</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-orange-500 mt-1">→</span>
                <div>
                  <p className="font-semibold">Tailwind CSS</p>
                  <p className="text-sm text-slate-400">Utility-first CSS framework for responsive design</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="container mx-auto px-4 py-16 bg-slate-900 rounded-lg border border-slate-800 my-12 p-8">
        <h2 className="text-3xl font-bold text-white mb-6">System Architecture</h2>

        <div className="space-y-6 text-slate-300">
          <div>
            <h3 className="text-lg font-semibold text-orange-500 mb-2">Separation of Concerns</h3>
            <p>
              BidHive is built with a clear separation between frontend (React SPA) and backend (Node.js API server).
              This allows for independent scaling, deployment, and maintenance.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-orange-500 mb-2">Real-Time Communication</h3>
            <p>
              Socket.IO establishes WebSocket connections for live bidding. When a bid is placed, all connected viewers
              are instantly notified without page refreshes.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-orange-500 mb-2">Auction Lifecycle</h3>
            <p>
              Auctions are managed server-side with a scheduler that runs every 10 seconds to check for ended auctions,
              process auto-bids, and send notifications.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-orange-500 mb-2">Security Layers</h3>
            <p>
              Authentication via JWT, password hashing with bcrypt, rate limiting, input validation, CORS protection,
              and Stripe for PCI-compliant payments.
            </p>
          </div>
        </div>
      </section>

      {/* Deployment Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">How to Deploy</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <DeploymentStep
            number="1"
            title="Backend Deployment"
            steps={[
              "Clone backend folder to GitHub",
              "Connect to Heroku, Railway, or AWS EC2",
              "Set environment variables (MongoDB URI, JWT secret, Stripe keys)",
              "Deploy with auto-CI/CD",
            ]}
          />
          <DeploymentStep
            number="2"
            title="Frontend Deployment"
            steps={[
              "Clone frontend folder to GitHub",
              "Connect to Vercel or Netlify",
              "Set environment variables (API URL, Socket URL)",
              "Auto-deploys on push",
            ]}
          />
          <DeploymentStep
            number="3"
            title="Database Setup"
            steps={[
              "Create MongoDB Atlas cluster (free tier available)",
              "Or use PostgreSQL with Neon/AWS RDS",
              "Store connection string in backend .env",
              "Schemas auto-create on first run",
            ]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Ready to Launch Your Auction Platform?</h2>
        <p className="text-xl text-slate-300 mb-8">Download the complete BidHive source code and deploy in minutes.</p>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold text-white mb-4">Project Files</h3>
          <div className="text-left space-y-2 text-sm text-slate-300 mb-6">
            <p>
              <span className="text-orange-500 font-mono">/backend</span> - Express.js server with Socket.IO
            </p>
            <p>
              <span className="text-orange-500 font-mono">/frontend</span> - React SPA with Vite
            </p>
            <p>
              <span className="text-orange-500 font-mono">All dependencies listed in package.json</span>
            </p>
            <p>
              <span className="text-orange-500 font-mono">Environment templates included (.env.example)</span>
            </p>
          </div>

          <a
            href="#"
            className="inline-block px-8 py-3 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition"
          >
            Download Full Project
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900 mt-12">
        <div className="container mx-auto px-4 py-8 text-center text-slate-400">
          <p>&copy; 2025 BidHive - Production-Ready Auction Platform</p>
          <p className="text-sm mt-2">Built with Node.js, React, MongoDB, and Socket.IO</p>
        </div>
      </footer>
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 text-center">
      <p className="text-slate-400 text-sm mb-2">{label}</p>
      <p className="text-2xl font-bold text-orange-500">{value}</p>
    </div>
  )
}

function FeatureCard({ title, description }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-orange-500 transition">
      <h3 className="text-lg font-semibold text-orange-500 mb-3">{title}</h3>
      <p className="text-slate-300 text-sm leading-relaxed">{description}</p>
    </div>
  )
}

function DeploymentStep({ number, title, steps }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-sm">
          {number}
        </div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <ul className="space-y-2 text-sm text-slate-300">
        {steps.map((step, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="text-orange-500 mt-1">•</span>
            <span>{step}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

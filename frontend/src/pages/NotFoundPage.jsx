import { Link } from "react-router-dom"

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-orange-500 mb-4">404</h1>
        <p className="text-2xl font-semibold text-white mb-4">Page Not Found</p>
        <p className="text-slate-400 mb-8">The page you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="px-6 py-3 bg-orange-500 text-white font-semibold rounded hover:bg-orange-600 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { AuctionProvider } from "./context/AuctionContext"
import { FirebaseAuthProvider } from "./context/FirebaseAuthContext"
import Header from "./components/Header"
import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"
import BrowseAuctionsPage from "./pages/BrowseAuctionsPage"
import AuctionDetailPage from "./pages/AuctionDetailPage"
import CheckoutPage from "./pages/CheckoutPage"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import DashboardPage from "./pages/DashboardPage"
import NotFoundPage from "./pages/NotFoundPage"

export default function App() {
  return (
    <Router>
      <FirebaseAuthProvider>
        <AuctionProvider>
          <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/auctions" element={<BrowseAuctionsPage />} />
                <Route path="/auctions/:id" element={<AuctionDetailPage />} />
                <Route path="/checkout/:transactionId" element={<CheckoutPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </AuctionProvider>
      </FirebaseAuthProvider>
    </Router>
  )
}

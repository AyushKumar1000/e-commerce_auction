export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-orange-500 mb-4">About</h3>
            <p className="text-sm text-slate-400">BidHive - Live auction platform for competitive bidding</p>
          </div>
          <div>
            <h3 className="font-bold text-orange-500 mb-4">Features</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>
                <a href="#" className="hover:text-orange-400">
                  Real-time Bidding
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Auto Bidding
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Secure Payments
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-orange-500 mb-4">Support</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>
                <a href="#" className="hover:text-orange-400">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Policies
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-orange-500 mb-4">Legal</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>
                <a href="#" className="hover:text-orange-400">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-orange-400">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>&copy; 2025 BidHive. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

import React, { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Trade from './pages/Trade'
import Portfolio from './pages/Portfolio'

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  return (
    <div className="min-h-screen bg-crypto-bg">
      {/* Navigation Bar */}
      <nav className="bg-crypto-card border-b border-crypto-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-crypto-yellow to-crypto-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">₿</span>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-crypto-yellow to-crypto-blue bg-clip-text text-transparent">
                CryptoTrader Pro
              </span>
            </div>
            
            <div className="flex gap-2 md:gap-4">
              <button
                onClick={() => setActivePage('dashboard')}
                className={`px-3 md:px-4 py-2 rounded-lg transition text-sm md:text-base ${
                  activePage === 'dashboard' 
                    ? 'bg-crypto-yellow text-black' 
                    : 'text-gray-400 hover:text-white hover:bg-crypto-cardHover'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActivePage('trade')}
                className={`px-3 md:px-4 py-2 rounded-lg transition text-sm md:text-base ${
                  activePage === 'trade' 
                    ? 'bg-crypto-yellow text-black' 
                    : 'text-gray-400 hover:text-white hover:bg-crypto-cardHover'
                }`}
              >
                Trade
              </button>
              <button
                onClick={() => setActivePage('portfolio')}
                className={`px-3 md:px-4 py-2 rounded-lg transition text-sm md:text-base ${
                  activePage === 'portfolio' 
                    ? 'bg-crypto-yellow text-black' 
                    : 'text-gray-400 hover:text-white hover:bg-crypto-cardHover'
                }`}
              >
                Portfolio
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {activePage === 'dashboard' && <Dashboard />}
      {activePage === 'trade' && <Trade />}
      {activePage === 'portfolio' && <Portfolio />}
    </div>
  )
}

export default App
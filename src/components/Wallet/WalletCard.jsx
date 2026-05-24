import React, { useState } from 'react'

const WalletCard = ({ wallet }) => {
  const [showBalance, setShowBalance] = useState(true)
  
  const totalValue = Object.entries(wallet).reduce((total, [coin, amount]) => {
    if (coin === 'USDT') return total + amount
    return total
  }, 0)
  
  const formatNumber = (num) => {
    if (num >= 1000) return num.toLocaleString()
    if (num >= 1) return num.toFixed(2)
    return num.toFixed(4)
  }
  
  return (
    <div className="bg-gradient-to-br from-crypto-card to-crypto-cardHover rounded-2xl p-5 border border-crypto-border shadow-xl">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-400 text-sm">Total Balance</p>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold">
              {showBalance ? `$${totalValue.toLocaleString()}` : '••••••'}
            </p>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="text-gray-400 hover:text-white transition text-xl"
            >
              {showBalance ? '👁️' : '🔒'}
            </button>
          </div>
        </div>
        <div className="w-10 h-10 bg-crypto-yellow/20 rounded-full flex items-center justify-center">
          <span className="text-crypto-yellow text-xl">💰</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm py-1">
          <span className="text-gray-400">USDT</span>
          <span className="font-mono">{formatNumber(wallet.USDT)}</span>
        </div>
        {Object.entries(wallet).filter(([coin]) => coin !== 'USDT' && wallet[coin] > 0).map(([coin, amount]) => (
          <div key={coin} className="flex justify-between text-sm py-1">
            <span className="text-gray-400">{coin}</span>
            <span className="font-mono">{formatNumber(amount)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WalletCard
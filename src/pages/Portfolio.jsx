import React from 'react'
import WalletCard from '../components/Wallet/WalletCard'
import TransactionHistory from '../components/TransactionHistory/TransactionHistory'
import { useWallet } from '../hooks/useLocalStorage'
import { marketData } from '../data/marketData'

const Portfolio = () => {
  const { wallet, transactions } = useWallet()
  
  const portfolioValue = Object.entries(wallet).reduce((total, [coin, amount]) => {
    if (coin === 'USDT') return total + amount
    const marketPrice = marketData.find(m => m.symbol === `${coin}/USDT`)?.price || 0
    return total + (amount * marketPrice)
  }, 0)

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-crypto-yellow to-crypto-blue bg-clip-text text-transparent">
          Portfolio
        </h1>
        <p className="text-gray-400 text-sm mt-1">Track your assets and transaction history</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WalletCard wallet={wallet} />
        </div>
        
        <div className="lg:col-span-2 bg-crypto-card rounded-xl border border-crypto-border p-6">
          <h3 className="font-semibold mb-4">📈 Portfolio Summary</h3>
          <div className="mb-4 pb-4 border-b border-crypto-border">
            <p className="text-gray-400 text-sm">Total Value</p>
            <p className="text-3xl font-bold">${portfolioValue.toLocaleString()}</p>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-gray-400 text-sm">Holdings</h4>
            {Object.entries(wallet).map(([coin, amount]) => {
              if (amount === 0) return null
              const marketPrice = marketData.find(m => m.symbol === `${coin}/USDT`)?.price || 1
              const value = coin === 'USDT' ? amount : amount * marketPrice
              const percentage = (value / portfolioValue) * 100
              return (
                <div key={coin} className="flex justify-between items-center">
                  <div>
                    <span className="font-medium">{coin}</span>
                    <span className="text-gray-400 text-sm ml-2">{amount.toFixed(4)}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono">${value.toLocaleString()}</span>
                    <span className="text-gray-400 text-sm ml-2">({percentage.toFixed(1)}%)</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      
      <div className="mt-6">
        <TransactionHistory transactions={transactions} title="All Transactions" />
      </div>
    </div>
  )
}

export default Portfolio
import React, { useState, useEffect } from 'react'
import { addTransaction } from '../../utils/storage'
import { marketData } from '../../data/marketData'

const BuySellModal = ({ isOpen, onClose, symbol, wallet, setWallet, setTransactions }) => {
  const [type, setType] = useState('BUY')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  const currentPrice = marketData.find(m => m.symbol === symbol)?.price || 50000
  const totalCost = amount ? parseFloat(amount) * currentPrice : 0
  const coin = symbol?.split('/')[0] || 'BTC'
  
  useEffect(() => {
    if (isOpen) {
      setAmount('')
      setError('')
      setSuccess('')
    }
  }, [isOpen, symbol])
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    
    const numAmount = parseFloat(amount)
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount')
      return
    }
    
    const result = addTransaction({
      type,
      symbol,
      amount: numAmount,
      price: currentPrice,
    }, wallet, setWallet, setTransactions)
    
    if (result.success) {
      setSuccess(`${type} order placed! ${numAmount} ${coin} at $${currentPrice.toLocaleString()}`)
      setTimeout(() => {
        onClose()
      }, 1500)
    } else {
      setError(result.error)
    }
  }
  
  const setMaxAmount = () => {
    if (type === 'BUY') {
      const maxAmount = wallet.USDT / currentPrice
      setAmount(maxAmount.toFixed(6))
    } else {
      setAmount(wallet[coin]?.toString() || '0')
    }
  }
  
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-slide-up">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-crypto-card rounded-2xl w-full max-w-md border border-crypto-border shadow-2xl">
        <div className="flex border-b border-crypto-border">
          <button
            onClick={() => setType('BUY')}
            className={`flex-1 py-4 text-center font-semibold transition ${
              type === 'BUY' ? 'text-crypto-green border-b-2 border-crypto-green bg-crypto-green/5' : 'text-gray-400'
            }`}
          >
            🟢 Buy
          </button>
          <button
            onClick={() => setType('SELL')}
            className={`flex-1 py-4 text-center font-semibold transition ${
              type === 'SELL' ? 'text-crypto-red border-b-2 border-crypto-red bg-crypto-red/5' : 'text-gray-400'
            }`}
          >
            🔴 Sell
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Asset</span>
              <span className="font-medium">{symbol}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Market Price</span>
              <span className="font-mono font-medium">${currentPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Available</span>
              <span className="font-mono">
                {type === 'BUY' ? `${wallet.USDT.toFixed(2)} USDT` : `${wallet[coin]?.toFixed(6) || 0} ${coin}`}
              </span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-400 mb-2">Amount ({coin})</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.0001"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-crypto-bg border border-crypto-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-crypto-yellow transition pr-20"
                  placeholder="0.00"
                />
                <button
                  type="button"
                  onClick={setMaxAmount}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-crypto-border rounded text-xs hover:bg-crypto-yellow hover:text-black transition"
                >
                  MAX
                </button>
              </div>
            </div>
            
            <div className="bg-crypto-bg rounded-lg p-4 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Total</span>
                <span className="font-bold text-lg">${totalCost.toLocaleString()} USDT</span>
              </div>
            </div>
            
            {error && (
              <div className="mb-4 p-3 bg-crypto-red/20 border border-crypto-red rounded-lg text-crypto-red text-sm">
                ⚠️ {error}
              </div>
            )}
            
            {success && (
              <div className="mb-4 p-3 bg-crypto-green/20 border border-crypto-green rounded-lg text-crypto-green text-sm">
                ✅ {success}
              </div>
            )}
            
            <button
              type="submit"
              className={`w-full py-3 rounded-lg font-bold transition transform hover:scale-[1.02] ${
                type === 'BUY'
                  ? 'bg-crypto-green hover:bg-crypto-green/80'
                  : 'bg-crypto-red hover:bg-crypto-red/80'
              }`}
            >
              {type === 'BUY' ? 'Buy' : 'Sell'} {coin}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BuySellModal
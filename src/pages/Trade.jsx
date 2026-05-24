import React, { useState } from 'react'
import CandlestickChart from '../components/Chart/CandlestickChart'
import BuySellModal from '../components/BuySellModal/BuySellModal'
import MarketList from '../components/MarketList/MarketList'
import { useWallet } from '../hooks/useLocalStorage'

const Trade = () => {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { wallet, setWallet, setTransactions } = useWallet()

  return (
    <div className="min-h-screen bg-crypto-bg">
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-crypto-yellow to-crypto-blue bg-clip-text text-transparent">
            Trade
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">Buy and sell cryptocurrencies with real-time charts</p>
        </div>
        
        {/* Main grid - responsive */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Market List Sidebar - Full width on mobile, sidebar on desktop */}
          <div className="lg:w-80 xl:w-96 order-2 lg:order-1">
            <MarketList onSelectPair={setSelectedPair} selectedPair={selectedPair} />
          </div>
          
          {/* Chart and Trade Area */}
          <div className="flex-1 order-1 lg:order-2">
            <CandlestickChart symbol={selectedPair} />
            
            {/* Quick stats and trade button */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-crypto-card rounded-xl border border-crypto-border p-3 sm:p-4">
                <p className="text-gray-400 text-xs sm:text-sm">Available USDT</p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold font-mono">
                  ${wallet.USDT?.toLocaleString()}
                </p>
              </div>
              <div className="bg-crypto-card rounded-xl border border-crypto-border p-3 sm:p-4">
                <p className="text-gray-400 text-xs sm:text-sm">Available {selectedPair?.split('/')[0]}</p>
                <p className="text-lg sm:text-xl md:text-2xl font-bold font-mono">
                  {wallet[selectedPair?.split('/')[0]]?.toFixed(6) || '0.000000'}
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full mt-4 py-3 sm:py-4 bg-gradient-to-r from-crypto-yellow to-crypto-blue rounded-xl font-bold text-white transition hover:scale-[1.02] shadow-lg text-sm sm:text-base"
            >
              🚀 Trade {selectedPair}
            </button>
          </div>
        </div>
        
        {/* Buy/Sell Modal */}
        <BuySellModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          symbol={selectedPair}
          wallet={wallet}
          setWallet={setWallet}
          setTransactions={setTransactions}
        />
      </div>
    </div>
  )
}

export default Trade
import React, { useState } from 'react'
import WalletCard from '../components/Wallet/WalletCard'
import MarketList from '../components/MarketList/MarketList'
import TransactionHistory from '../components/TransactionHistory/TransactionHistory'
import { useWallet } from '../hooks/useLocalStorage'

const Dashboard = () => {
  const { wallet, transactions } = useWallet()
  const [selectedPair, setSelectedPair] = useState('BTC/USDT')

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-crypto-yellow to-crypto-blue bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-400 text-sm mt-1">Welcome back! Here's your portfolio overview</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WalletCard wallet={wallet} />
        </div>
        <div className="lg:col-span-2">
          <MarketList onSelectPair={setSelectedPair} selectedPair={selectedPair} />
        </div>
      </div>
      
      <div className="mt-6">
        <TransactionHistory transactions={transactions.slice(0, 5)} title="Recent Transactions" />
      </div>
    </div>
  )
}

export default Dashboard
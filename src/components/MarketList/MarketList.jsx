import React, { useState } from 'react'
import { marketData } from '../../data/marketData'

const MarketList = ({ onSelectPair, selectedPair }) => {
  const [search, setSearch] = useState('')
  
  const filteredMarkets = marketData.filter(m => 
    m.symbol.toLowerCase().includes(search.toLowerCase()) ||
    m.name.toLowerCase().includes(search.toLowerCase())
  )
  
  return (
    <div className="bg-crypto-card rounded-xl border border-crypto-border overflow-hidden">
      <div className="p-4 border-b border-crypto-border">
        <h3 className="font-semibold mb-3">📊 Markets</h3>
        <input
          type="text"
          placeholder="Search coins..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-crypto-bg border border-crypto-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-crypto-yellow focus:ring-1 focus:ring-crypto-yellow transition"
        />
      </div>
      
      <div className="max-h-[450px] overflow-y-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-crypto-card border-b border-crypto-border">
            <tr>
              <th className="text-left p-3 text-gray-400 font-medium">Coin</th>
              <th className="text-right p-3 text-gray-400 font-medium">Price</th>
              <th className="text-right p-3 text-gray-400 font-medium">24h</th>
            </tr>
          </thead>
          <tbody>
            {filteredMarkets.map((market) => (
              <tr
                key={market.symbol}
                onClick={() => onSelectPair(market.symbol)}
                className={`border-b border-crypto-border cursor-pointer transition-all hover:bg-crypto-cardHover ${
                  selectedPair === market.symbol ? 'bg-crypto-yellow/10 border-l-2 border-l-crypto-yellow' : ''
                }`}
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{market.icon}</span>
                    <div>
                      <div className="font-medium">{market.symbol}</div>
                      <div className="text-xs text-gray-400">{market.name}</div>
                    </div>
                  </div>
                 </td>
                <td className="text-right p-3 font-mono font-medium">${market.price.toLocaleString()}</td>
                <td className={`text-right p-3 font-medium ${market.change >= 0 ? 'text-crypto-green' : 'text-crypto-red'}`}>
                  {market.change >= 0 ? '▲' : '▼'} {Math.abs(market.change)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MarketList
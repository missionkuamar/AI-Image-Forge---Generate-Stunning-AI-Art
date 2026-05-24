import React from 'react'

const TransactionHistory = ({ transactions, title = "Transaction History" }) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-crypto-card rounded-xl border border-crypto-border p-6 text-center">
        <p className="text-gray-400">No transactions yet. Start trading!</p>
      </div>
    )
  }
  
  return (
    <div className="bg-crypto-card rounded-xl border border-crypto-border overflow-hidden">
      <div className="p-4 border-b border-crypto-border">
        <h3 className="font-semibold">📜 {title}</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-crypto-bg">
            <tr>
              <th className="text-left p-3 text-gray-400 font-medium">Type</th>
              <th className="text-left p-3 text-gray-400 font-medium">Pair</th>
              <th className="text-right p-3 text-gray-400 font-medium">Amount</th>
              <th className="text-right p-3 text-gray-400 font-medium">Price</th>
              <th className="text-right p-3 text-gray-400 font-medium">Total</th>
              <th className="text-right p-3 text-gray-400 font-medium hidden md:table-cell">Time</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-crypto-border">
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    tx.type === 'BUY' ? 'bg-crypto-green/20 text-crypto-green' : 'bg-crypto-red/20 text-crypto-red'
                  }`}>
                    {tx.type}
                  </span>
                 </td>
                <td className="p-3 font-medium">{tx.symbol}</td>
                <td className="text-right p-3 font-mono">{tx.amount}</td>
                <td className="text-right p-3 font-mono">${tx.price.toLocaleString()}</td>
                <td className="text-right p-3 font-mono">${tx.total.toLocaleString()}</td>
                <td className="text-right p-3 text-gray-400 text-xs hidden md:table-cell">
                  {new Date(tx.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionHistory
export const marketData = [
  { symbol: 'BTC/USDT', name: 'Bitcoin', price: 52345.67, change: 2.34, volume: '2.3B', high: 53120.45, low: 51560.23, icon: '₿' },
  { symbol: 'ETH/USDT', name: 'Ethereum', price: 3120.45, change: -1.23, volume: '1.8B', high: 3180.32, low: 3080.15, icon: 'Ξ' },
  { symbol: 'BNB/USDT', name: 'Binance Coin', price: 412.78, change: 5.67, volume: '890M', high: 420.50, low: 398.20, icon: 'ⓑ' },
  { symbol: 'SOL/USDT', name: 'Solana', price: 98.45, change: 8.91, volume: '650M', high: 102.30, low: 94.20, icon: '◎' },
  { symbol: 'XRP/USDT', name: 'XRP', price: 0.5234, change: -0.87, volume: '420M', high: 0.5350, low: 0.5180, icon: '✕' },
  { symbol: 'ADA/USDT', name: 'Cardano', price: 0.3456, change: 1.23, volume: '310M', high: 0.3520, low: 0.3380, icon: '₳' },
  { symbol: 'DOGE/USDT', name: 'Dogecoin', price: 0.0823, change: -2.45, volume: '280M', high: 0.0850, low: 0.0810, icon: 'Ð' },
  { symbol: 'MATIC/USDT', name: 'Polygon', price: 0.7234, change: 3.21, volume: '195M', high: 0.7350, low: 0.7100, icon: '🔷' },
]

// Generate candlestick data based on timeframe
export const generateCandlestickData = (timeframe = '1D', basePrice = 52345.67) => {
  let data = []
  const now = new Date()
  let intervals = 100
  let intervalMinutes = 5
  
  switch(timeframe) {
    case '1D':
      intervals = 24
      intervalMinutes = 60
      break
    case '1W':
      intervals = 7
      intervalMinutes = 1440
      break
    case '1M':
      intervals = 30
      intervalMinutes = 1440
      break
    case '6M':
      intervals = 180
      intervalMinutes = 1440
      break
    case '1Y':
      intervals = 365
      intervalMinutes = 1440
      break
    case '5Y':
      intervals = 60
      intervalMinutes = 43200 // ~30 days per candle
      break
    default: // LIVE / 1D default
      intervals = 100
      intervalMinutes = 5
  }
  
  let currentPrice = basePrice
  let volatility = timeframe === '5Y' ? 0.03 : timeframe === '1Y' ? 0.02 : 0.01
  
  for (let i = intervals; i >= 0; i--) {
    const time = new Date(now)
    if (timeframe === '5Y') {
      time.setMonth(now.getMonth() - i * 0.5)
    } else {
      time.setMinutes(now.getMinutes() - i * intervalMinutes)
    }
    
    const changePercent = (Math.random() - 0.5) * volatility * 2
    const change = currentPrice * changePercent
    const open = currentPrice
    const close = currentPrice + change
    const high = Math.max(open, close) + Math.random() * Math.abs(change) * 0.5
    const low = Math.min(open, close) - Math.random() * Math.abs(change) * 0.5
    
    data.push({
      time: Math.floor(time.getTime() / 1000),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
    })
    
    currentPrice = close
  }
  
  return data
}

// Get current price for a symbol
export const getCurrentPrice = (symbol) => {
  const market = marketData.find(m => m.symbol === symbol)
  return market ? market.price : 52345.67
}
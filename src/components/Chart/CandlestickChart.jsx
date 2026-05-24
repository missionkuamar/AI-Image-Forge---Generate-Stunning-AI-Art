import React, { useState, useEffect, useRef } from 'react'
import { generateCandlestickData, getCurrentPrice } from '../../data/marketData'

const CandlestickChart = ({ symbol }) => {
  const [candles, setCandles] = useState([])
  const [timeframe, setTimeframe] = useState('1D')
  const [hoveredCandle, setHoveredCandle] = useState(null)
  const [currentPrice, setCurrentPrice] = useState(52345.67)
  const [priceChange, setPriceChange] = useState(0)
  const containerRef = useRef(null)
  const [containerWidth, setContainerWidth] = useState(800)
  
  const timeframes = [
    { label: 'Live', value: 'LIVE', minutes: 1 },
    { label: '1D', value: '1D', minutes: 60 },
    { label: '1W', value: '1W', minutes: 1440 },
    { label: '1M', value: '1M', minutes: 1440 },
    { label: '6M', value: '6M', minutes: 1440 },
    { label: '1Y', value: '1Y', minutes: 1440 },
    { label: '5Y', value: '5Y', minutes: 43200 },
  ]
  
  useEffect(() => {
    const updatePrice = getCurrentPrice(symbol)
    setCurrentPrice(updatePrice)
    
    const data = generateCandlestickData(timeframe, updatePrice)
    setCandles(data)
    
    if (data.length > 0) {
      const firstPrice = data[0].open
      const lastPrice = data[data.length - 1].close
      const changePercent = ((lastPrice - firstPrice) / firstPrice) * 100
      setPriceChange(changePercent)
    }
  }, [symbol, timeframe])
  
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth)
      }
    }
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])
  
  const getCandleColor = (candle) => {
    return candle.close >= candle.open ? '#00C49A' : '#F6465D'
  }
  
  if (candles.length === 0) {
    return (
      <div className="bg-crypto-card rounded-xl border border-crypto-border p-4">
        <div className="animate-pulse flex items-center justify-center h-[400px]">
          <div className="text-gray-400">Loading chart data...</div>
        </div>
      </div>
    )
  }
  
  const maxPrice = Math.max(...candles.map(c => c.high))
  const minPrice = Math.min(...candles.map(c => c.low))
  const priceRange = maxPrice - minPrice
  const chartHeight = Math.max(300, containerWidth * 0.4)
  const candleWidth = Math.max(3, Math.min(12, (containerWidth - 80) / candles.length))
  const chartWidth = candles.length * (candleWidth + 2)
  
  const getYPosition = (price) => {
    return ((maxPrice - price) / priceRange) * chartHeight
  }
  
  const formatDate = (timestamp, timeframe) => {
    const date = new Date(timestamp * 1000)
    if (timeframe === 'LIVE' || timeframe === '1D') {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } else if (timeframe === '1W') {
      return date.toLocaleDateString([], { weekday: 'short' })
    } else if (timeframe === '1M' || timeframe === '6M') {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
    } else {
      return date.toLocaleDateString([], { year: 'numeric', month: 'short' })
    }
  }
  
  return (
    <div className="bg-crypto-card rounded-xl border border-crypto-border p-3 md:p-4" ref={containerRef}>
      {/* Header with timeframe selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-lg md:text-xl">{symbol || 'BTC/USDT'}</h3>
            <span className={`text-sm font-medium px-2 py-0.5 rounded ${priceChange >= 0 ? 'text-crypto-green bg-crypto-green/10' : 'text-crypto-red bg-crypto-red/10'}`}>
              {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
            </span>
          </div>
          <p className="text-xs text-gray-400">Real-time candlestick chart</p>
        </div>
        
        {/* Timeframe buttons - responsive */}
        <div className="flex flex-wrap gap-1 sm:gap-2">
          {timeframes.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-lg transition-all font-medium ${
                timeframe === tf.value
                  ? 'bg-crypto-yellow text-black shadow-lg'
                  : 'bg-crypto-bg text-gray-400 hover:text-white hover:bg-crypto-cardHover'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Current price info bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 pb-3 border-b border-crypto-border">
        <div>
          <p className="text-gray-400 text-xs sm:text-sm">Current Price</p>
          <p className="text-lg sm:text-xl md:text-2xl font-bold font-mono">${currentPrice.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs sm:text-sm">24h High</p>
          <p className="text-sm sm:text-base font-mono text-crypto-green">${maxPrice.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs sm:text-sm">24h Low</p>
          <p className="text-sm sm:text-base font-mono text-crypto-red">${minPrice.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs sm:text-sm">Volume</p>
          <p className="text-sm sm:text-base font-mono">$2.3B</p>
        </div>
      </div>
      
      {/* Chart container */}
      <div className="relative" style={{ height: chartHeight, minHeight: 250 }}>
        {/* Y-axis labels */}
        <div className="absolute right-0 top-0 h-full flex flex-col justify-between text-[10px] sm:text-xs text-gray-400 z-10 bg-crypto-card/80 px-1">
          <span>${maxPrice.toFixed(2)}</span>
          <span>${((maxPrice + minPrice) / 2).toFixed(2)}</span>
          <span>${minPrice.toFixed(2)}</span>
        </div>
        
        {/* Chart area */}
        <div className="absolute left-0 right-8 top-0 bottom-0 overflow-x-auto">
          <svg
            width={Math.max(chartWidth, containerWidth - 80)}
            height={chartHeight}
            viewBox={`0 0 ${Math.max(chartWidth, containerWidth - 80)} ${chartHeight}`}
            className="cursor-crosshair"
          >
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
              <line
                key={i}
                x1="0"
                y1={ratio * chartHeight}
                x2={Math.max(chartWidth, containerWidth - 80)}
                y2={ratio * chartHeight}
                stroke="#2A2F3E"
                strokeWidth="0.5"
                strokeDasharray="4,4"
              />
            ))}
            
            {/* Candles */}
            {candles.map((candle, idx) => {
              const x = idx * (candleWidth + 2)
              const yOpen = getYPosition(candle.open)
              const yClose = getYPosition(candle.close)
              const yHigh = getYPosition(candle.high)
              const yLow = getYPosition(candle.low)
              const color = getCandleColor(candle)
              const bodyHeight = Math.abs(yClose - yOpen)
              const bodyY = Math.min(yOpen, yClose)
              
              return (
                <g key={idx}>
                  {/* Wick */}
                  <line
                    x1={x + candleWidth / 2}
                    y1={yHigh}
                    x2={x + candleWidth / 2}
                    y2={yLow}
                    stroke={color}
                    strokeWidth="1"
                  />
                  {/* Body */}
                  <rect
                    x={x}
                    y={bodyY}
                    width={candleWidth}
                    height={Math.max(1, bodyHeight)}
                    fill={color}
                    opacity={hoveredCandle === idx ? 0.7 : 0.9}
                    onMouseEnter={() => setHoveredCandle(idx)}
                    onMouseLeave={() => setHoveredCandle(null)}
                  />
                </g>
              )
            })}
          </svg>
          
          {/* X-axis labels */}
          <div className="flex text-[10px] sm:text-xs text-gray-400 mt-1" style={{ width: Math.max(chartWidth, containerWidth - 80) }}>
            {candles.filter((_, i) => i % Math.ceil(candles.length / 6) === 0).map((candle, idx) => (
              <div key={idx} style={{ width: candleWidth + 2, textAlign: 'center' }}>
                {formatDate(candle.time, timeframe)}
              </div>
            ))}
          </div>
        </div>
        
        {/* Hover tooltip */}
        {hoveredCandle !== null && candles[hoveredCandle] && (
          <div
            className="fixed bg-crypto-cardHover border border-crypto-yellow rounded-lg p-2 text-xs z-50 shadow-xl"
            style={{
              left: Math.min(
                window.innerWidth - 200,
                Math.max(10, (hoveredCandle * (candleWidth + 2) + 50)
              )),
              top: getYPosition(candles[hoveredCandle].high) - 60,
            }}
          >
            <div className="font-medium mb-1 text-crypto-yellow">
              {formatDate(candles[hoveredCandle].time, timeframe)}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
              <span className="text-gray-400">Open:</span>
              <span className="font-mono">${candles[hoveredCandle].open.toFixed(2)}</span>
              <span className="text-gray-400">High:</span>
              <span className="font-mono text-crypto-green">${candles[hoveredCandle].high.toFixed(2)}</span>
              <span className="text-gray-400">Low:</span>
              <span className="font-mono text-crypto-red">${candles[hoveredCandle].low.toFixed(2)}</span>
              <span className="text-gray-400">Close:</span>
              <span className="font-mono font-medium">${candles[hoveredCandle].close.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Volume indicator */}
      <div className="mt-4 pt-3 border-t border-crypto-border">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Volume: 2.3B USDT</span>
          <span className="hidden sm:inline">Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  )
}

export default CandlestickChart
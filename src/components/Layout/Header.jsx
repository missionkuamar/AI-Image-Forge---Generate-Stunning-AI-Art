import React from 'react'

const Header = ({ title, subtitle }) => {
  return (
    <div className="mb-6">
      <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-crypto-yellow to-crypto-blue bg-clip-text text-transparent">
        {title}
      </h1>
      {subtitle && <p className="text-gray-400 text-sm mt-1">{subtitle}</p>}
    </div>
  )
}

export default Header
import React from 'react'

const Header = ({ sidebarOpen, setSidebarOpen, isMobile }) => {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-20 border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)} 
          className="text-slate-600 hover:bg-slate-100 p-2 rounded-lg lg:hidden transition-colors"
        >
          <i className="fas fa-bars text-xl"></i>
        </button>
        <h1 className="text-lg font-semibold text-slate-800 capitalize">
          Dashboard
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-slate-700 transition-colors">
          <i className="fas fa-search"></i>
        </button>
        <div className="relative">
          <i className="fas fa-bell text-slate-500"></i>
          <span className="absolute -top-1 -right-2 bg-rose-500 text-white text-[10px] rounded-full px-1.5 py-0.5">
            3
          </span>
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 text-white flex items-center justify-center text-sm font-medium">
          JD
        </div>
      </div>
    </header>
  )
}

export default Header
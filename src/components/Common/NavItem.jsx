import React from 'react'

const NavItem = ({ icon, label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
        active 
          ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <i className={`${icon} w-5 text-lg ${active ? 'text-indigo-600' : 'text-slate-500'}`}></i>
      <span>{label}</span>
    </button>
  )
}

export default NavItem
import React from 'react'
import NavItem from '../common/NavItem'

const Sidebar = ({ sidebarOpen, setSidebarOpen, activeTab, setActiveTab, isMobile }) => {
  const navItems = [
    { icon: 'fas fa-chart-line', label: 'Dashboard', tab: 'dashboard' },
    { icon: 'fas fa-users', label: 'User Management', tab: 'users' },
    { icon: 'fas fa-bell', label: 'Notifications', tab: 'notifications' },
  ]

  return (
    <aside className={`fixed lg:relative z-30 transition-all duration-300 bg-white border-r border-slate-200 shadow-sm h-full ${sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'} lg:translate-x-0 flex-shrink-0`}>
      <div className="flex flex-col h-full">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-400 flex items-center justify-center">
              <i className="fas fa-cube text-white text-sm"></i>
            </div>
            <span className="font-bold text-slate-800 text-lg">SaaSify</span>
          </div>
          {isMobile && (
            <button onClick={() => setSidebarOpen(false)} className="text-slate-500">
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
        
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto custom-scroll">
          {navItems.map((item) => (
            <NavItem
              key={item.tab}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.tab}
              onClick={() => {
                setActiveTab(item.tab)
                if (isMobile) setSidebarOpen(false)
              }}
            />
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
              <span className="text-indigo-700 font-medium">AD</span>
            </div>
            <div className="text-sm">
              <p className="font-medium text-slate-700">Alex Designer</p>
              <p className="text-xs text-slate-400">admin@saas.com</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
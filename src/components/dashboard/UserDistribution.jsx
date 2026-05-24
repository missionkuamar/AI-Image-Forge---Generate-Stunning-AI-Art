import React from 'react'

const UserDistribution = ({ users }) => {
  const roles = ['Admin', 'Editor', 'Member', 'Viewer']
  const totalUsers = users.length
  
  const getRoleCount = (role) => users.filter(u => u.role === role).length
  
  const colors = {
    Admin: 'indigo',
    Editor: 'blue',
    Member: 'emerald',
    Viewer: 'gray'
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 border border-slate-100">
      <h3 className="font-semibold text-slate-700 mb-4">
        <i className="fas fa-chart-pie mr-2 text-indigo-500"></i>
        User Distribution
      </h3>
      <div className="space-y-4">
        {roles.map(role => {
          const count = getRoleCount(role)
          const percent = totalUsers ? ((count / totalUsers) * 100).toFixed(0) : 0
          
          return (
            <div key={role}>
              <div className="flex justify-between text-sm mb-1">
                <span className="capitalize font-medium text-slate-600">{role}</span>
                <span className="font-semibold text-slate-700">{count} ({percent}%)</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div 
                  className={`bg-${colors[role]}-500 h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500">Completion rate</span>
          <span className="font-semibold text-slate-700">87%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 mt-2">
          <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '87%' }}></div>
        </div>
      </div>
    </div>
  )
}

export default UserDistribution
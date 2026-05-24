import React from 'react'

const StatsCard = ({ title, value, icon, iconBg, iconColor, trend }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 stat-card border border-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-slate-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">{value}</p>
          {trend && (
            <p className="text-xs text-green-600 mt-2">
              <i className="fas fa-arrow-up"></i> {trend} from last month
            </p>
          )}
        </div>
        <div className={`${iconBg} p-3 rounded-full`}>
          <i className={`${icon} ${iconColor} text-xl`}></i>
        </div>
      </div>
    </div>
  )
}

export default StatsCard
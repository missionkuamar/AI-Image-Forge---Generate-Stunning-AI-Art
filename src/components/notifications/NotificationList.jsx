import React from 'react'
import NotificationItem from './NotificationItem'

const NotificationList = ({ notifications, onDelete }) => {
  if (notifications.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
        <i className="fas fa-bell-slash text-4xl text-slate-300 mb-3"></i>
        <p className="text-slate-400">No notifications yet. Create one!</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <h3 className="font-bold text-slate-800 mb-4 flex items-center">
        <i className="fas fa-bell mr-2 text-indigo-500"></i>
        Recent Broadcasts
        <span className="ml-2 bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full">
          {notifications.length}
        </span>
      </h3>
      
      <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scroll pr-1">
        {notifications.map(notification => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}

export default NotificationList
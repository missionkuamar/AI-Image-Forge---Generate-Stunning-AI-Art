import React from 'react'

const NotificationItem = ({ notification, onDelete }) => {
  const getStyles = () => {
    switch(notification.type) {
      case 'success':
        return { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: 'fa-circle-check', color: 'text-emerald-500' }
      case 'warning':
        return { bg: 'bg-amber-50', border: 'border-amber-200', icon: 'fa-triangle-exclamation', color: 'text-amber-500' }
      default:
        return { bg: 'bg-sky-50', border: 'border-sky-200', icon: 'fa-info-circle', color: 'text-sky-500' }
    }
  }

  const styles = getStyles()
  const date = new Date(notification.createdAt).toLocaleString()

  return (
    <div className={`p-4 rounded-xl border ${styles.bg} ${styles.border} transition-all hover:shadow-sm`}>
      <div className="flex justify-between items-start gap-3">
        <div className="flex gap-3 flex-1">
          <i className={`fas ${styles.icon} text-lg mt-0.5 ${styles.color}`}></i>
          <div className="flex-1">
            <h4 className="font-semibold text-slate-800">{notification.title}</h4>
            <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
            <span className="text-xs text-slate-400 mt-2 block">
              <i className="far fa-clock mr-1"></i> {date}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(notification.id)}
          className="text-slate-400 hover:text-rose-500 transition-colors p-1"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  )
}

export default NotificationItem
import React from 'react'
import { NOTIFICATION_TYPES } from '../../utils/constants'

const NotificationForm = ({ title, setTitle, message, setMessage, type, setType, onSubmit }) => {
  const getTypeIcon = (t) => {
    switch(t) {
      case 'success': return '✅'
      case 'warning': return '⚠️'
      default: return 'ℹ️'
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <h3 className="font-bold text-slate-800 mb-4">
        <i className="fas fa-plus-circle text-indigo-500 mr-2"></i>
        Create Notification
      </h3>
      
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            placeholder="e.g., System Update"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
          <textarea
            rows="3"
            value={message}
            onChange={e => setMessage(e.target.value)}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
            placeholder="Write your announcement here..."
            required
          ></textarea>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
          >
            {NOTIFICATION_TYPES.map(t => (
              <option key={t} value={t}>{getTypeIcon(t)} {t.charAt(0).toUpperCase() + t.slice(1)}</option>
            ))}
          </select>
        </div>
        
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl transition-all shadow-sm"
        >
          <i className="fas fa-paper-plane mr-2"></i>
          Broadcast Now
        </button>
      </form>
    </div>
  )
}

export default NotificationForm
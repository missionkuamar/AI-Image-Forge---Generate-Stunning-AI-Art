import React, { useState } from 'react'
import NotificationForm from '../components/notifications/NotificationForm'
import NotificationList from '../components/notifications/NotificationList'
import { loadNotifications, saveNotifications } from '../utils/storage'

const Notifications = () => {
  const [notifications, setNotifications] = useState(() => loadNotifications())
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [type, setType] = useState('info')

  const handleSendNotification = (e) => {
    e.preventDefault()
    if (!title.trim() || !message.trim()) {
      alert('Please fill both title and message')
      return
    }

    const newNotification = {
      id: Date.now().toString(),
      title: title.trim(),
      message: message.trim(),
      type: type,
      createdAt: new Date().toISOString(),
    }

    const updatedNotifications = [newNotification, ...notifications]
    setNotifications(updatedNotifications)
    saveNotifications(updatedNotifications)
    
    setTitle('')
    setMessage('')
    setType('info')
  }

  const handleDeleteNotification = (id) => {
    const updatedNotifications = notifications.filter(n => n.id !== id)
    setNotifications(updatedNotifications)
    saveNotifications(updatedNotifications)
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-1">
        <NotificationForm
          title={title}
          setTitle={setTitle}
          message={message}
          setMessage={setMessage}
          type={type}
          setType={setType}
          onSubmit={handleSendNotification}
        />
      </div>
      <div className="lg:col-span-2">
        <NotificationList
          notifications={notifications}
          onDelete={handleDeleteNotification}
        />
      </div>
    </div>
  )
}

export default Notifications
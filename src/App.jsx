import React, { useState, useEffect } from 'react'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Notifications from './pages/Notifications'
import { initializeData } from './utils/storage'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    initializeData()
  }, [])

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'users':
        return <Users />
      case 'notifications':
        return <Notifications />
      default:
        return <Dashboard />
    }
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  )
}

export default App
import React from 'react'
import StatsCard from '../components/dashboard/StatsCard'
import GrowthChart from '../components/dashboard/GrowthChart'
import UserDistribution from '../components/dashboard/UserDistribution'
import { loadUsers, loadNotifications } from '../utils/storage'

const Dashboard = () => {
  const users = loadUsers()
  const notifications = loadNotifications()
  
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === 'active').length
  const pendingUsers = users.filter(u => u.status === 'pending').length
  const totalNotifs = notifications.length

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard 
          title="Total Users" 
          value={totalUsers} 
          icon="fas fa-users"
          iconBg="bg-indigo-100"
          iconColor="text-indigo-600"
          trend="+12%"
        />
        <StatsCard 
          title="Active Now" 
          value={activeUsers} 
          icon="fas fa-user-check"
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
          trend="+8%"
        />
        <StatsCard 
          title="Pending Reviews" 
          value={pendingUsers} 
          icon="fas fa-hourglass-half"
          iconBg="bg-amber-100"
          iconColor="text-amber-600"
        />
        <StatsCard 
          title="Total Notifications" 
          value={totalNotifs} 
          icon="fas fa-bell"
          iconBg="bg-sky-100"
          iconColor="text-sky-600"
          trend="+5%"
        />
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GrowthChart />
        </div>
        <div>
          <UserDistribution users={users} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
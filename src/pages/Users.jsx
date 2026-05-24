import React, { useState } from 'react'
import UserTable from '../components/users/UserTable'
import UserModal from '../components/users/UserModal'
import { loadUsers, saveUsers } from '../utils/storage'

const Users = () => {
  const [users, setUsers] = useState(() => loadUsers())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Member', status: 'active' })

  const handleAddUser = () => {
    setEditingUser(null)
    setFormData({ name: '', email: '', role: 'Member', status: 'active' })
    setIsModalOpen(true)
  }

  const handleEditUser = (user) => {
    setEditingUser(user)
    setFormData({ name: user.name, email: user.email, role: user.role, status: user.status })
    setIsModalOpen(true)
  }

  const handleDeleteUser = (userId) => {
    if (window.confirm('Delete this user permanently?')) {
      const updatedUsers = users.filter(u => u.id !== userId)
      setUsers(updatedUsers)
      saveUsers(updatedUsers)
    }
  }

  const handleSaveUser = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill name and email')
      return
    }

    let updatedUsers
    if (editingUser) {
      updatedUsers = users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u)
    } else {
      const newId = Date.now().toString()
      const avatar = formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      updatedUsers = [...users, { id: newId, ...formData, avatar: avatar || 'U', createdAt: new Date().toISOString() }]
    }
    
    setUsers(updatedUsers)
    saveUsers(updatedUsers)
    setIsModalOpen(false)
    setEditingUser(null)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            <i className="fas fa-users mr-3 text-indigo-600"></i>
            System Users
          </h2>
          <p className="text-slate-500 text-sm mt-1">Manage and organize your team members</p>
        </div>
        <button 
          onClick={handleAddUser} 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium shadow-sm transition-all flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Add User
        </button>
      </div>
      
      <UserTable 
        users={users} 
        onEdit={handleEditUser} 
        onDelete={handleDeleteUser} 
      />
      
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveUser}
        user={editingUser}
        formData={formData}
        setFormData={setFormData}
      />
    </div>
  )
}

export default Users
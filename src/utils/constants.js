export const STORAGE_KEYS = {
  USERS: 'saas_admin_users',
  NOTIFICATIONS: 'saas_admin_notifications'
}

export const USER_ROLES = ['Admin', 'Editor', 'Member', 'Viewer']
export const USER_STATUSES = ['active', 'inactive', 'pending']
export const NOTIFICATION_TYPES = ['info', 'success', 'warning']

export const DEFAULT_USERS = [
  { id: '1', name: 'Olivia Rhye', email: 'olivia@saasdemo.com', role: 'Admin', status: 'active', avatar: 'OR', createdAt: new Date().toISOString() },
  { id: '2', name: 'Phoenix Baker', email: 'phoenix@saasdemo.com', role: 'Editor', status: 'active', avatar: 'PB', createdAt: new Date().toISOString() },
  { id: '3', name: 'Lana Steiner', email: 'lana@saasdemo.com', role: 'Member', status: 'inactive', avatar: 'LS', createdAt: new Date().toISOString() },
  { id: '4', name: 'Demi Wilkinson', email: 'demi@saasdemo.com', role: 'Viewer', status: 'active', avatar: 'DW', createdAt: new Date().toISOString() },
  { id: '5', name: 'Candice Wu', email: 'candice@saasdemo.com', role: 'Member', status: 'pending', avatar: 'CW', createdAt: new Date().toISOString() },
]

export const DEFAULT_NOTIFICATIONS = [
  { id: 'n1', title: 'Welcome to SaaS Admin', message: 'You can manage users & send broadcast notifications.', type: 'info', createdAt: new Date().toISOString() },
  { id: 'n2', title: 'System Update', message: 'New analytics features available.', type: 'success', createdAt: new Date().toISOString() },
]
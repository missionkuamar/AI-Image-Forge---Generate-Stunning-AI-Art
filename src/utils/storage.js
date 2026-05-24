import { STORAGE_KEYS, DEFAULT_USERS, DEFAULT_NOTIFICATIONS } from './constants'

export const loadUsers = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.USERS)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS))
  return [...DEFAULT_USERS]
}

export const saveUsers = (users) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

export const loadNotifications = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)
  if (stored) return JSON.parse(stored)
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS))
  return [...DEFAULT_NOTIFICATIONS]
}

export const saveNotifications = (notifications) => {
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications))
}

export const initializeData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS))
  }
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS))
  }
}
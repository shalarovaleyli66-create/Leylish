import { defineStore } from 'pinia'

const STORAGE_KEY = 'study_buddy_auth'

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function avatarFor(name = 'User') {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=06b6d4&color=020617`
}

export const useUserStore = defineStore('user', {
  state: () => {
    const u = loadUser()
    return {
      token: u?.token || '',
      name: u?.name || 'Guest',
      email: u?.email || '',
      role: u?.role || 'student',
      isAuthenticated: Boolean(u?.token),
      avatarUrl: avatarFor(u?.name || 'Guest'),
    }
  },
  actions: {
    setUser(userData) {
      this.token = userData.token || ''
      this.name = userData.name || 'User'
      this.email = userData.email || ''
      this.role = userData.role || 'student'
      this.isAuthenticated = Boolean(userData.token)
      this.avatarUrl = avatarFor(this.name)
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        token: this.token,
        name: this.name,
        email: this.email,
        role: this.role,
      }))
    },
    logout() {
      this.token = ''
      this.name = ''
      this.email = ''
      this.role = ''
      this.isAuthenticated = false
      localStorage.removeItem(STORAGE_KEY)
    },
  },
})
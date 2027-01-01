import { reactive, computed } from 'vue'

const STORAGE_KEY = 'study_buddy_auth'
const USERS_KEY = 'study_buddy_users'

// Жёстко заданный админ/дефолтный вход
const DEFAULT_CREDENTIALS = {
  login: 'admin123',
  password: 'Admin',
  user: {
    token: 'static-admin-token',
    name: 'Admin',
    email: 'admin123',
    role: 'admin',
  },
}

function loadAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const state = reactive({
  user: loadAuth(),
  loading: false,
  error: null,
})

function persist() {
  if (state.user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.user))
  } else {
    localStorage.removeItem(STORAGE_KEY)
  }
}

export function useAuth() {
  const isAuthenticated = computed(() => Boolean(state.user?.token))

  async function login({ email, password }) {
    state.loading = true
    state.error = null

    try {
      const loginInput = (email || '').trim()
      const passInput = (password || '').trim()

      // 1. Жёстко заданные креды admin123 / Admin
      if (
        loginInput === DEFAULT_CREDENTIALS.login &&
        passInput === DEFAULT_CREDENTIALS.password
      ) {
        state.user = { ...DEFAULT_CREDENTIALS.user }
        persist()
        return true
      }

      // 2. Пользователь, созданный через форму регистрации
      const users = loadUsers()
      const found = users.find(
        u =>
          (u.email === loginInput || u.name === loginInput) &&
          u.password === passInput
      )

      if (found) {
        state.user = {
          token: found.token,
          name: found.name,
          email: found.email,
          role: found.role || 'student',
        }
        persist()
        return true
      }

      state.error = 'Invalid login or password'
      return false
    } finally {
      state.loading = false
    }
  }

  async function register({ name, email, password }) {
    state.loading = true
    state.error = null

    try {
      const users = loadUsers()
      const exists = users.some(u => u.email === email)

      if (exists) {
        state.error = 'User with this email already exists'
        return false
      }

      const newUser = {
        token: `token-${Date.now()}`,
        name,
        email,
        password,
        role: 'student',
      }

      users.push(newUser)
      saveUsers(users)

      state.user = {
        token: newUser.token,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      }
      persist()
      return true
    } finally {
      state.loading = false
    }
  }

  async function changePassword({ currentPassword, newPassword }) {
    state.loading = true
    state.error = null

    try {
      if (!state.user) {
        state.error = 'Not authenticated'
        return false
      }

      // Для admin123
      if (state.user.email === DEFAULT_CREDENTIALS.login) {
        if (currentPassword !== DEFAULT_CREDENTIALS.password) {
          state.error = 'Current password is incorrect'
          return false
        }
        DEFAULT_CREDENTIALS.password = newPassword
        return true
      }

      // Для зарегистрированных пользователей
      const users = loadUsers()
      const idx = users.findIndex(u => u.email === state.user.email)
      if (idx === -1) {
        state.error = 'User not found'
        return false
      }
      if (users[idx].password !== currentPassword) {
        state.error = 'Current password is incorrect'
        return false
      }

      users[idx].password = newPassword
      saveUsers(users)
      return true
    } finally {
      state.loading = false
    }
  }

  function logout() {
    state.user = null
    persist()
  }

  return {
    state,
    isAuthenticated,
    login,
    register,
    changePassword,
    logout,
  }
}
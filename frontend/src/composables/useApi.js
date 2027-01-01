import { reactive } from 'vue'

const STORAGE_KEY = 'study_buddy_auth'
const USERS_KEY = 'study_buddy_users'

const DEFAULT_ADMIN = {
  login: 'admin123',
  password: 'Admin',
  user: {
    token: 'static-admin-token',
    name: 'Admin',
    email: 'admin123',
    role: 'admin',
  },
}

const apiState = reactive({
  loading: false,
  error: null,
  lastStatus: null,
})

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

async function request(path, options = {}) {
  const url = `/api${path}`
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }

  const res = await fetch(url, { ...options, headers })
  const text = await res.text()
  let data = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = text
  }

  if (!res.ok) {
    const message =
      (data && (data.error || data.message)) || `Request failed: ${res.status}`
    throw new Error(message)
  }

  return data
}

export function useApi() {
  // --- AUTH ---

  async function login({ email, password }) {
    apiState.loading = true
    apiState.error = null

    const loginInput = String(email || '').trim()
    const passInput = String(password || '').trim()

    // 1. Hardcoded admin credentials
    if (
      loginInput === DEFAULT_ADMIN.login &&
      passInput === DEFAULT_ADMIN.password
    ) {
      const user = { ...DEFAULT_ADMIN.user }
      writeJson(STORAGE_KEY, user)
      apiState.loading = false
      return { user, source: 'local-admin' }
    }

    // 2. Try backend
    try {
      const data = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: loginInput, password: passInput }),
      })

      const user = {
        token: data.token,
        name: data.name || loginInput,
        email: data.email || loginInput,
        role: data.role || 'student',
      }
      writeJson(STORAGE_KEY, user)
      apiState.loading = false
      return { user, source: 'backend' }
    } catch (backendError) {
      // 3. Fallback: locally registered users
      const users = readJson(USERS_KEY, [])
      const found = users.find(
        u =>
          (u.email === loginInput || u.name === loginInput) &&
          u.password === passInput
      )

      if (found) {
        const user = {
          token: found.token,
          name: found.name,
          email: found.email,
          role: found.role || 'student',
        }
        writeJson(STORAGE_KEY, user)
        apiState.loading = false
        return { user, source: 'local-registered' }
      }

      apiState.error = backendError.message || 'Invalid login or password'
      apiState.loading = false
      throw backendError
    }
  }

  async function register({ name, email, password }) {
    apiState.loading = true
    apiState.error = null

    try {
      const data = await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      })

      const user = {
        token: data.token,
        name: data.name || name,
        email: data.email || email,
        role: data.role || 'student',
      }
      writeJson(STORAGE_KEY, user)
      return { user, source: 'backend' }
    } catch (backendError) {
      const users = readJson(USERS_KEY, [])

      if (users.some(u => u.email === email)) {
        apiState.error = 'User with this email already exists'
        throw new Error(apiState.error)
      }

      const newUser = {
        token: `token-${Date.now()}`,
        name,
        email,
        password,
        role: 'student',
      }
      users.push(newUser)
      writeJson(USERS_KEY, users)

      const user = {
        token: newUser.token,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      }
      writeJson(STORAGE_KEY, user)
      return { user, source: 'local' }
    } finally {
      apiState.loading = false
    }
  }

  async function changePassword({ currentPassword, newPassword }) {
    apiState.loading = true
    apiState.error = null

    const current = readJson(STORAGE_KEY, null)

    try {
      await request('/auth/change-password', {
        method: 'POST',
        headers: current?.token
          ? { Authorization: `Bearer ${current.token}` }
          : {},
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      return { ok: true, source: 'backend' }
    } catch (backendError) {
      // Local fallback for admin123
      if (current?.email === DEFAULT_ADMIN.login) {
        if (currentPassword !== DEFAULT_ADMIN.password) {
          apiState.error = 'Current password is incorrect'
          throw new Error(apiState.error)
        }
        DEFAULT_ADMIN.password = newPassword
        return { ok: true, source: 'local-admin' }
      }

      const users = readJson(USERS_KEY, [])
      const idx = users.findIndex(u => u.email === current?.email)

      if (idx === -1) {
        apiState.error = backendError.message || 'User not found'
        throw new Error(apiState.error)
      }
      if (users[idx].password !== currentPassword) {
        apiState.error = 'Current password is incorrect'
        throw new Error(apiState.error)
      }

      users[idx].password = newPassword
      writeJson(USERS_KEY, users)
      return { ok: true, source: 'local' }
    } finally {
      apiState.loading = false
    }
  }

  async function logout() {
    const current = readJson(STORAGE_KEY, null)
    try {
      if (current?.token && current.token !== 'static-admin-token') {
        await request('/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${current.token}` },
        })
      }
    } catch {
      // ignore network errors on logout
    } finally {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  function getStoredUser() {
    return readJson(STORAGE_KEY, null)
  }

  return {
    apiState,
    login,
    register,
    changePassword,
    logout,
    getStoredUser,
    request,
  }
}
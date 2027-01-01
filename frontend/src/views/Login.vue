<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const route = useRoute()
const router = useRouter()
const { state, login } = useAuth()

const email = ref('')
const password = ref('')
const localError = ref('')

async function onSubmit() {
  localError.value = ''

  if (!email.value.trim() || !password.value.trim()) {
    localError.value = 'Please fill in all fields'
    return
  }

  const ok = await login({
    email: email.value.trim(),
    password: password.value.trim(),
  })

  if (ok) {
    const redirect = route.query.redirect
    router.push(redirect ? String(redirect) : { name: 'dashboard' })
  }
}
</script>

<template>
  <section class="auth-card">
    <header class="auth-header">
      <h1 class="auth-title">Sign in</h1>
      <p class="auth-subtitle">Welcome back to Study Buddy</p>
    </header>

    <form class="form" @submit.prevent="onSubmit">
      <div class="field">
        <label for="email">Login or Email</label>
        <input
          id="email"
          v-model="email"
          type="text"
          class="input"
          autocomplete="username"
          placeholder="admin123"
          :disabled="state.loading"
        />
      </div>

      <div class="field">
        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          class="input"
          autocomplete="current-password"
          placeholder="Admin"
          :disabled="state.loading"
        />
      </div>

      <p v-if="localError || state.error" class="error" role="alert">
        {{ localError || state.error }}
      </p>

      <button type="submit" class="btn btn-primary w-full" :disabled="state.loading">
        {{ state.loading ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>

    <p class="switch">
      No account?
      <router-link to="/register" class="link">Create one</router-link>
    </p>

    <p class="hint">
      Demo login: <code>admin123</code> / <code>Admin</code>
    </p>
  </section>
</template>

<style scoped>
.auth-card {
  width: 100%;
  max-width: 400px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px;
  box-shadow: var(--shadow-lg);
}

.auth-header {
  margin-bottom: 20px;
}

.auth-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 4px;
}

.auth-subtitle {
  color: var(--muted);
  font-size: 14px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.error {
  color: var(--danger);
  font-size: 13px;
}

.switch {
  margin-top: 16px;
  font-size: 13px;
  color: var(--muted);
  text-align: center;
}

.link {
  color: var(--primary);
  font-weight: 600;
}

.hint {
  margin-top: 10px;
  font-size: 12px;
  color: var(--muted);
  text-align: center;
}

.hint code {
  background: var(--surface-2);
  padding: 2px 6px;
  border-radius: 6px;
  font-family: var(--font-mono);
}
</style>    
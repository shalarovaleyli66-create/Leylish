<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { state, register } = useAuth()

const name = ref('')
const email = ref('')
const password = ref('')
const confirm = ref('')
const localError = ref('')

async function onSubmit() {
  localError.value = ''

  if (!name.value || !email.value || !password.value) {
    localError.value = 'Please fill in all fields'
    return
  }
  if (password.value.length < 6) {
    localError.value = 'Password must be at least 6 characters'
    return
  }
  if (password.value !== confirm.value) {
    localError.value = 'Passwords do not match'
    return
  }

  const ok = await register({
    name: name.value,
    email: email.value,
    password: password.value,
  })

  if (ok) {
    router.push({ name: 'dashboard' })
  }
}
</script>

<template>
  <section class="auth-card">
    <header class="auth-header">
      <h1 class="auth-title">Create account</h1>
      <p class="auth-subtitle">Start tracking your learning progress</p>
    </header>

    <form class="form" @submit.prevent="onSubmit">
      <div class="field">
        <label for="name">Full name</label>
        <input id="name" v-model="name" class="input" placeholder="Alex Morgan" />
      </div>

      <div class="field">
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" class="input" placeholder="you@example.com" />
      </div>

      <div class="field">
        <label for="password">Password</label>
        <input id="password" v-model="password" type="password" class="input" placeholder="At least 6 characters" />
      </div>

      <div class="field">
        <label for="confirm">Confirm password</label>
        <input id="confirm" v-model="confirm" type="password" class="input" placeholder="Repeat password" />
      </div>

      <p v-if="localError || state.error" class="error">
        {{ localError || state.error }}
      </p>

      <button type="submit" class="btn btn-primary w-full" :disabled="state.loading">
        {{ state.loading ? 'Creating…' : 'Create account' }}
      </button>
    </form>

    <p class="switch">
      Already have an account?
      <router-link to="/login" class="link">Sign in</router-link>
    </p>
  </section>
</template>

<style scoped>
.auth-card {
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px;
  box-shadow: var(--shadow-lg);
}
.auth-header { margin-bottom: 20px; }
.auth-title { font-size: 22px; font-weight: 700; margin-bottom: 4px; }
.auth-subtitle { color: var(--muted); font-size: 14px; }
.form { display: flex; flex-direction: column; gap: 14px; }
.error { color: var(--danger); font-size: 13px; }
.switch { margin-top: 16px; font-size: 13px; color: var(--muted); text-align: center; }
.link { color: var(--primary); font-weight: 600; }
</style>
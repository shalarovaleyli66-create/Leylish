<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'

const { state, changePassword } = useAuth()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const message = ref('')
const localError = ref('')

async function onPasswordChange() {
  message.value = ''
  localError.value = ''

  if (!currentPassword.value || !newPassword.value) {
    localError.value = 'Fill in all password fields'
    return
  }
  if (newPassword.value.length < 6) {
    localError.value = 'New password must be at least 6 characters'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    localError.value = 'New passwords do not match'
    return
  }

  const ok = await changePassword({
    currentPassword: currentPassword.value,
    newPassword: newPassword.value,
  })

  if (ok) {
    message.value = 'Password updated successfully'
    currentPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
  }
}
</script>

<template>
  <section class="settings">
    <header>
      <h1 class="title">Settings</h1>
      <p class="subtitle">Manage your account and preferences</p>
    </header>

    <article class="card">
      <h2 class="section-title">Change password</h2>

      <form class="form" @submit.prevent="onPasswordChange">
        <div class="field">
          <label for="current">Current password</label>
          <input id="current" v-model="currentPassword" type="password" class="input" />
        </div>
        <div class="field">
          <label for="new">New password</label>
          <input id="new" v-model="newPassword" type="password" class="input" />
        </div>
        <div class="field">
          <label for="confirm">Confirm new password</label>
          <input id="confirm" v-model="confirmPassword" type="password" class="input" />
        </div>

        <p v-if="localError || state.error" class="error">{{ localError || state.error }}</p>
        <p v-if="message" class="success">{{ message }}</p>

        <button type="submit" class="btn btn-primary" :disabled="state.loading">
          {{ state.loading ? 'Updating…' : 'Update password' }}
        </button>
      </form>
    </article>
  </section>
</template>

<style scoped>
.settings { display: flex; flex-direction: column; gap: 20px; }
.title { font-size: 26px; font-weight: 700; letter-spacing: -0.02em; }
.subtitle { color: var(--muted); font-size: 14px; }
.section-title { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
.form { display: flex; flex-direction: column; gap: 14px; max-width: 420px; }
.error { color: var(--danger); font-size: 13px; }
.success { color: var(--success); font-size: 13px; }
</style>
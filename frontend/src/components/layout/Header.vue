<template>
  <header class="app-header">
    <div class="header-left">
      <span class="brand">Study Buddy</span>
      <span class="sep">/</span>
      <span class="page">{{ pageTitle }}</span>
    </div>

    <div class="header-right">
      <button
        class="theme-btn"
        @click="toggleTheme"
        :title="theme === 'dark' ? 'Switch to light' : 'Switch to dark'"
      >
        {{ theme === 'dark' ? '☀️' : '🌙' }}
      </button>

      <div class="user-chip">
        <span class="chip-avatar">{{ initials }}</span>
        <div class="chip-text">
          <span class="chip-name">{{ userStore.name || 'User' }}</span>
          <span class="chip-role">{{ userStore.role }}</span>
        </div>
      </div>

      <button class="logout-btn" @click="onLogout">Log out</button>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'
import { useTheme } from '../../composables/useTheme'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { theme, toggleTheme, applyTheme } = useTheme()

const pageTitle = computed(() => {
  const map = {
    dashboard: 'Dashboard',
    manage: 'Manage',
    profile: 'Profile',
    settings: 'Settings',
    help: 'Help',
    questions: 'Questions',
    'question-new': 'Question-New',
    'question-detail': 'Question-Detail',
  }
  return map[route.name] || 'Page'
})

const initials = computed(() => (userStore.name || 'U').slice(0, 2).toUpperCase())

function onLogout() {
  userStore.logout()
  router.push('/login')
}

onMounted(() => {
  applyTheme()
})
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  background: var(--surface, #fff);
  border-bottom: 1px solid var(--border, #e2e6ef);
  color: var(--text, #111827);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--muted, #6b7280);
}

.brand { font-weight: 700; color: var(--text, #111827); }
.sep { opacity: 0.5; }
.page { font-weight: 600; color: var(--text, #111827); }

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.theme-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border, #e2e6ef);
  background: var(--surface, #fff);
  color: var(--text, #111827);
  font-size: 1rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.theme-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.1);
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 8px;
}
.chip-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.75rem;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #7c3aed, #ec4899);
}
.chip-text { display: flex; flex-direction: column; line-height: 1.1; }
.chip-name { font-size: 0.82rem; font-weight: 600; }
.chip-role { font-size: 0.7rem; color: var(--muted, #6b7280); }

.logout-btn {
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(225, 29, 72, 0.35);
  background: rgba(225, 29, 72, 0.08);
  color: #e11d48;
  font-weight: 600;
  font-size: 0.82rem;
  cursor: pointer;
  transition: 0.2s ease;
}
.logout-btn:hover {
  background: rgba(225, 29, 72, 0.16);
}
</style>
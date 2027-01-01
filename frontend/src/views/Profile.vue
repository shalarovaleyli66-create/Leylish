<template>
  <div class="profile-page">
    <header class="profile-head">
      <div>
        <h1 class="profile-title">My Profile</h1>
        <p class="profile-sub">Manage your account and preferences</p>
      </div>
      <button class="btn btn-soft" @click="toggleTheme">
        {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
      </button>
    </header>

    <div class="profile-grid">
      <!-- Left: identity card -->
      <aside class="card identity-card">
        <div class="avatar">{{ initials }}</div>
        <h2 class="name">{{ userStore.name || 'Student' }}</h2>
        <p class="role">{{ userStore.role }}</p>
        <p class="email">{{ userStore.email || '—' }}</p>

        <div class="mini-stats">
          <div class="mstat">
            <span class="mstat-num">{{ stats.questions }}</span>
            <span class="mstat-label">Questions</span>
          </div>
          <div class="mstat">
            <span class="mstat-num">{{ stats.answers }}</span>
            <span class="mstat-label">Answers</span>
          </div>
          <div class="mstat">
            <span class="mstat-num">{{ stats.reputation }}</span>
            <span class="mstat-label">Reputation</span>
          </div>
        </div>

        <button class="btn btn-danger w-full" @click="onLogout">Log out</button>
      </aside>

      <!-- Right: forms -->
      <section class="right-col">
        <!-- Edit profile -->
        <div class="card">
          <h3 class="card-title">Personal information</h3>
          <form class="form" @submit.prevent="saveProfile">
            <div class="field">
              <label>Full name</label>
              <input v-model="profileForm.name" class="input" placeholder="Your name" />
            </div>
            <div class="field">
              <label>Email</label>
              <input v-model="profileForm.email" type="email" class="input" placeholder="you@example.com" />
            </div>
            <p v-if="profileError" class="error">{{ profileError }}</p>
            <p v-if="profileSaved" class="success">Profile updated ✓</p>
            <div class="actions">
              <button type="submit" class="btn btn-primary">Save changes</button>
            </div>
          </form>
        </div>

        <!-- Change password -->
        <div class="card">
          <h3 class="card-title">Change password</h3>
          <form class="form" @submit.prevent="savePassword">
            <div class="field">
              <label>Current password</label>
              <input v-model="pwdForm.currentPassword" type="password" class="input" placeholder="••••••" />
            </div>
            <div class="field">
              <label>New password</label>
              <input v-model="pwdForm.newPassword" type="password" class="input" placeholder="At least 6 characters" />
            </div>
            <div class="field">
              <label>Confirm new password</label>
              <input v-model="pwdForm.confirm" type="password" class="input" placeholder="Repeat new password" />
            </div>
            <p v-if="pwdError" class="error">{{ pwdError }}</p>
            <p v-if="pwdSaved" class="success">Password changed ✓</p>
            <div class="actions">
              <button type="submit" class="btn btn-primary" :disabled="state.loading">
                {{ state.loading ? 'Saving…' : 'Update password' }}
              </button>
            </div>
          </form>
        </div>

        <!-- Recent questions -->
        <div class="card">
          <h3 class="card-title">My recent questions</h3>
          <ul v-if="myQuestions.length" class="qlist">
            <li v-for="q in myQuestions" :key="q.id" class="qitem">
              <div>
                <span class="qtag">{{ q.subject }}</span>
                <p class="qtitle">{{ q.title }}</p>
              </div>
              <span class="qmeta">{{ q.createdAt }}</span>
            </li>
          </ul>
          <p v-else class="empty">You haven't asked any questions yet.</p>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const userStore = useUserStore()
const { state, changePassword } = useAuth()

const THEME_KEY = 'study_buddy_theme'
const QUESTIONS_KEY = 'study_buddy_questions'

const theme = ref(localStorage.getItem(THEME_KEY) || 'light')

function applyTheme() {
  document.documentElement.dataset.theme = theme.value
  document.body.classList.toggle('dark', theme.value === 'dark')
}

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  localStorage.setItem(THEME_KEY, theme.value)
  applyTheme()
}

const initials = computed(() => {
  const n = userStore.name || 'U'
  return n.slice(0, 2).toUpperCase()
})

// --- Profile edit ---
const profileForm = reactive({
  name: userStore.name || '',
  email: userStore.email || '',
})
const profileError = ref('')
const profileSaved = ref(false)

function saveProfile() {
  profileError.value = ''
  profileSaved.value = false

  if (!profileForm.name.trim()) {
    profileError.value = 'Name is required'
    return
  }

  userStore.setUser({
    token: userStore.token,
    name: profileForm.name.trim(),
    email: profileForm.email.trim(),
    role: userStore.role,
  })

  profileSaved.value = true
  setTimeout(() => (profileSaved.value = false), 2000)
}

// --- Password change ---
const pwdForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirm: '',
})
const pwdError = ref('')
const pwdSaved = ref(false)

async function savePassword() {
  pwdError.value = ''
  pwdSaved.value = false

  if (!pwdForm.currentPassword || !pwdForm.newPassword) {
    pwdError.value = 'Please fill in all password fields'
    return
  }
  if (pwdForm.newPassword.length < 6) {
    pwdError.value = 'New password must be at least 6 characters'
    return
  }
  if (pwdForm.newPassword !== pwdForm.confirm) {
    pwdError.value = 'Passwords do not match'
    return
  }

  const ok = await changePassword({
    currentPassword: pwdForm.currentPassword,
    newPassword: pwdForm.newPassword,
  })

  if (!ok) {
    pwdError.value = state.error || 'Could not change password'
    return
  }

  pwdSaved.value = true
  pwdForm.currentPassword = ''
  pwdForm.newPassword = ''
  pwdForm.confirm = ''
  setTimeout(() => (pwdSaved.value = false), 2000)
}

// --- Stats & questions ---
const stats = ref({ questions: 0, answers: 0, reputation: 128 })
const myQuestions = ref([])

function loadLocalQuestions() {
  try {
    const raw = localStorage.getItem(QUESTIONS_KEY)
    const list = raw ? JSON.parse(raw) : []
    myQuestions.value = list.slice(0, 5)
    stats.value.questions = list.length
    stats.value.answers = Math.max(0, Math.floor(list.length * 1.5))
  } catch {
    myQuestions.value = []
  }
}

function onLogout() {
  userStore.logout()
  router.push('/login')
}

onMounted(() => {
  applyTheme()
  loadLocalQuestions()
})
</script>

<style scoped>
.profile-page {
  padding: 32px 44px 56px;
  min-height: 100vh;
  background: var(--bg, #f6f7fb);
  color: var(--text, #1f2937);
  transition: background 0.3s ease, color 0.3s ease;
}

.profile-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 24px;
}

.profile-title { font-size: 1.8rem; font-weight: 800; }
.profile-sub { font-size: 0.9rem; color: var(--muted, #6b7280); margin-top: 4px; }

.profile-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  align-items: start;
}

.card {
  background: var(--surface, #fff);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
  margin-bottom: 20px;
}

.identity-card { text-align: center; }
.avatar {
  width: 76px; height: 76px; margin: 0 auto 12px;
  border-radius: 50%; display: grid; place-items: center;
  font-size: 1.4rem; font-weight: 800; color: #fff;
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  box-shadow: 0 12px 26px rgba(124, 58, 237, 0.3);
}
.name { font-size: 1.15rem; font-weight: 700; }
.role { font-size: 0.82rem; color: var(--muted, #6b7280); text-transform: capitalize; }
.email { font-size: 0.8rem; color: var(--muted, #6b7280); margin-top: 4px; }

.mini-stats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 8px; margin: 18px 0;
}
.mstat { padding: 10px 4px; background: var(--surface-2, #f1f3f9); border-radius: 14px; }
.mstat-num { display: block; font-size: 1.1rem; font-weight: 800; }
.mstat-label { font-size: 0.7rem; color: var(--muted, #6b7280); }

.card-title { font-size: 1rem; font-weight: 700; margin-bottom: 16px; }

.form { display: flex; flex-direction: column; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 0.8rem; font-weight: 600; color: var(--muted, #6b7280); }
.actions { display: flex; justify-content: flex-end; }

.input {
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid var(--border, #e2e6ef);
  background: var(--surface, #fff);
  color: var(--text, #111827);
  font-size: 0.9rem;
}
.input:focus { outline: none; border-color: var(--primary, #7c3aed); box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.12); }

.error { color: var(--danger, #e11d48); font-size: 13px; }
.success { color: var(--success, #16a34a); font-size: 13px; }

.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 11px 20px; border-radius: 999px; font-weight: 600; font-size: 0.9rem;
  cursor: pointer; border: none; transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-primary { background: linear-gradient(135deg, #7c3aed, #ec4899); color: #fff; }
.btn-soft { background: var(--surface, #fff); color: var(--text, #374151); box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06); }
.btn-danger { background: rgba(225, 29, 72, 0.08); color: var(--danger, #e11d48); border: 1px solid rgba(225, 29, 72, 0.25); }
.w-full { width: 100%; }

.qlist { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.qitem {
  display: flex; justify-content: space-between; align-items: center; gap: 12px;
  padding: 12px 14px; border-radius: 14px;
  background: var(--surface-2, #f9fafb);
}
.qtag { font-size: 0.66rem; font-weight: 700; text-transform: uppercase; color: var(--primary, #7c3aed); }
.qtitle { font-size: 0.9rem; font-weight: 600; margin-top: 2px; }
.qmeta { font-size: 0.72rem; color: var(--muted-2, #9ca3af); white-space: nowrap; }
.empty { color: var(--muted, #6b7280); font-size: 0.85rem; }

@media (max-width: 900px) {
  .profile-grid { grid-template-columns: 1fr; }
  .profile-page { padding: 20px; }
  .profile-head { flex-direction: column; }
}
</style>
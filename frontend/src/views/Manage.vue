<template>
  <div class="manage-page">
    <header class="manage-head">
      <div>
        <h1 class="manage-title">Manage Questions</h1>
        <p class="manage-sub">Create, edit and remove questions</p>
      </div>

      <div class="head-actions">
        <button class="btn btn-soft" @click="toggleTheme">
          {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
        </button>
        <button class="btn btn-primary" @click="openCreate">
          + Add New Question
        </button>
      </div>
    </header>

    <div class="toolbar">
      <input
        v-model="search"
        class="input search-input"
        type="search"
        placeholder="Search questions…"
      />
      <span class="count">Total: {{ filtered.length }}</span>
    </div>

    <p v-if="loading" class="status">Loading…</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <section v-else class="card list-card">
      <ul v-if="filtered.length" class="item-list">
        <li v-for="q in filtered" :key="q.id" class="item">
          <div class="item-main">
            <span class="item-tag">{{ q.subject }}</span>
            <h3 class="item-title">{{ q.title }}</h3>
            <p class="item-desc">{{ q.description }}</p>
            <span class="item-meta">{{ q.author }} · {{ q.createdAt }}</span>
          </div>
          <div class="item-actions">
            <button class="btn btn-soft" @click="openEdit(q)">Edit</button>
            <button class="btn btn-danger" @click="remove(q.id)">Delete</button>
          </div>
        </li>
      </ul>
      <p v-else class="empty">No questions found.</p>
    </section>

    <!-- Modal -->
    <div v-if="modalOpen" class="modal-backdrop" @click.self="closeModal">
      <div class="modal">
        <h2 class="modal-title">{{ editing ? 'Edit question' : 'New question' }}</h2>

        <form class="form" @submit.prevent="save">
          <div class="field">
            <label>Title</label>
            <input v-model="form.title" class="input" required placeholder="Question title" />
          </div>

          <div class="field">
            <label>Subject</label>
            <select v-model="form.subject" class="input">
              <option>Backend</option>
              <option>Frontend</option>
              <option>Database</option>
              <option>Security</option>
              <option>DevOps</option>
            </select>
          </div>

          <div class="field">
            <label>Description</label>
            <textarea v-model="form.description" class="input" rows="3" placeholder="Describe your question…"></textarea>
          </div>

          <p v-if="formError" class="error">{{ formError }}</p>

          <div class="modal-actions">
            <button type="button" class="btn btn-soft" @click="closeModal">Cancel</button>
            <button type="submit" class="btn btn-primary" :disabled="saving">
              {{ saving ? 'Saving…' : editing ? 'Save changes' : 'Create' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

const STORAGE_KEY = 'study_buddy_questions'
const THEME_KEY = 'study_buddy_theme'

const search = ref('')
const modalOpen = ref(false)
const editing = ref(null)
const formError = ref('')
const loading = ref(false)
const saving = ref(false)
const error = ref('')

const questions = ref([])

const form = reactive({
  title: '',
  subject: 'Backend',
  description: '',
})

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

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return questions.value
  return questions.value.filter(
    x =>
      x.title.toLowerCase().includes(q) ||
      x.subject.toLowerCase().includes(q) ||
      x.description.toLowerCase().includes(q)
  )
})

// --- API with fallback to localStorage ---
async function apiFetch(url, options) {
  const res = await fetch(url, options)
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeLocal(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

async function load() {
  loading.value = true
  error.value = ''

  try {
    const data = await apiFetch('/api/questions')
    questions.value = Array.isArray(data) ? data : []
  } catch {
    // fallback: backend not ready
    questions.value = readLocal()
  } finally {
    loading.value = false
  }
}

async function save() {
  if (!form.title.trim()) {
    formError.value = 'Title is required'
    return
  }

  saving.value = true
  formError.value = ''

  const method = editing.value ? 'PUT' : 'POST'
  const url = editing.value
    ? `/api/questions/${editing.value.id}`
    : '/api/questions'

  try {
    await apiFetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: form.title.trim(),
        subject: form.subject,
        description: form.description.trim(),
      }),
    })
    await load()
    closeModal()
  } catch {
    // fallback: local storage
    if (editing.value) {
      const idx = questions.value.findIndex(q => q.id === editing.value.id)
      if (idx !== -1) {
        questions.value[idx] = {
          ...questions.value[idx],
          title: form.title.trim(),
          subject: form.subject,
          description: form.description.trim(),
        }
      }
    } else {
      const nextId = questions.value.length
        ? Math.max(...questions.value.map(q => q.id)) + 1
        : 1
      questions.value.push({
        id: nextId,
        title: form.title.trim(),
        subject: form.subject,
        description: form.description.trim(),
        author: 'you',
        createdAt: 'just now',
      })
    }
    writeLocal(questions.value)
    closeModal()
  } finally {
    saving.value = false
  }
}

async function remove(id) {
  if (!confirm('Delete this question?')) return

  try {
    await apiFetch(`/api/questions/${id}`, { method: 'DELETE' })
    await load()
  } catch {
    questions.value = questions.value.filter(q => q.id !== id)
    writeLocal(questions.value)
  }
}

// --- Modal ---
function openCreate() {
  editing.value = null
  form.title = ''
  form.subject = 'Backend'
  form.description = ''
  formError.value = ''
  modalOpen.value = true
}

function openEdit(q) {
  editing.value = q
  form.title = q.title
  form.subject = q.subject
  form.description = q.description
  formError.value = ''
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
  editing.value = null
}

onMounted(() => {
  applyTheme()
  load()
})
</script>

<style scoped>
/* базовые классы остаются как в прошлом ответе + добавляем светлую/тёмную тему */
.manage-page {
  padding: 32px 44px 56px;
  min-height: 100vh;
  background: var(--bg, #f6f7fb);
  color: var(--text, #1f2937);
  transition: background 0.3s ease, color 0.3s ease;
}

.manage-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 24px;
}

.head-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.manage-title { font-size: 1.8rem; font-weight: 800; }
.manage-sub { font-size: 0.9rem; color: var(--muted, #6b7280); margin-top: 4px; }

.toolbar { display: flex; align-items: center; gap: 16px; margin-bottom: 18px; }
.search-input { max-width: 360px; }
.count { font-size: 0.82rem; color: var(--muted, #6b7280); }

.card {
  background: var(--surface, #fff);
  border-radius: 24px;
  padding: 20px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
}

.item-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }

.item {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background: var(--surface-2, #f9fafb);
  transition: background 0.2s ease, transform 0.2s ease;
}
.item:hover { transform: translateX(3px); }

.item-tag { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; color: #7c3aed; }
.item-title { font-size: 0.95rem; font-weight: 600; }
.item-desc { font-size: 0.82rem; color: var(--muted, #6b7280); }
.item-meta { font-size: 0.72rem; color: var(--muted-2, #9ca3af); }
.item-actions { display: flex; gap: 8px; flex-shrink: 0; }

.empty, .status { text-align: center; padding: 24px; color: var(--muted, #6b7280); }
.error { color: #e11d48; font-size: 13px; }

/* Buttons */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 11px 20px; border-radius: 999px; font-weight: 600; font-size: 0.9rem;
  cursor: pointer; border: none; transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-primary {
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  color: #fff;
  box-shadow: 0 10px 24px rgba(124, 58, 237, 0.28);
}
.btn-soft {
  background: var(--surface, #fff);
  color: var(--text, #374151);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}
.btn-danger {
  background: rgba(225, 29, 72, 0.08);
  color: #e11d48;
  border: 1px solid rgba(225, 29, 72, 0.25);
}

/* Modal */
.modal-backdrop {
  position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45);
  display: grid; place-items: center; z-index: 50; padding: 20px;
}
.modal {
  width: 100%; max-width: 480px;
  background: var(--surface, #fff);
  color: var(--text, #111827);
  border-radius: 24px; padding: 24px;
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.18);
}
.modal-title { font-size: 1.2rem; font-weight: 700; margin-bottom: 16px; }
.modal-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px; }

.form { display: flex; flex-direction: column; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 0.8rem; font-weight: 600; color: var(--muted, #6b7280); }

.input {
  width: 100%; padding: 11px 14px; border-radius: 12px;
  border: 1px solid var(--border, #e2e6ef);
  background: var(--surface, #fff);
  color: var(--text, #111827);
  font-size: 0.9rem;
}
.input:focus {
  outline: none; border-color: #7c3aed;
  box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.12);
}

@media (max-width: 720px) {
  .manage-page { padding: 20px; }
  .manage-head { flex-direction: column; }
  .item { flex-direction: column; align-items: flex-start; }
}
</style>
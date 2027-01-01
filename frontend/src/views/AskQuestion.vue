<template>
  <div class="page">
    <header class="head">
      <div>
        <h1 class="title">Ask a Question</h1>
        <p class="sub">Describe your problem clearly so others can help you</p>
      </div>
      <router-link to="/questions" class="btn btn-soft">← Back to questions</router-link>
    </header>

    <section class="card">
      <form class="form" @submit.prevent="submit">
        <div class="field">
          <label for="title">Title</label>
          <input
            id="title"
            v-model="form.title"
            class="input"
            placeholder="e.g. How to configure Spring Boot with MySQL?"
          />
        </div>

        <div class="field">
          <label for="subject">Subject</label>
          <select id="subject" v-model="form.subject" class="input">
            <option>Backend</option>
            <option>Frontend</option>
            <option>Database</option>
            <option>Security</option>
            <option>DevOps</option>
          </select>
        </div>

        <div class="field">
          <label for="description">Description</label>
          <textarea
            id="description"
            v-model="form.description"
            class="input"
            rows="5"
            placeholder="What did you try? What error do you see?"
          ></textarea>
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <div class="actions">
          <router-link to="/questions" class="btn btn-soft">Cancel</router-link>
          <button type="submit" class="btn btn-primary" :disabled="saving">
            {{ saving ? 'Publishing…' : 'Publish question' }}
          </button>
        </div>
      </form>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const STORAGE_KEY = 'study_buddy_questions'

const form = reactive({
  title: '',
  subject: 'Backend',
  description: '',
})

const error = ref('')
const saving = ref(false)

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

async function submit() {
  error.value = ''

  if (!form.title.trim()) {
    error.value = 'Title is required'
    return
  }
  if (!form.description.trim()) {
    error.value = 'Description is required'
    return
  }

  saving.value = true

  const payload = {
    title: form.title.trim(),
    subject: form.subject,
    description: form.description.trim(),
    author: 'you',
    createdAt: 'just now',
  }

  try {
    const res = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('API failed')
    const data = await res.json()
    router.push(`/questions/${data.id}`)
  } catch {
    // Fallback to localStorage
    const list = readLocal()
    const nextId = list.length ? Math.max(...list.map(q => q.id)) + 1 : 1
    const newItem = { id: nextId, ...payload }
    list.push(newItem)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
    router.push(`/questions/${nextId}`)
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.page {
  padding: 32px 44px 56px;
  min-height: 100vh;
  background: var(--bg, #f6f7fb);
  color: var(--text, #1f2937);
}

.head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 24px;
}

.title { font-size: 1.8rem; font-weight: 800; }
.sub { font-size: 0.9rem; color: var(--muted, #6b7280); margin-top: 4px; }

.card {
  background: var(--surface, #fff);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
  max-width: 720px;
}

.form { display: flex; flex-direction: column; gap: 16px; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 0.8rem; font-weight: 600; color: var(--muted, #6b7280); }

.input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid var(--border, #e2e6ef);
  background: var(--surface, #fff);
  color: var(--text, #111827);
  font-size: 0.9rem;
}
.input:focus {
  outline: none;
  border-color: var(--primary, #7c3aed);
  box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.12);
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.error { color: var(--danger, #e11d48); font-size: 13px; }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  border: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn:disabled { opacity: 0.6; cursor: not-allowed; }

.btn-primary {
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  color: #fff;
}
.btn-soft {
  background: var(--surface, #fff);
  color: var(--text, #374151);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}
</style>
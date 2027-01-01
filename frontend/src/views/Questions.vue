<template>
  <div class="page">
    <header class="head">
      <div>
        <h1 class="title">Questions</h1>
        <p class="sub">All questions from the community</p>
      </div>
      <router-link to="/questions/new" class="btn btn-primary">+ Ask a question</router-link>
    </header>

    <div class="toolbar">
      <input v-model="search" class="input search" type="search" placeholder="Search questions…" />
      <span class="count">Total: {{ filtered.length }}</span>
    </div>

    <section class="card">
      <ul v-if="filtered.length" class="list">
        <li v-for="q in filtered" :key="q.id" class="item">
          <div class="item-main">
            <span class="tag">{{ q.subject }}</span>
            <router-link :to="`/questions/${q.id}`" class="item-title">
              {{ q.title }}
            </router-link>
            <p class="item-desc">{{ q.description }}</p>
            <span class="item-meta">{{ q.author }} · {{ q.createdAt }}</span>
          </div>
          <div class="item-actions">
            <span class="pill">{{ q.answers || 0 }} answers</span>
            <span class="pill">{{ q.votes || 0 }} votes</span>
          </div>
        </li>
      </ul>
      <p v-else class="empty">No questions found.</p>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const STORAGE_KEY = 'study_buddy_questions'
const search = ref('')
const questions = ref([])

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

function readLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

async function load() {
  try {
    const res = await fetch('/api/questions')
    if (!res.ok) throw new Error('API failed')
    const data = await res.json()
    questions.value = Array.isArray(data) ? data : []
  } catch {
    questions.value = readLocal()
  }
}

onMounted(load)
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

.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 18px;
}
.search { max-width: 360px; }
.count { font-size: 0.82rem; color: var(--muted, #6b7280); }

.card {
  background: var(--surface, #fff);
  border-radius: 24px;
  padding: 20px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
}

.list { list-style: none; display: flex; flex-direction: column; gap: 12px; }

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

.item-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.tag { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; color: var(--primary, #7c3aed); }
.item-title { font-size: 0.95rem; font-weight: 600; color: var(--text, #111827); }
.item-title:hover { color: var(--secondary, #ec4899); }
.item-desc { font-size: 0.82rem; color: var(--muted, #6b7280); }
.item-meta { font-size: 0.72rem; color: var(--muted-2, #9ca3af); }

.item-actions { display: flex; gap: 8px; flex-shrink: 0; }
.pill {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(124, 58, 237, 0.10);
  color: var(--primary, #7c3aed);
  white-space: nowrap;
}

.empty { text-align: center; padding: 24px; color: var(--muted, #6b7280); }

.input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid var(--border, #e2e6ef);
  background: var(--surface, #fff);
  color: var(--text, #111827);
  font-size: 0.9rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  border: none;
  transition: transform 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn-primary {
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  color: #fff;
}
</style>
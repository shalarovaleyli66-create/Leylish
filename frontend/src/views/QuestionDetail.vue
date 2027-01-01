<template>
  <div class="page">
    <header class="head">
      <div>
        <h1 class="title">{{ question?.title || 'Question' }}</h1>
        <p class="sub" v-if="question">
          <span class="tag">{{ question.subject }}</span>
          by {{ question.author }} · {{ question.createdAt }}
        </p>
      </div>
      <router-link to="/questions" class="btn btn-soft">← Back to questions</router-link>
    </header>

    <section v-if="question" class="card">
      <p class="desc">{{ question.description }}</p>

      <div class="answers">
        <h2 class="section-title">Answers ({{ answers.length }})</h2>

        <ul v-if="answers.length" class="answer-list">
          <li v-for="(a, i) in answers" :key="a.id || i" class="answer-item">
            <p>{{ a.text }}</p>
            <span class="answer-meta">by {{ a.author }} · {{ a.createdAt }}</span>
          </li>
        </ul>
        <p v-else class="empty">No answers yet. Be the first to help!</p>

        <form class="answer-form" @submit.prevent="addAnswer">
          <textarea
            v-model="answerText"
            class="input"
            rows="3"
            placeholder="Write your answer…"
          ></textarea>

          <div class="form-actions">
            <button
              type="button"
              class="btn btn-ai"
              @click="askAi"
              :disabled="aiLoading"
            >
              {{ aiLoading ? 'Asking AI…' : '🤖 Ask AI' }}
            </button>
            <button
              type="submit"
              class="btn btn-primary"
              :disabled="!answerText.trim() || sending"
            >
              {{ sending ? 'Posting…' : 'Post answer' }}
            </button>
          </div>
        </form>

        <p v-if="answerError" class="error">{{ answerError }}</p>
      </div>
    </section>

    <p v-else class="empty">Question not found.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const QUESTIONS_KEY = 'study_buddy_questions'
const ANSWERS_KEY = 'study_buddy_answers'

const question = ref(null)
const answers = ref([])
const answerText = ref('')
const sending = ref(false)
const answerError = ref('')
const aiLoading = ref(false)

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

async function loadQuestion() {
  const id = String(route.params.id)

  try {
    const res = await fetch(`/api/questions/${id}`)
    if (!res.ok) throw new Error('API failed')
    question.value = await res.json()
  } catch {
    const list = readJson(QUESTIONS_KEY, [])
    question.value = list.find(q => String(q.id) === id) || null
  }

  await loadAnswers(id)
}

async function loadAnswers(id) {
  try {
    const res = await fetch(`/api/questions/${id}/answers`)
    if (!res.ok) throw new Error('API failed')
    const data = await res.json()
    answers.value = Array.isArray(data) ? data : []
  } catch {
    const all = readJson(ANSWERS_KEY, {})
    answers.value = all[id] || []
  }
}

async function addAnswer() {
  const text = answerText.value.trim()
  if (!text || !question.value) return

  answerError.value = ''
  sending.value = true

  const id = String(question.value.id)
  const payload = {
    text,
    author: 'you',
    createdAt: 'just now',
  }

  try {
    const res = await fetch(`/api/questions/${id}/answers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('API failed')

    const saved = await res.json()
    answers.value = [...answers.value, saved]
  } catch {
    const all = readJson(ANSWERS_KEY, {})
    const list = all[id] || []
    list.push({ id: Date.now(), ...payload })
    all[id] = list
    writeJson(ANSWERS_KEY, all)
    answers.value = list
  } finally {
    answerText.value = ''
    sending.value = false
  }
}

async function askAi() {
  if (!question.value) return

  aiLoading.value = true
  answerError.value = ''

  try {
    const res = await fetch('http://localhost:8080/api/ai/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: question.value.title + ' — ' + question.value.description,
      }),
    })
    const data = await res.json()

    if (data.answer) {
      answerText.value = data.answer + '\n\n[AI-generated, please verify]'
    } else if (data.error) {
      answerError.value = 'AI error: ' + data.error
    }
  } catch {
    answerError.value = 'AI service unavailable.'
  } finally {
    aiLoading.value = false
  }
}

onMounted(loadQuestion)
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
.title { font-size: 1.6rem; font-weight: 800; }
.sub { font-size: 0.85rem; color: var(--muted, #6b7280); margin-top: 6px; }
.tag {
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary, #7c3aed);
  margin-right: 6px;
}

.card {
  background: var(--surface, #fff);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
}

.desc { font-size: 0.95rem; line-height: 1.6; margin-bottom: 24px; }
.section-title { font-size: 1rem; font-weight: 700; margin-bottom: 12px; }

.answer-list { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }

.answer-item {
  padding: 14px;
  border-radius: 14px;
  background: var(--surface-2, #f9fafb);
}
.answer-item p { font-size: 0.9rem; white-space: pre-wrap; }
.answer-meta { font-size: 0.72rem; color: var(--muted, #6b7280); }

.answer-form { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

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

.empty { color: var(--muted, #6b7280); font-size: 0.85rem; }
.error { color: var(--danger, #e11d48); font-size: 13px; margin-top: 8px; }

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
.btn-ai {
  background: rgba(20, 184, 166, 0.12);
  color: #0f766e;
  border: 1px solid rgba(20, 184, 166, 0.35);
}
.btn-ai:hover {
  background: rgba(20, 184, 166, 0.2);
}
</style>
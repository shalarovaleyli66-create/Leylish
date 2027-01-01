<template>
  <div class="help-page">
    <header class="help-head">
      <div>
        <h1 class="help-title">Help & Support</h1>
        <p class="help-sub">A quick guide for first-year students using Study Buddy</p>
      </div>
      <button class="btn btn-soft" @click="toggleTheme">
        {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
      </button>
    </header>

    <!-- Quick start -->
    <section class="card">
      <h2 class="section-title">🚀 Quick start</h2>
      <ol class="steps">
        <li><strong>Sign in or register.</strong> Use <code>admin123 / Admin</code> for a demo, or create your own account.</li>
        <li><strong>Open the Dashboard.</strong> It shows your questions, answers and weekly activity.</li>
        <li><strong>Ask a question.</strong> Click <em>“+ Ask a question”</em> or go to <code>/questions/new</code>.</li>
        <li><strong>Browse questions.</strong> Open <code>/questions</code> to see all discussions and filter by subject.</li>
        <li><strong>Manage your questions.</strong> Go to <em>Manage</em> to edit or delete what you created.</li>
        <li><strong>Update your profile.</strong> In <em>Profile</em> you can change your name, email and password.</li>
      </ol>
    </section>

    <!-- Main sections -->
    <section class="card">
      <h2 class="section-title">🧭 Main sections</h2>
      <div class="feature-grid">
        <div class="feature">
          <h3>Dashboard</h3>
          <p>Your personal Q&A overview: reputation, recent questions, weekly activity chart.</p>
        </div>
        <div class="feature">
          <h3>Questions</h3>
          <p>All questions from the community. Open any question to read and post answers.</p>
        </div>
        <div class="feature">
          <h3>Manage</h3>
          <p>Create, edit and delete questions. Search by title, subject or description.</p>
        </div>
        <div class="feature">
          <h3>Profile</h3>
          <p>Edit personal info, change your password, see your latest questions.</p>
        </div>
        <div class="feature">
          <h3>Settings</h3>
          <p>Theme (light/dark) and other preferences.</p>
        </div>
        <div class="feature">
          <h3>Help</h3>
          <p>This guide and contact information.</p>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="card">
      <h2 class="section-title">❓ FAQ</h2>
      <details class="faq">
        <summary>How do I ask a question?</summary>
        <p>Go to <em>Manage</em> → <strong>+ Add New Question</strong>, fill in title, subject and description, then click <strong>Create</strong>.</p>
      </details>
      <details class="faq">
        <summary>Where are my questions stored?</summary>
        <p>They are saved through the backend API (<code>/api/questions</code>). If the backend is unavailable, they fall back to your browser’s <code>localStorage</code>.</p>
      </details>
      <details class="faq">
        <summary>How do I change the theme?</summary>
        <p>Use the <strong>🌙 Dark / ☀️ Light</strong> button in the top-right corner of the Dashboard, Manage, Profile or Help pages. The choice is remembered.</p>
      </details>
      <details class="faq">
        <summary>I forgot my password. What should I do?</summary>
        <p>This demo stores accounts locally. Try the demo login <code>admin123 / Admin</code>, or register a new account.</p>
      </details>
    </section>

    <!-- FAQ for freshman -->
    <section class="card">
      <h2 class="section-title">🎓 Tips for first-year students</h2>
      <ul class="tips">
        <li>Ask clear questions: include the course, topic and what you already tried.</li>
        <li>Use subject tags (Backend, Frontend, Database, Security, DevOps) to find relevant answers faster.</li>
        <li>Search before posting — your question may already be answered.</li>
        <li>Keep answers short and helpful; add code examples when possible.</li>
        <li>Check the <em>Dashboard</em> weekly to track your progress.</li>
      </ul>
    </section>

    <!-- Contact -->
    <section class="card contact-card">
      <h2 class="section-title">📬 Contact support</h2>
      <p>Need assistance? Contact our support team:</p>
      <p class="contact-mail">support@nexus.com</p>
      <p class="contact-note">We usually reply within 1–2 business days.</p>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const THEME_KEY = 'study_buddy_theme'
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

onMounted(applyTheme)
</script>

<style scoped>
.help-page {
  padding: 32px 44px 56px;
  min-height: 100vh;
  background: var(--bg, #f6f7fb);
  color: var(--text, #1f2937);
  transition: background 0.3s ease, color 0.3s ease;
}

.help-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 24px;
}

.help-title { font-size: 1.8rem; font-weight: 800; }
.help-sub { font-size: 0.9rem; color: var(--muted, #6b7280); margin-top: 4px; }

.card {
  background: var(--surface, #fff);
  border-radius: 24px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
}

.section-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 14px;
}

.steps {
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--muted, #4b5563);
}
.steps strong { color: var(--text, #111827); }
.steps code,
.faq code {
  background: var(--surface-2, #f1f3f9);
  padding: 1px 6px;
  border-radius: 6px;
  font-family: var(--font-mono, monospace);
  font-size: 0.82rem;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.feature {
  padding: 16px;
  border-radius: 16px;
  background: var(--surface-2, #f9fafb);
}
.feature h3 {
  font-size: 0.92rem;
  font-weight: 700;
  margin-bottom: 6px;
}
.feature p {
  font-size: 0.82rem;
  color: var(--muted, #6b7280);
  line-height: 1.45;
}

.faq {
  padding: 12px 0;
  border-bottom: 1px solid var(--border, #e2e6ef);
}
.faq:last-child { border-bottom: none; }
.faq summary {
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9rem;
  list-style: none;
}
.faq summary::before {
  content: '▸ ';
  color: var(--primary, #7c3aed);
}
.faq[open] summary::before { content: '▾ '; }
.faq p {
  margin-top: 8px;
  font-size: 0.84rem;
  color: var(--muted, #6b7280);
  line-height: 1.5;
}

.tips {
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.88rem;
  color: var(--muted, #4b5563);
}

.contact-card { text-align: center; }
.contact-mail {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--primary, #7c3aed);
  margin: 6px 0;
}
.contact-note { font-size: 0.8rem; color: var(--muted, #6b7280); }

.btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 11px 20px; border-radius: 999px; font-weight: 600; font-size: 0.9rem;
  cursor: pointer; border: none; transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.btn:hover { transform: translateY(-2px); }
.btn-soft {
  background: var(--surface, #fff);
  color: var(--text, #374151);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}

@media (max-width: 900px) {
  .help-page { padding: 20px; }
  .help-head { flex-direction: column; }
  .feature-grid { grid-template-columns: 1fr; }
}
</style>
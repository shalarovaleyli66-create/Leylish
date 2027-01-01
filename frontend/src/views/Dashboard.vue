<template>
  <div class="dash-light">
    <!-- Top header -->
    <header class="top">
      <div class="top-left">
        <p class="hello">Welcome back 👋</p>
        <h1 class="hello-name">{{ userStore.name || 'Student' }}</h1>
        <p class="hello-sub">Here's your Study Buddy overview for today</p>
      </div>

      <div class="top-right">
        <button class="pill pill-primary" @click="askQuestion">
          <span class="pill-plus">+</span> Ask a question
        </button>
        <div class="user-chip">
          <span class="chip-avatar">{{ initials }}</span>
          <div class="chip-text">
            <span class="chip-name">{{ userStore.name }}</span>
            <span class="chip-role">{{ userStore.role }}</span>
          </div>
        </div>
        <button class="pill pill-soft" @click="onLogout">Log out</button>
      </div>
    </header>

    <!-- Main layout -->
    <main class="layout">
      <!-- Left column -->
      <aside class="col-left">
        <section class="card profile-card">
          <div class="profile-avatar">{{ initials }}</div>
          <h2 class="profile-name">{{ userStore.name }}</h2>
          <p class="profile-role">{{ userStore.role }}</p>

          <div class="profile-stats">
            <div class="pstat">
              <span class="pstat-num">{{ stats.reputation }}</span>
              <span class="pstat-label">Reputation</span>
            </div>
            <div class="pstat">
              <span class="pstat-num">{{ stats.questions }}</span>
              <span class="pstat-label">Questions</span>
            </div>
            <div class="pstat">
              <span class="pstat-num">{{ stats.answers }}</span>
              <span class="pstat-label">Answers</span>
            </div>
          </div>

          <div class="progress-wrap">
            <div class="progress-head">
              <span>Next level</span>
              <span>{{ progress }}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" :style="{ width: progress + '%' }"></div>
            </div>
          </div>
        </section>

        <section class="card summary-card">
          <h3 class="card-title">This week</h3>
          <ul class="summary-list">
            <li>
              <span class="sum-dot dot-violet"></span>
              <span class="sum-label">Accepted answers</span>
              <span class="sum-value">{{ stats.accepted }}</span>
            </li>
            <li>
              <span class="sum-dot dot-pink"></span>
              <span class="sum-label">Questions asked</span>
              <span class="sum-value">{{ stats.questions }}</span>
            </li>
            <li>
              <span class="sum-dot dot-teal"></span>
              <span class="sum-label">Answers given</span>
              <span class="sum-value">{{ stats.answers }}</span>
            </li>
            <li>
              <span class="sum-dot dot-amber"></span>
              <span class="sum-label">Points earned</span>
              <span class="sum-value">+{{ stats.reputation }}</span>
            </li>
          </ul>
        </section>
      </aside>

      <!-- Right column -->
      <section class="col-right">
        <div class="card chart-card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Activity overview</h3>
              <p class="card-sub">Questions and answers over the last 7 days</p>
            </div>
            <div class="legend">
              <span class="legend-item"><i class="legend-dot violet"></i>Questions</span>
              <span class="legend-item"><i class="legend-dot pink"></i>Answers</span>
            </div>
          </div>

          <div class="chart-box">
            <Line :data="chartData" :options="chartOptions" />
          </div>
        </div>

        <div class="card list-card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Latest questions</h3>
              <p class="card-sub">Recent discussions from the community</p>
            </div>
            <router-link to="/questions" class="link-all">View all →</router-link>
          </div>

          <ul class="qlist">
            <li v-for="q in questions" :key="q.id" class="qitem">
              <div class="qitem-main">
                <span class="qtag">{{ q.subject }}</span>
                <router-link :to="`/questions/${q.id}`" class="qtitle">
                  {{ q.title }}
                </router-link>
                <span class="qmeta">{{ q.author }} · {{ q.time }}</span>
              </div>
              <div class="qitem-side">
                <span class="qpill qpill-teal">{{ q.answers }} answers</span>
                <span class="qpill qpill-pink">{{ q.votes }} votes</span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { useUserStore } from '../stores/user'

ChartJS.register(
  CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
)

const router = useRouter()
const userStore = useUserStore()

const stats = ref({
  questions: 12,
  answers: 34,
  reputation: 128,
  accepted: 7,
})

const questions = ref([
  { id: 1, title: 'How to configure Spring Boot with MySQL?', subject: 'Backend', author: 'leyli', time: '2h ago', answers: 3, votes: 5 },
  { id: 2, title: 'Vue 3 composition API vs options API?', subject: 'Frontend', author: 'admin', time: '5h ago', answers: 4, votes: 8 },
  { id: 3, title: 'What is JWT and how to store it safely?', subject: 'Security', author: 'leyli', time: '1d ago', answers: 2, votes: 3 },
  { id: 4, title: 'Hibernate ddl-auto: update vs validate', subject: 'Database', author: 'student1', time: '2d ago', answers: 1, votes: 2 },
])

const initials = computed(() => (userStore.name || 'U').slice(0, 2).toUpperCase())

const progress = computed(() => Math.min(100, Math.round((stats.value.reputation / 200) * 100)))

const chartData = computed(() => ({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Questions',
      data: [4, 7, 5, 9, 6, 3, 8],
      borderColor: '#7c3aed',
      backgroundColor: 'rgba(124, 58, 237, 0.12)',
      borderWidth: 3,
      fill: true,
      tension: 0.45,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointBackgroundColor: '#7c3aed',
    },
    {
      label: 'Answers',
      data: [6, 10, 8, 12, 9, 5, 11],
      borderColor: '#ec4899',
      backgroundColor: 'rgba(236, 72, 153, 0.10)',
      borderWidth: 3,
      fill: true,
      tension: 0.45,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointBackgroundColor: '#ec4899',
    },
  ],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1f2937',
      titleColor: '#f9fafb',
      bodyColor: '#e5e7eb',
      padding: 10,
      cornerRadius: 10,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: '#9ca3af', font: { size: 11 } },
    },
    y: {
      grid: { color: 'rgba(148, 163, 184, 0.18)' },
      border: { display: false },
      ticks: { color: '#9ca3af', font: { size: 11 } },
    },
  },
}

function askQuestion() {
  router.push('/questions/new')
}

function onLogout() {
  userStore.logout()
  router.push('/login')
}
</script>

<style scoped>
/* ===== Page ===== */
.dash-light {
  min-height: 100vh;
  padding: 36px 44px 56px;
  background:
    radial-gradient(900px 450px at 100% 0%, rgba(236, 72, 153, 0.10), transparent 60%),
    radial-gradient(900px 450px at 0% 100%, rgba(124, 58, 237, 0.10), transparent 60%),
    var(--bg, #f6f7fb);
  color: var(--text, #1f2937);
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  transition: background 0.3s ease, color 0.3s ease;
}

/* ===== Top header ===== */
.top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 32px;
}

.hello {
  font-size: 0.85rem;
  color: var(--muted, #6b7280);
  font-weight: 500;
}

.hello-name {
  font-size: 2.1rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text, #111827);
  margin-top: 2px;
}

.hello-sub {
  font-size: 0.9rem;
  color: var(--muted, #6b7280);
  margin-top: 4px;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

/* Pill buttons */
.pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.pill:hover {
  transform: translateY(-2px);
}

.pill-primary {
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  color: #fff;
  box-shadow: 0 10px 24px rgba(124, 58, 237, 0.28);
}
.pill-primary:hover {
  box-shadow: 0 14px 30px rgba(124, 58, 237, 0.38);
}

.pill-plus {
  font-size: 1.15rem;
  line-height: 1;
  font-weight: 700;
}

.pill-soft {
  background: var(--surface, #ffffff);
  color: var(--text, #374151);
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}
.pill-soft:hover {
  color: #ec4899;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.10);
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 6px;
  background: var(--surface, #ffffff);
  border-radius: 999px;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}

.chip-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 0.8rem;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #7c3aed, #ec4899);
}

.chip-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.chip-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text, #111827);
}

.chip-role {
  font-size: 0.72rem;
  color: var(--muted, #6b7280);
}

/* ===== Layout ===== */
.layout {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 24px;
  align-items: start;
}

.col-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.col-right {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ===== Card base ===== */
.card {
  background: var(--surface, #ffffff);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  border: 1px solid var(--border, rgba(15, 23, 42, 0.04));
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.09);
}

.card-title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text, #111827);
}

.card-sub {
  font-size: 0.8rem;
  color: var(--muted, #6b7280);
  margin-top: 2px;
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 18px;
}

/* ===== Profile card ===== */
.profile-card { text-align: center; }

.profile-avatar {
  width: 74px;
  height: 74px;
  border-radius: 50%;
  margin: 0 auto 12px;
  display: grid;
  place-items: center;
  font-size: 1.4rem;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #7c3aed, #ec4899);
  box-shadow: 0 12px 26px rgba(124, 58, 237, 0.3);
}

.profile-name { font-size: 1.15rem; font-weight: 700; color: var(--text, #111827); }
.profile-role { font-size: 0.82rem; color: var(--muted, #6b7280); margin-top: 2px; text-transform: capitalize; }

.profile-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin: 18px 0 16px;
}

.pstat {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 4px;
  background: var(--surface-2, #f9fafb);
  border-radius: 14px;
}

.pstat-num { font-size: 1.15rem; font-weight: 800; color: var(--text, #111827); }
.pstat-label { font-size: 0.7rem; color: var(--muted, #6b7280); margin-top: 2px; }

.progress-wrap { text-align: left; }
.progress-head { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--muted, #6b7280); margin-bottom: 6px; }
.progress-track { height: 8px; border-radius: 999px; background: var(--border, #e5e7eb); overflow: hidden; }
.progress-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #7c3aed, #ec4899); transition: width 0.8s ease; }

/* ===== Summary card ===== */
.summary-list { list-style: none; display: flex; flex-direction: column; gap: 12px; margin-top: 14px; }
.summary-list li { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; }

.sum-dot { width: 9px; height: 9px; border-radius: 50%; }
.dot-violet { background: #7c3aed; }
.dot-pink { background: #ec4899; }
.dot-teal { background: #14b8a6; }
.dot-amber { background: #f59e0b; }

.sum-label { color: var(--muted, #4b5563); flex: 1; }
.sum-value { font-weight: 700; color: var(--text, #111827); }

/* ===== Chart card ===== */
.chart-card { padding-bottom: 18px; }
.chart-box { height: 280px; position: relative; }

.legend { display: flex; gap: 14px; font-size: 0.78rem; color: var(--muted, #6b7280); }
.legend-item { display: inline-flex; align-items: center; gap: 6px; }
.legend-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.legend-dot.violet { background: #7c3aed; }
.legend-dot.pink { background: #ec4899; }

/* ===== Questions list ===== */
.link-all { font-size: 0.8rem; font-weight: 600; color: #7c3aed; white-space: nowrap; }
.link-all:hover { color: #ec4899; }

.qlist { list-style: none; display: flex; flex-direction: column; gap: 10px; }

.qitem {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--surface-2, #f9fafb);
  transition: background 0.2s ease, transform 0.2s ease;
}

.qitem:hover { transform: translateX(3px); }

.qitem-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.qtag { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: #7c3aed; }
.qtitle { font-size: 0.92rem; font-weight: 600; color: var(--text, #111827); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.qtitle:hover { color: #ec4899; }
.qmeta { font-size: 0.72rem; color: var(--muted, #9ca3af); }
.qitem-side { display: flex; gap: 6px; flex-shrink: 0; }

.qpill { font-size: 0.7rem; font-weight: 600; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
.qpill-teal { background: rgba(20, 184, 166, 0.12); color: #0f766e; }
.qpill-pink { background: rgba(236, 72, 153, 0.12); color: #be185d; }

/* ===== Responsive ===== */
@media (max-width: 1024px) {
  .layout { grid-template-columns: 1fr; }
  .top { flex-direction: column; }
}

@media (max-width: 640px) {
  .dash-light { padding: 20px; }
  .hello-name { font-size: 1.6rem; }
  .qitem { flex-direction: column; align-items: flex-start; }
}
</style>
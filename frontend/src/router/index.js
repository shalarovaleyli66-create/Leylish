import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '../composables/useAuth'

import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Dashboard from '../views/Dashboard.vue'
import Manage from '../views/Manage.vue'
import Profile from '../views/Profile.vue'
import Settings from '../views/Settings.vue'
import Help from '../views/Help.vue'
import NotFound from '../views/NotFound.vue'

// Q&A sayfaları
import Questions from '../views/Questions.vue'
import AskQuestion from '../views/AskQuestion.vue'
import QuestionDetail from '../views/QuestionDetail.vue'

const routes = [
  // Public
  { path: '/login', name: 'login', component: Login, meta: { public: true } },
  { path: '/register', name: 'register', component: Register, meta: { public: true } },

  // Kök yönlendirme
  { path: '/', redirect: '/dashboard' },

  // Ana sayfalar
  { path: '/dashboard', name: 'dashboard', component: Dashboard },
  { path: '/manage', name: 'manage', component: Manage },
  { path: '/profile', name: 'profile', component: Profile },
  { path: '/settings', name: 'settings', component: Settings },
  { path: '/help', name: 'help', component: Help },

  // Q&A
  { path: '/questions', name: 'questions', component: Questions },
  { path: '/questions/new', name: 'question-new', component: AskQuestion },
  { path: '/questions/:id', name: 'question-detail', component: QuestionDetail, props: true },

  // 404 (en sonda olmalı)
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  const { isAuthenticated } = useAuth()

  // Giriş yapılmamışsa login'e yönlendir
  if (!to.meta.public && !isAuthenticated.value) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  // Giriş yapılmışsa login/register'a gitmesin
  if (to.meta.public && isAuthenticated.value) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
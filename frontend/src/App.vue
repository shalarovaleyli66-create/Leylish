<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from './composables/useAuth'
import Sidebar from './components/layout/Sidebar.vue'
import Header from './components/layout/Header.vue'

const route = useRoute()
const router = useRouter()
const { state, logout } = useAuth()

const isPublic = computed(() => route.meta.public === true)

function handleLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div v-if="isPublic" class="auth-layout">
    <router-view />
  </div>

  <div v-else class="app-shell">
    <Sidebar />
    <div class="app-main">
      <Header :user="state.user" @logout="handleLogout" />
      <main class="content">
        <div class="container">
          <router-view />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.app-shell {
  display: flex;
  min-height: 100%;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.content {
  flex: 1;
  padding: 28px 0 40px;
}
</style>
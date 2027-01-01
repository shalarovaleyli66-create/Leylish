<template>
  <aside class="sidebar">
    <div class="brand">
      <span class="brand-mark">SB</span>
      <span class="brand-name">Study Buddy</span>
    </div>

    <nav class="nav">
      <router-link to="/dashboard" class="nav-item">Dashboard</router-link>
      <router-link to="/manage" class="nav-item">Manage</router-link>
      <router-link to="/profile" class="nav-item">Profile</router-link>
      <router-link to="/settings" class="nav-item">Settings</router-link>
      <router-link to="/help" class="nav-item">Help</router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 232px;
  flex-shrink: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px;
}

.brand-mark {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--primary);
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-name {
  font-weight: 700;
  font-size: 15px;
  letter-spacing: -0.02em;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-item {
  padding: 9px 12px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 500;
  color: var(--muted);
  transition: background 0.15s, color 0.15s;
}

.nav-item:hover {
  background: var(--surface-2);
  color: var(--text);
}

.nav-item.router-link-active {
  background: var(--primary-soft);
  color: var(--text);
}
</style>
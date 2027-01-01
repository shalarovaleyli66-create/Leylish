<template>
  <div class="glass-panel">
    <!-- Glassmorphism content will be injected here -->
    <slot></slot>
  </div>
</template>

<script setup>
// Component logic goes here
</script>

<style scoped>
.glass-panel {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
}
</style>
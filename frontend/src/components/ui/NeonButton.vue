<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
})
</script>

<template>
  <button class="neon-btn" :class="variant" type="button">
    <slot />
  </button>
</template>

<style scoped>
.neon-btn {
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.15s, box-shadow 0.15s;
}

.neon-btn.primary {
  background: var(--primary);
  color: #fff;
  box-shadow: 0 0 16px rgba(99, 102, 241, 0.4);
}

.neon-btn.primary:hover {
  background: var(--primary-hover);
  box-shadow: 0 0 24px rgba(99, 102, 241, 0.6);
}
</style>
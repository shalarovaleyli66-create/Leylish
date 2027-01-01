import { ref } from 'vue'

const THEME_KEY = 'study_buddy_theme'
const theme = ref(localStorage.getItem(THEME_KEY) || 'light')

function applyTheme() {
  document.documentElement.dataset.theme = theme.value
  document.body.classList.toggle('dark', theme.value === 'dark')
}

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem(THEME_KEY, theme.value)
    applyTheme()
  }

  return { theme, toggleTheme, applyTheme }
}
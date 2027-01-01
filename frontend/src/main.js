import { createApp } from 'vue'
import { createPinia } from 'pinia' // Import Pinia
import App from './App.vue'
import router from './router' // Assuming you have a router setup
import './assets/main.css' // Your global styles

const app = createApp(App)

// Use Pinia before mounting
app.use(createPinia())
app.use(router)

app.mount('#app')
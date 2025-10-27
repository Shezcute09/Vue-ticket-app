// src/main.js
import { createApp } from 'vue'
import App from './App.vue'

// Import Vue Router
import router from './router'

// Import Vuetify
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Import Vuetify styles
import 'vuetify/styles'

// Import Material Design Icons
import '@mdi/font/css/materialdesignicons.css'

// Import your global styles
import './style.css'

// Create Vuetify instance with your theme
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'customTheme',
    themes: {
      customTheme: {
        dark: false,
        colors: {
          primary: '#667eea',
          'primary-light': '#a3b4f5',
          secondary: '#764ba2', 
          'secondary-light': '#9d7bb8',
          success: '#4CAF50',
          'success-light': '#81C784',
        }
      }
    }
  },
  icons: {
    defaultSet: 'mdi', // Use Material Design Icons
  }
})

// Create and mount the app
const app = createApp(App)

app.use(router)    // Use Vue Router
app.use(vuetify)   // Use Vuetify

app.mount('#app')
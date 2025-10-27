<template>
  <v-container class="py-8" max-width="400">
    <v-card elevation="3" class="pa-6">
      <v-card-title class="text-h4 text-center">Login</v-card-title>

      <v-card-subtitle class="text-center mt-2 mb-4">
        Welcome back! Please sign in to your account.
      </v-card-subtitle>

      <v-alert
        v-if="authError"
        type="error"
        class="mb-4"
      >
        {{ authError }}
      </v-alert>

      <v-form @submit.prevent="handleSubmit" class="mt-4">
        <v-text-field
          v-model="formData.email"
          label="Email Address"
          name="email"
          type="email"
          :error="!!errors.email"
          :error-messages="errors.email"
          required
          autocomplete="email"
          class="mb-4"
        />

        <v-text-field
          v-model="formData.password"
          label="Password"
          name="password"
          type="password"
          :error="!!errors.password"
          :error-messages="errors.password"
          required
          autocomplete="current-password"
          class="mb-4"
        />

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :loading="loading"
          :disabled="loading"
          class="mt-4 mb-2"
        >
          {{ loading ? 'Signing In...' : 'Sign In' }}
        </v-btn>

        <div class="text-center mt-4">
          <span class="text-body-2 text-medium-emphasis">
            Don't have an account?
            <router-link
              :to="{ name: 'Signup' }"
              class="text-decoration-none link-color"
            >
              Sign up
            </router-link>
          </span>
        </div>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth'

export default {
  name: 'Login',
  setup() {
    const formData = reactive({
      email: '',
      password: ''
    })

    const errors = ref({})
    const loading = ref(false)
    const authError = ref('')

    const { login } = useAuth()
    const router = useRouter()
    const route = useRoute()

    // Get redirect path from route query or default to dashboard
    const from = route.query.redirect || '/dashboard'

    const validateForm = () => {
      const newErrors = {}

      if (!formData.email) {
        newErrors.email = 'Email is required'
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid'
      }

      if (!formData.password) {
        newErrors.password = 'Password is required'
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters'
      }

      errors.value = newErrors
      return Object.keys(newErrors).length === 0
    }

    const handleChange = () => {
      // Clear errors when user types (handled by v-model)
      if (authError.value) authError.value = ''
    }

    const handleSubmit = async () => {
      if (!validateForm()) return

      loading.value = true
      authError.value = ''

      try {
        await login(formData.email, formData.password)
        router.replace(from)
      } catch (error) {
        authError.value = error.message
      } finally {
        loading.value = false
      }
    }

    return {
      formData,
      errors,
      loading,
      authError,
      handleChange,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.link-color {
  color: #667eea;
}

.link-color:hover {
  color: #5a6fd8;
}
</style>
<template>
  <v-container class="py-8" max-width="400">
    <v-card elevation="3" class="pa-6">
      <v-card-title class="text-h4 text-center">Sign Up</v-card-title>

      <v-card-subtitle class="text-center mt-2 mb-4">
        Create your account to get started with TicketFlow.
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
          autocomplete="new-password"
          class="mb-4"
        />

        <v-text-field
          v-model="formData.confirmPassword"
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          :error="!!errors.confirmPassword"
          :error-messages="errors.confirmPassword"
          required
          autocomplete="new-password"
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
          {{ loading ? 'Creating Account...' : 'Create Account' }}
        </v-btn>

        <div class="text-center mt-4">
          <span class="text-body-2 text-medium-emphasis">
            Already have an account?
            <router-link
              :to="{ name: 'Login' }"
              class="text-decoration-none link-color"
            >
              Sign in
            </router-link>
          </span>
        </div>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

export default {
  name: 'Signup',
  setup() {
    const formData = reactive({
      email: '',
      password: '',
      confirmPassword: ''
    })

    const errors = ref({})
    const loading = ref(false)
    const authError = ref('')

    const { signup } = useAuth()
    const router = useRouter()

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

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password'
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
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
        await signup(formData.email, formData.password, formData.confirmPassword)
        router.replace('/dashboard')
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
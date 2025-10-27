<template>
  <div>
    <LoadingSpinner v-if="authLoading" message="Checking authentication..." />
    <slot v-else-if="isAuthenticated" />
    <div v-else class="text-center pa-8">
      <p>Authentication required. Please log in.</p>
      <v-btn color="primary" @click="redirectToLogin">Login</v-btn>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import LoadingSpinner from './LoadingSpinner.vue'

export default {
  name: 'ProtectedRoute',
  components: {
    LoadingSpinner
  },
  setup() {
    const isAuthenticated = ref(false)
    const authLoading = ref(true)
    const router = useRouter()
    const route = useRoute()

    const checkAuth = () => {
      // Check localStorage directly
      const token = localStorage.getItem('ticketapp_session')
      const user = localStorage.getItem('ticketapp_user')
      
      isAuthenticated.value = !!(token && user)
      authLoading.value = false
    }

    const redirectToLogin = () => {
      router.push({
        path: '/auth/login',
        query: { redirect: route.fullPath }
      })
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      isAuthenticated,
      authLoading,
      redirectToLogin
    }
  }
}
</script>
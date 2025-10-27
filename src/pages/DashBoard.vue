<template>
  <v-container class="py-8" max-width="1200">
    <!-- Header - Responsive -->
    <v-row class="mb-6" align="center">
      <v-col cols="12" md="6">
        <h1 class="text-h4">Dashboard</h1>
      </v-col>
      <v-col cols="12" md="6" class="text-md-right">
        <div class="d-flex align-center justify-md-end flex-wrap">
          <span class="text-body-1 mr-4">
            Welcome, <strong>{{ user?.name }}</strong>!
          </span>
          <v-btn
            variant="outlined"
            @click="handleLogout"
            :size="isMobile ? 'small' : 'default'"
            class="mt-2 mt-md-0"
          >
            Logout
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <!-- Stats Cards - Responsive Grid -->
    <v-row class="mb-8">
      <v-col cols="6" md="3">
        <v-card
          class="pa-6 text-center"
          elevation="4"
          height="100%"
          rounded="lg"
        >
          <div class="text-h3 text-primary mb-2">
            {{ stats.total }}
          </div>
          <div class="text-h6 text-medium-emphasis">
            Total Tickets
          </div>
        </v-card>
      </v-col>

      <v-col cols="6" md="3">
        <v-card
          class="pa-6 text-center"
          elevation="4"
          height="100%"
          rounded="lg"
        >
          <div class="text-h3 text-success mb-2">
            {{ stats.open }}
          </div>
          <div class="text-h6 text-medium-emphasis">
            Open Tickets
          </div>
        </v-card>
      </v-col>

      <v-col cols="6" md="3">
        <v-card
          class="pa-6 text-center"
          elevation="4"
          height="100%"
          rounded="lg"
        >
          <div class="text-h3 text-warning mb-2">
            {{ stats.inProgress }}
          </div>
          <div class="text-h6 text-medium-emphasis">
            In Progress
          </div>
        </v-card>
      </v-col>

      <v-col cols="6" md="3">
        <v-card
          class="pa-6 text-center"
          elevation="4"
          height="100%"
          rounded="lg"
        >
          <div class="text-h3 text-medium-emphasis mb-2">
            {{ stats.closed }}
          </div>
          <div class="text-h6 text-medium-emphasis">
            Resolved
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Action Button -->
    <v-row>
      <v-col class="text-center">
        <v-btn
          color="primary"
          size="large"
          @click="goToTicketManagement"
          :block="isMobile"
        >
          Go to Ticket Management
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { computed } from 'vue'
import { useAuth } from '../composables/useAuth' // ADD THIS IMPORT
import { useTickets } from '../composables/useTickets'
import { useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'

export default {
  name: 'Dashboard',
  setup() {
    const { user, logout } = useAuth()  // Now this will work
    const { getTicketStats } = useTickets()
    const router = useRouter()
    const { mdAndDown } = useDisplay()

    const stats = computed(() => getTicketStats())
    const isMobile = computed(() => mdAndDown.value)

    const handleLogout = () => {
      logout()
      router.push('/')
    }

    const goToTicketManagement = () => {
      router.push('/tickets')
    }

    return {
      user,
      stats,
      isMobile,
      handleLogout,
      goToTicketManagement
    }
  }
}
</script>
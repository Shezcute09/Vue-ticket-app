<template>
  <v-container class="py-8" max-width="1200">
    <!-- Header -->
    <v-row class="mb-6" align="center">
      <v-col cols="12" md="6">
        <h1 class="text-h4">Ticket Management</h1>
      </v-col>
      <v-col cols="12" md="6" class="text-right">
        <div class="d-flex align-center justify-end">
          <span class="text-body-1 mr-4">{{ user?.name }}</span>
          <v-btn variant="outlined" @click="handleLogout">Logout</v-btn>
        </div>
      </v-col>
    </v-row>

    <!-- Action Bar -->
    <v-row class="mb-6" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h6 text-medium-emphasis">
          {{ loading ? 'Loading tickets...' : `${tickets.length} ${tickets.length === 1 ? 'Ticket' : 'Tickets'}` }}
        </h2>
      </v-col>
      <v-col cols="12" md="6" class="text-right">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
          @click="handleCreateTicket"
          :disabled="loading"
        >
          Create Ticket
        </v-btn>
      </v-col>
    </v-row>

    <!-- Tickets Grid -->
    <v-row>
      <template v-if="loading">
        <!-- Loading State -->
        <v-col cols="12">
          <v-card class="d-flex justify-center align-center flex-column pa-8" height="200">
            <v-progress-circular
              indeterminate
              color="primary"
              size="32"
              class="mb-4"
            />
            <span class="text-body-1 text-medium-emphasis">Loading tickets...</span>
          </v-card>
        </v-col>
      </template>

      <template v-else-if="tickets.length === 0">
        <!-- Empty State -->
        <v-col cols="12">
          <v-card class="text-center pa-8">
            <v-card-text>
              <h3 class="text-h6 text-medium-emphasis mb-2">No tickets yet</h3>
              <p class="text-body-2 text-medium-emphasis mb-4">
                Create your first ticket to get started
              </p>
              <v-btn color="primary" @click="handleCreateTicket">
                Create Ticket
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>
      </template>

      <template v-else>
        <!-- Tickets List -->
        <v-col
          v-for="ticket in tickets"
          :key="ticket.id"
          cols="12"
          md="6"
          lg="4"
        >
          <v-card
            class="ticket-card"
            elevation="4"
            @mouseenter="hoverCard(ticket.id)"
            @mouseleave="resetCard(ticket.id)"
            :style="cardStyles[ticket.id]"
          >
            <v-card-text class="pa-4">
              <!-- Ticket Header -->
              <div class="d-flex justify-space-between align-start mb-3">
                <h3 class="text-h6 font-weight-medium flex-grow-1 mr-2">
                  {{ ticket.title }}
                </h3>
                <div class="d-flex">
                  <v-btn
                    icon
                    size="small"
                    variant="text"
                    color="primary"
                    @click="handleEditTicket(ticket)"
                    class="mr-1"
                  >
                    <v-icon>mdi-pencil</v-icon>
                  </v-btn>
                  <v-btn
                    icon
                    size="small"
                    variant="text"
                    color="error"
                    @click="handleDeleteClick(ticket)"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </div>
              </div>

              <!-- Ticket Description -->
              <p
                v-if="ticket.description"
                class="text-body-2 text-medium-emphasis mb-3 text-truncate"
                style="max-height: 4.5em; overflow: hidden;"
              >
                {{ ticket.description }}
              </p>

              <!-- Status and Priority Chips -->
              <div class="d-flex flex-wrap gap-2 mb-3">
                <v-chip
                  :color="getStatusColor(ticket.status)"
                  size="small"
                >
                  {{ getStatusLabel(ticket.status) }}
                </v-chip>
                <v-chip
                  :color="getPriorityColor(ticket.priority)"
                  variant="outlined"
                  size="small"
                >
                  {{ ticket.priority }}
                </v-chip>
              </div>

              <!-- Timestamps -->
              <div>
                <span class="text-caption text-medium-emphasis">
                  Created: {{ formatDate(ticket.createdAt) }}
                </span>
                <br v-if="ticket.updatedAt !== ticket.createdAt" />
                <span
                  v-if="ticket.updatedAt !== ticket.createdAt"
                  class="text-caption text-medium-emphasis"
                >
                  Updated: {{ formatDate(ticket.updatedAt) }}
                </span>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </template>
    </v-row>

    <!-- Ticket Form Dialog -->
    <v-dialog
      v-model="openForm"
      max-width="500"
    >
      <TicketForm
        :ticket="editingTicket"
        @close="handleFormClose"
        @success="handleFormSuccess"
      />
    </v-dialog>

    <!-- Delete Confirmation Dialog -->
    <v-dialog
      v-model="deleteDialog.open"
      max-width="400"
    >
      <v-card>
        <v-card-title class="text-h5">Confirm Delete</v-card-title>
        <v-card-text>
          Are you sure you want to delete the ticket "{{ deleteDialog.ticketTitle }}"?
          This action cannot be undone.
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="deleteDialog.open = false"
          >
            Cancel
          </v-btn>
          <v-btn
            color="error"
            variant="flat"
            @click="handleDeleteConfirm"
          >
            Delete
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router' // ADD THIS IMPORT
import { useAuth } from '../composables/useAuth'
import { useTickets } from '../composables/useTickets'
import { useToast } from '../composables/useToast'
import TicketForm from '../components/TicketForm.vue'

export default {
  name: 'TicketManagement',
  components: {
    TicketForm
  },
  setup() {
    const router = useRouter() // ADD THIS LINE
    const { user, logout } = useAuth()
    const { tickets, deleteTicket, loading } = useTickets()
    const { showToast } = useToast()

    const openForm = ref(false)
    const editingTicket = ref(null)
    const deleteDialog = reactive({
      open: false,
      ticketId: null,
      ticketTitle: ''
    })

    const cardStyles = ref({})

    const handleCreateTicket = () => {
      editingTicket.value = null
      openForm.value = true
    }

    const handleEditTicket = (ticket) => {
      editingTicket.value = ticket
      openForm.value = true
    }

    const handleDeleteClick = (ticket) => {
      deleteDialog.open = true
      deleteDialog.ticketId = ticket.id
      deleteDialog.ticketTitle = ticket.title
    }

    const handleDeleteConfirm = async () => {
      try {
        await deleteTicket(deleteDialog.ticketId)
        showToast('Ticket deleted successfully', 'success')
        deleteDialog.open = false
        deleteDialog.ticketId = null
        deleteDialog.ticketTitle = ''
      } catch (error) {
        showToast('Failed to delete ticket', 'error')
      }
    }

    const handleFormClose = () => {
      openForm.value = false
      editingTicket.value = null
    }

    const handleFormSuccess = () => {
      handleFormClose()
      showToast(
        editingTicket.value ? 'Ticket updated successfully' : 'Ticket created successfully',
        'success'
      )
    }

    // ADD THE MISSING HANDLELOGOUT FUNCTION
    const handleLogout = () => {
      logout()
      router.push('/') // Now router is defined
    }

    const hoverCard = (ticketId) => {
      cardStyles.value[ticketId] = { transform: 'translateY(-2px)' }
    }

    const resetCard = (ticketId) => {
      cardStyles.value[ticketId] = { transform: 'translateY(0px)' }
    }

    const getStatusColor = (status) => {
      switch (status) {
        case 'open': return 'success'
        case 'in_progress': return 'warning'
        case 'closed': return 'default'
        default: return 'default'
      }
    }

    const getStatusLabel = (status) => {
      switch (status) {
        case 'open': return 'Open'
        case 'in_progress': return 'In Progress'
        case 'closed': return 'Closed'
        default: return status
      }
    }

    const getPriorityColor = (priority) => {
      switch (priority) {
        case 'high': return 'error'
        case 'medium': return 'warning'
        case 'low': return 'info'
        default: return 'default'
      }
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    return {
      user,
      tickets,
      loading,
      openForm,
      editingTicket,
      deleteDialog,
      cardStyles,
      handleCreateTicket,
      handleEditTicket,
      handleDeleteClick,
      handleDeleteConfirm,
      handleFormClose,
      handleFormSuccess,
      handleLogout, // ADD THIS TO RETURN
      hoverCard,
      resetCard,
      getStatusColor,
      getStatusLabel,
      getPriorityColor,
      formatDate
    }
  }
}
</script>

<style scoped>
.ticket-card {
  border-radius: 16px;
  transition: transform 0.2s ease;
  cursor: pointer;
  height: 100%;
}

.gap-2 {
  gap: 8px;
}

.text-right {
  text-align: right;
}

@media (max-width: 960px) {
  .text-right {
    text-align: left;
  }
}
</style>
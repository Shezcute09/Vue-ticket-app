<template>
  <div>
    <v-card>
      <v-card-title>
        {{ ticket ? 'Edit Ticket' : 'Create New Ticket' }}
      </v-card-title>

      <v-form @submit.prevent="handleSubmit">
        <v-card-text>
          <v-container class="pa-0">
            <!-- Title Field -->
            <v-text-field
              v-model="formData.title"
              label="Title"
              name="title"
              :error="!!errors.title"
              :error-messages="errors.title"
              required
              class="mb-4"
            />

            <!-- Description Field -->
            <v-textarea
              v-model="formData.description"
              label="Description"
              name="description"
              :error="!!errors.description"
              :error-messages="errors.description"
              :counter="1000"
              rows="4"
              class="mb-4"
            />

            <!-- Status Field -->
            <v-select
              v-model="formData.status"
              label="Status *"
              name="status"
              :items="statusOptions"
              :error="!!errors.status"
              :error-messages="errors.status"
              required
              class="mb-4"
            />

            <!-- Priority Field -->
            <v-select
              v-model="formData.priority"
              label="Priority"
              name="priority"
              :items="priorityOptions"
              class="mb-4"
            />

            <!-- Submit Error -->
            <v-alert
              v-if="errors.submit"
              type="error"
              density="compact"
              class="mt-2"
            >
              {{ errors.submit }}
            </v-alert>
          </v-container>
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn
            @click="handleClose"
            :disabled="loading"
            variant="text"
          >
            Cancel
          </v-btn>
          <v-btn
            type="submit"
            color="primary"
            :disabled="loading"
            :loading="loading"
            variant="flat"
          >
            {{ loading ? 'Saving...' : (ticket ? 'Update Ticket' : 'Create Ticket') }}
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </div>
</template>

<script>
import { ref, watch } from 'vue'
import { useTickets } from '../composables/useTickets'
import { useToast } from '../composables/useToast'

export default {
  name: 'TicketForm',
  props: {
    ticket: {
      type: Object,
      default: null
    }
  },
  emits: ['close', 'success'], // Declare emitted events
  setup(props, { emit }) {
    const { createTicket, updateTicket } = useTickets()
    const { showToast } = useToast()

    const formData = ref({
      title: '',
      description: '',
      status: 'open',
      priority: 'medium'
    })

    const errors = ref({})
    const loading = ref(false)

    const statusOptions = [
      { title: 'Open', value: 'open' },
      { title: 'In Progress', value: 'in_progress' },
      { title: 'Closed', value: 'closed' }
    ]

    const priorityOptions = [
      { title: 'Low', value: 'low' },
      { title: 'Medium', value: 'medium' },
      { title: 'High', value: 'high' }
    ]

    // Initialize form when editing
    watch(() => props.ticket, (newTicket) => {
      if (newTicket) {
        formData.value = {
          title: newTicket.title,
          description: newTicket.description,
          status: newTicket.status,
          priority: newTicket.priority
        }
      } else {
        formData.value = {
          title: '',
          description: '',
          status: 'open',
          priority: 'medium'
        }
      }
      errors.value = {}
    }, { immediate: true })

    const validateForm = () => {
      const newErrors = {}

      if (!formData.value.title.trim()) {
        newErrors.title = 'Title is required'
      }

      if (!formData.value.status) {
        newErrors.status = 'Status is required'
      } else if (!['open', 'in_progress', 'closed'].includes(formData.value.status)) {
        newErrors.status = 'Status must be one of: Open, In Progress, or Closed'
      }

      if (formData.value.description && formData.value.description.length > 1000) {
        newErrors.description = 'Description must be less than 1000 characters'
      }

      errors.value = newErrors
      return Object.keys(newErrors).length === 0
    }

    const handleClose = () => {
      emit('close')
    }

    const handleSubmit = async () => {
      if (!validateForm()) return

      loading.value = true

      try {
        if (props.ticket) {
          await updateTicket(props.ticket.id, formData.value)
          showToast('Ticket updated successfully', 'success')
        } else {
          await createTicket(formData.value)
          showToast('Ticket created successfully', 'success')
        }
        emit('success')
      } catch (error) {
        errors.value.submit = error.message
        showToast(error.message, 'error')
      } finally {
        loading.value = false
      }
    }

    return {
      formData,
      errors,
      loading,
      statusOptions,
      priorityOptions,
      handleClose,
      handleSubmit
    }
  }
}
</script>
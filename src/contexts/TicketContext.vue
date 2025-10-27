<template>
  <slot :tickets="tickets" :loading="loading" />
</template>

<script>
import { ref, onMounted, watch, provide, readonly } from 'vue'

export default {
  name: 'TicketContext',
  setup(props, { slots }) {
    const tickets = ref([])
    const loading = ref(true)

    // Load tickets from localStorage on component mount
    const loadTickets = () => {
      const storedTickets = localStorage.getItem('ticketapp_tickets')
      if (storedTickets) {
        tickets.value = JSON.parse(storedTickets)
      }
      loading.value = false
    }

    // Save tickets to localStorage whenever tickets change
    watch(tickets, (newTickets) => {
      localStorage.setItem('ticketapp_tickets', JSON.stringify(newTickets))
    }, { deep: true })

    // Create a new ticket
    const createTicket = (ticketData) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // Validation
            if (!ticketData.title?.trim()) {
              reject(new Error('Title is required'))
              return
            }

            if (!ticketData.status || !['open', 'in_progress', 'closed'].includes(ticketData.status)) {
              reject(new Error('Status must be one of: open, in_progress, or closed'))
              return
            }

            const newTicket = {
              id: Date.now(), // Simple ID generation
              title: ticketData.title.trim(),
              description: ticketData.description?.trim() || '',
              status: ticketData.status,
              priority: ticketData.priority || 'medium',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }

            tickets.value = [newTicket, ...tickets.value]
            resolve(newTicket)
          } catch (error) {
            reject(new Error('Failed to create ticket'))
          }
        }, 500) // Simulate API delay
      })
    }

    // Update an existing ticket
    const updateTicket = (id, ticketData) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            // Validation
            if (!ticketData.title?.trim()) {
              reject(new Error('Title is required'))
              return
            }

            if (!ticketData.status || !['open', 'in_progress', 'closed'].includes(ticketData.status)) {
              reject(new Error('Status must be one of: open, in_progress, or closed'))
              return
            }

            tickets.value = tickets.value.map(ticket => 
              ticket.id === id 
                ? { 
                    ...ticket, 
                    title: ticketData.title.trim(),
                    description: ticketData.description?.trim() || '',
                    status: ticketData.status,
                    priority: ticketData.priority || 'medium',
                    updatedAt: new Date().toISOString()
                  }
                : ticket
            )
            resolve()
          } catch (error) {
            reject(new Error('Failed to update ticket'))
          }
        }, 500)
      })
    }

    // Delete a ticket
    const deleteTicket = (id) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          try {
            tickets.value = tickets.value.filter(ticket => ticket.id !== id)
            resolve()
          } catch (error) {
            reject(new Error('Failed to delete ticket'))
          }
        }, 500)
      })
    }

    // Get ticket statistics for dashboard
    const getTicketStats = () => {
      const total = tickets.value.length
      const open = tickets.value.filter(ticket => ticket.status === 'open').length
      const inProgress = tickets.value.filter(ticket => ticket.status === 'in_progress').length
      const closed = tickets.value.filter(ticket => ticket.status === 'closed').length

      return { total, open, inProgress, closed }
    }

    // Load tickets on mount
    onMounted(() => {
      loadTickets()
    })

    // Provide ticket methods and state to child components
    const ticketMethods = {
      createTicket,
      updateTicket,
      deleteTicket,
      getTicketStats
    }

    provide('tickets', {
      tickets: readonly(tickets),
      loading: readonly(loading),
      ...ticketMethods
    })

    return {
      tickets,
      loading,
      ...ticketMethods
    }
  }
}
</script>
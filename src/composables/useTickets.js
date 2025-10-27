import { inject } from 'vue'

export const useTickets = () => {
  const ticketsContext = inject('tickets')
  
  if (!ticketsContext) {
    throw new Error('useTickets must be used within a TicketProvider')
  }
  
  return ticketsContext
}
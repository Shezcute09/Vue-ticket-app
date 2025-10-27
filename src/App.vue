<template>
  <v-app>
    <AuthContext>
      <TicketContext>
        <ToastContext>
          
            <router-view />
          
        </ToastContext>
      </TicketContext>
    </AuthContext>
  </v-app>
</template>

<script>
import AuthContext from './contexts/AuthContext.vue'
import TicketContext from './contexts/TicketContext.vue'
import ToastContext from './contexts/ToastContext.vue'

export default {
  name: 'App',
  components: {
    AuthContext,
    TicketContext,
    ToastContext
  }
}
</script>
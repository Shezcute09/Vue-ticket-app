<template>
  <div>
    <slot :showToast="showToast" />
    
    <!-- Vuetify Snackbar for toasts -->
    <v-snackbar
      v-model="toast.open"
      :timeout="4000"
      location="top right"
      :color="toastColor"
      @update:model-value="hideToast"
    >
      {{ toast.message }}

      <template #actions>
        <v-btn
          icon
          variant="text"
          @click="hideToast"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script>
import { ref, computed, provide } from 'vue'

export default {
  name: 'ToastProvider',
  setup(props, { slots }) {
    const toast = ref({
      open: false,
      message: '',
      severity: 'success' // 'success', 'error', 'warning', 'info'
    })

    // Compute color based on severity
    const toastColor = computed(() => {
      switch (toast.value.severity) {
        case 'error': return 'error'
        case 'warning': return 'warning'
        case 'info': return 'info'
        case 'success':
        default: return 'success'
      }
    })

    const showToast = (message, severity = 'success') => {
      toast.value = { open: true, message, severity }
    }

    const hideToast = () => {
      toast.value.open = false
    }

    // Provide toast function to child components
    provide('toast', {
      showToast
    })

    return {
      toast,
      toastColor,
      showToast,
      hideToast
    }
  }
}
</script>
import { inject } from 'vue'

export const useToast = () => {
  const toastContext = inject('toast')
  
  if (!toastContext) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  
  return toastContext
}
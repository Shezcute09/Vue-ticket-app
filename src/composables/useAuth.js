import { inject } from 'vue'

export const useAuth = () => {
  const auth = inject('auth')
  
  if (!auth) {
    throw new Error('useAuth must be used within an AuthContext')
  }
  
  return auth
}




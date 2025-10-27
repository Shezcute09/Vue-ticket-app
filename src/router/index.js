import { createRouter, createWebHistory } from 'vue-router'

// Pages
import LandingPage from '../pages/LandingPage.vue'
import Login from '../pages/Login.vue'
import Signup from '../pages/Signup.vue'
import Dashboard from '../pages/DashBoard.vue'
import TicketManagement from '../pages/TicketManagement.vue'

const routes = [
  {
    path: '/',
    name: 'LandingPage',
    component: LandingPage
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/auth/signup',
    name: 'Signup',
    component: Signup
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets',
    name: 'TicketManagement',
    component: TicketManagement,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// SIMPLE navigation guard without useAuth()
router.beforeEach((to, from, next) => {
  // Check if route requires authentication
  if (to.meta.requiresAuth) {
    // Check localStorage directly (bypass useAuth for now)
    const token = localStorage.getItem('ticketapp_session')
    const user = localStorage.getItem('ticketapp_user')
    
    if (token && user) {
      next() // User is authenticated
    } else {
      // Redirect to login with return URL
      next({
        path: '/auth/login',
        query: { redirect: to.fullPath }
      })
    }
  } else {
    next() // Route doesn't require auth
  }
})

export default router
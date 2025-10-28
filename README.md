# TicketFlow - Vue Version

A modern, responsive ticket management system built with Vue 3, Vuetify, and Vue Router. This project is a direct conversion from a React-based ticket management application to Vue 3, maintaining all the original functionality with Vue's composition API and Vuetify's Material Design components.

## 🚀 Features

- **User Authentication** - Secure login and registration with localStorage-based sessions
- **Ticket Management** - Create, read, update, and delete support tickets
- **Real-time Dashboard** - Visual statistics and ticket overview
- **Responsive Design** - Mobile-first design that works on all devices
- **Toast Notifications** - User feedback for all actions
- **Protected Routes** - Automatic redirect for unauthenticated users

## 🛠 Technology Stack

- **Vue 3** - Composition API with `<script setup>`
- **Vuetify 3** - Material Design component framework
- **Vue Router 4** - Client-side routing
- **LocalStorage** - Client-side data persistence
- **Material Design Icons** - Comprehensive icon library

## 📁 Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── LoadingSpinner.vue
│   ├── ProtectedRoute.vue
│   └── TicketForm.vue
├── contexts/           # Vue context providers (equivalent to React Context)
│   ├── AuthContext.vue
│   ├── TicketContext.vue
│   └── ToastContext.vue
├── composables/        # Vue composables (equivalent to React hooks)
│   ├── useAuth.js
│   ├── useTickets.js
│   └── useToast.js
├── pages/              # Route components
│   ├── Dashboard.vue
│   ├── LandingPage.vue
│   ├── Login.vue
│   ├── Signup.vue
│   └── TicketManagement.vue
├── router/             # Vue Router configuration
│   └── index.js
├── App.vue             # Root component
├── main.js             # Application entry point
└── style.css           # Global styles
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vue-ticket-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🔧 Key Features Explained

### Authentication System
- Uses localStorage for session management
- Automatic token validation on app start
- Protected routes with automatic redirect to login
- Secure password handling with client-side validation

### Ticket Management
- Create tickets with title, description, status, and priority
- Edit existing tickets with real-time validation
- Delete tickets with confirmation dialog
- View ticket statistics on dashboard

### Context Providers
- **AuthContext**: Manages user authentication state and methods
- **TicketContext**: Handles ticket CRUD operations and state
- **ToastContext**: Provides global notification system

### Composables
- **useAuth**: Access authentication methods and user state
- **useTickets**: Access ticket data and manipulation methods
- **useToast**: Show success/error notifications throughout the app

## 🎨 Design System

### Colors
- **Primary**: `#667eea` (Purple Blue)
- **Secondary**: `#764ba2` (Deep Purple)
- **Success**: `#4CAF50` (Green)

### Components
- Built with Vuetify 3 components
- Consistent Material Design patterns
- Fully responsive across all screen sizes

## 📱 Pages

### Landing Page (`/`)
- Hero section with gradient background and wave design
- Feature highlights with hover animations
- Call-to-action buttons for login/signup

### Authentication (`/auth/login`, `/auth/signup`)
- Form validation with real-time feedback
- Password confirmation matching
- Automatic redirect after successful authentication

### Dashboard (`/dashboard`)
- Ticket statistics cards (Total, Open, In Progress, Resolved)
- Quick navigation to ticket management
- User greeting and logout functionality

### Ticket Management (`/tickets`)
- Grid layout of all tickets
- Create, edit, and delete functionality
- Status and priority badges with color coding
- Responsive card design with hover effects

## 🔒 Route Protection

The application uses route guards to protect authenticated routes:

```javascript
// Automatic redirect to login if not authenticated
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('ticketapp_session')
    token ? next() : next('/auth/login')
  } else {
    next()
  }
})
```

## 🗃 Data Structure

### User Object
```javascript
{
  id: Number,
  email: String,
  name: String
}
```

### Ticket Object
```javascript
{
  id: Number,
  title: String,
  description: String,
  status: 'open' | 'in_progress' | 'closed',
  priority: 'low' | 'medium' | 'high',
  createdAt: ISOString,
  updatedAt: ISOString
}
```

## 🎯 Conversion Notes

This project was converted from a React codebase with the following key changes:

- **React Context** → **Vue Provide/Inject**
- **React Hooks** → **Vue Composables**
- **JSX** → **Vue Single File Components**
- **Material-UI** → **Vuetify**
- **React Router** → **Vue Router**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Chiemezie Okechukwu** - Initial work

## 🙏 Acknowledgments

- Vuetify team for the excellent component library
- Vue.js team for the amazing framework
- Material Design for the design system


<template>
  <div class="landing-page">
    <!-- Hero Section with Wavy Background -->
    <div class="hero-section">
      <!-- Wavy Background -->
      <div class="wave-container">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          class="wave-svg"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="#ffffff"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="#ffffff"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="#ffffff"
          ></path>
        </svg>
      </div>

      <!-- Decorative Circle -->
      <div class="decorative-circle"></div>

      <v-container class="hero-content" max-width="1200">
        <div class="text-center mx-auto">
          <h1 class="text-h2 font-weight-bold mb-6">TicketFlow</h1>
          <p class="text-h5 mb-8 opacity-90 line-height-1-6">
            Streamline your support ticket management with our powerful,
            intuitive platform. Resolve issues faster and keep your customers
            happy.
          </p>
          <div class="button-group">
            <v-btn
              color="secondary"
              size="large"
              :to="{ name: 'Login' }"
              class="px-8 py-4"
            >
              Login
            </v-btn>
            <v-btn
              variant="outlined"
              color="black"
              size="large"
              :to="{ name: 'Signup' }"
              class="px-8 py-4 outlined-btn"
            >
              Get Started
            </v-btn>
          </div>
        </div>
      </v-container>
    </div>

    <!-- Features Section -->
    <v-container class="features-section" max-width="1200">
      <h2 class="text-h3 text-center mb-12">Why Choose TicketFlow?</h2>

      <v-row class="justify-center">
        <!-- Feature Box 1 -->
        <v-col cols="12" md="4" class="d-flex justify-center">
          <v-card
            class="feature-card"
            elevation="4"
            @mouseenter="hoverCard(0)"
            @mouseleave="resetCard(0)"
            :style="cardStyles[0]"
          >
            <v-card-text class="text-center pa-6">
              <div class="icon-circle primary mb-6">
                <span class="text-h6">🚀</span>
              </div>
              <h3 class="text-h5 mb-3">Fast & Efficient</h3>
              <p class="text-body-1 text-medium-emphasis">
                Manage tickets quickly with our streamlined interface designed
                for maximum productivity.
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Feature Box 2 -->
        <v-col cols="12" md="4" class="d-flex justify-center">
          <v-card
            class="feature-card"
            elevation="4"
            @mouseenter="hoverCard(1)"
            @mouseleave="resetCard(1)"
            :style="cardStyles[1]"
          >
            <v-card-text class="text-center pa-6">
              <div class="icon-circle secondary mb-6">
                <span class="text-h6">🔒</span>
              </div>
              <h3 class="text-h5 mb-3">Secure & Reliable</h3>
              <p class="text-body-1 text-medium-emphasis">
                Your data is protected with enterprise-grade security and
                reliable backup systems.
              </p>
            </v-card-text>
          </v-card>
        </v-col>

        <!-- Feature Box 3 -->
        <v-col cols="12" md="4" class="d-flex justify-center">
          <v-card
            class="feature-card"
            elevation="4"
            @mouseenter="hoverCard(2)"
            @mouseleave="resetCard(2)"
            :style="cardStyles[2]"
          >
            <v-card-text class="text-center pa-6">
              <div class="icon-circle success mb-6">
                <span class="text-h6">📊</span>
              </div>
              <h3 class="text-h5 mb-3">Smart Analytics</h3>
              <p class="text-body-1 text-medium-emphasis">
                Get insights with detailed analytics and reporting to improve
                your support process.
              </p>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Footer -->
    <v-footer class="landing-footer">
      <v-container max-width="1200" class="text-center">
        <span class="text-body-2 text-medium-emphasis">
          © 2024 TicketFlow. All rights reserved. | Built with Vue 3 & Vuetify
        </span>
      </v-container>
    </v-footer>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  name: 'LandingPage',
  setup() {
    const cardStyles = ref([
      { transform: 'translateY(0px)' },
      { transform: 'translateY(0px)' },
      { transform: 'translateY(0px)' }
    ])

    const hoverCard = (index) => {
      cardStyles.value[index] = { transform: 'translateY(-4px)' }
    }

    const resetCard = (index) => {
      cardStyles.value[index] = { transform: 'translateY(0px)' }
    }

    return {
      cardStyles,
      hoverCard,
      resetCard
    }
  }
}
</script>

<style scoped>
.landing-page {
  min-height: 100vh;
  background-color: rgb(var(--v-theme-background));
}

.hero-section {
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 80vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.wave-container {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 30%;
}

.wave-svg {
  width: 100%;
  height: 100%;
  display: block;
  transform: scaleX(1.5);
}

.decorative-circle {
  position: absolute;
  top: 20%;
  right: 10%;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
}

.hero-content {
  position: relative;
  z-index: 2;
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.text-center {
  text-align: center;
  color: white;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.line-height-1-6 {
  line-height: 1.6;
}

.opacity-90 {
  opacity: 0.9;
}

.button-group {
  margin-top: 2rem;
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.outlined-btn {
  border: 2px solid white;
}

.outlined-btn:hover {
  border: 2px solid white;
}

.features-section {
  padding-top: 4rem;
  padding-bottom: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feature-card {
  width: 100%;
  max-width: 350px;
  border-radius: 16px;
  transition: transform 0.2s ease;
  cursor: pointer;
}

.icon-circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  color: white;
}

.icon-circle.primary {
  background-color: rgb(var(--v-theme-primary-light));
}

.icon-circle.secondary {
  background-color: rgb(var(--v-theme-secondary-light));
}

.icon-circle.success {
  background-color: rgb(var(--v-theme-success-light));
}

.landing-footer {
  background-color: rgb(var(--v-theme-grey-100));
  padding-top: 2rem;
  padding-bottom: 2rem;
  margin-top: 4rem;
  border-top: 1px solid rgb(var(--v-theme-grey-200));
}

/* Responsive adjustments */
@media (max-width: 960px) {
  .hero-content .text-h2 {
    font-size: 2.5rem;
  }
  
  .hero-content .text-h5 {
    font-size: 1.25rem;
  }
  
  .button-group {
    flex-direction: column;
    align-items: center;
  }
  
  .button-group .v-btn {
    width: 100%;
    max-width: 200px;
  }
}
</style>
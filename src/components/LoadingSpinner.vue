<template>
  <v-container 
    class="d-flex flex-column align-center justify-center"
    style="min-height: 200px"
  >
    <v-progress-circular
      indeterminate
      color="primary"
      class="mb-4"
    />
    <v-card-text class="text--secondary text-center">
      {{ message }}
    </v-card-text>
  </v-container>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    message: {
      type: String,
      default: 'Loading...'
    }
  }
}
</script>
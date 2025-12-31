<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-primary-600 mb-4">404</h1>
      <h2 class="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h2>
      <p class="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <router-link to="/" class="btn btn-primary">
          Go Back Home
        </router-link>
        <router-link to="/login" class="btn btn-secondary">
          Sign In
        </router-link>
        <router-link to="/register" class="btn btn-secondary">
          Register
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// 404 Not Found page
</script>


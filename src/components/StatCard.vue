<template>
  <div class="card">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-medium text-gray-600">{{ title }}</h3>
      <div class="text-2xl">
        <span v-if="icon === 'users'">👥</span>
        <span v-else-if="icon === 'revenue'">💰</span>
        <span v-else-if="icon === 'orders'">📦</span>
        <span v-else-if="icon === 'growth'">📈</span>
      </div>
    </div>
    <div class="flex items-baseline justify-between">
      <p class="text-3xl font-bold text-gray-900">{{ value }}</p>
      <span
        :class="[
          'text-sm font-medium',
          trend === 'up' ? 'text-green-600' : 'text-red-600'
        ]"
      >
        {{ change }}
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: String,
  change: String,
  trend: String,
  icon: String
})
</script>


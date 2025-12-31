<template>
  <div class="flex items-start space-x-3">
    <div class="flex-shrink-0">
      <div
        :class="[
          'w-10 h-10 rounded-full flex items-center justify-center',
          activity.type === 'user' ? 'bg-blue-100' :
          activity.type === 'order' ? 'bg-green-100' :
          activity.type === 'payment' ? 'bg-yellow-100' :
          'bg-gray-100'
        ]"
      >
        <span class="text-lg">
          <span v-if="activity.type === 'user'">👤</span>
          <span v-else-if="activity.type === 'order'">📦</span>
          <span v-else-if="activity.type === 'payment'">💳</span>
          <span v-else>🔔</span>
        </span>
      </div>
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-sm text-gray-900">{{ activity.message }}</p>
      <p class="text-xs text-gray-500">{{ activity.time }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  activity: Object
})
</script>


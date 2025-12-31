<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p class="text-gray-600">Welcome back, {{ authStore.user?.name || 'User' }}!</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Total Users"
        value="1,234"
        change="+12.5%"
        trend="up"
        icon="users"
      />
      <StatCard
        title="Revenue"
        value="$45,231"
        change="+8.2%"
        trend="up"
        icon="revenue"
      />
      <StatCard
        title="Orders"
        value="892"
        change="-3.1%"
        trend="down"
        icon="orders"
      />
      <StatCard
        title="Growth"
        value="24.5%"
        change="+2.4%"
        trend="up"
        icon="growth"
      />
    </div>

    <!-- Charts and Tables -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div class="space-y-4">
          <ActivityItem
            v-for="activity in recentActivities"
            :key="activity.id"
            :activity="activity"
          />
        </div>
      </div>

      <div class="card">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div class="grid grid-cols-2 gap-4">
          <button class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center">
            <div class="text-2xl mb-2">📊</div>
            <div class="text-sm font-medium text-gray-700">View Reports</div>
          </button>
          <button class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center">
            <div class="text-2xl mb-2">👥</div>
            <div class="text-sm font-medium text-gray-700">Manage Users</div>
          </button>
          <button class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center">
            <div class="text-2xl mb-2">⚙️</div>
            <div class="text-sm font-medium text-gray-700">Settings</div>
          </button>
          <button class="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-center">
            <div class="text-2xl mb-2">📈</div>
            <div class="text-sm font-medium text-gray-700">Analytics</div>
          </button>
        </div>
      </div>
    </div>

    <!-- Data Table -->
    <div class="card">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">Recent Transactions</h2>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="transaction in transactions" :key="transaction.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                #{{ transaction.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ transaction.customer }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ${{ transaction.amount.toLocaleString() }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    transaction.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    transaction.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  ]"
                >
                  {{ transaction.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ transaction.date }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import StatCard from '@/components/StatCard.vue'
import ActivityItem from '@/components/ActivityItem.vue'

const authStore = useAuthStore()

const recentActivities = ref([
  { id: 1, type: 'user', message: 'New user registered', time: '2 minutes ago' },
  { id: 2, type: 'order', message: 'Order #1234 completed', time: '15 minutes ago' },
  { id: 3, type: 'payment', message: 'Payment received', time: '1 hour ago' },
  { id: 4, type: 'update', message: 'System update completed', time: '2 hours ago' }
])

const transactions = ref([
  { id: 1234, customer: 'John Doe', amount: 1250, status: 'Completed', date: '2024-01-15' },
  { id: 1235, customer: 'Jane Smith', amount: 890, status: 'Pending', date: '2024-01-15' },
  { id: 1236, customer: 'Bob Johnson', amount: 2100, status: 'Completed', date: '2024-01-14' },
  { id: 1237, customer: 'Alice Brown', amount: 450, status: 'Failed', date: '2024-01-14' },
  { id: 1238, customer: 'Charlie Wilson', amount: 3200, status: 'Completed', date: '2024-01-13' }
])
</script>


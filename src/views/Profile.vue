<template>
  <div>
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
      <p class="text-gray-600">Manage your account information</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Profile Info -->
      <div class="lg:col-span-2">
        <div class="card">
          <h2 class="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
          
          <form @submit.prevent="handleUpdateProfile" class="space-y-6">
            <div v-if="updateSuccess" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              Profile updated successfully!
            </div>
            <div v-if="updateError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {{ updateError }}
            </div>

            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                class="input"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                class="input"
              />
            </div>

            <div>
              <label for="bio" class="block text-sm font-medium text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                id="bio"
                v-model="form.bio"
                rows="4"
                class="input"
                placeholder="Tell us about yourself..."
              ></textarea>
            </div>

            <div class="flex justify-end">
              <button
                type="submit"
                :disabled="updating"
                class="btn btn-primary"
              >
                <span v-if="updating">Updating...</span>
                <span v-else>Update Profile</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Profile Sidebar -->
      <div class="space-y-6">
        <div class="card text-center">
          <div class="w-24 h-24 rounded-full bg-primary-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
            {{ userInitials }}
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-1">
            {{ authStore.user?.name || 'User' }}
          </h3>
          <p class="text-sm text-gray-600 mb-4">{{ authStore.user?.email }}</p>
          <span class="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800">
            {{ authStore.user?.role || 'User' }}
          </span>
        </div>

        <div class="card">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Account Stats</h3>
          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="text-sm text-gray-600">Member since</span>
              <span class="text-sm font-medium text-gray-900">Jan 2024</span>
            </div>
            <div class="flex justify-between">
              <span class="text-sm text-gray-600">Last login</span>
              <span class="text-sm font-medium text-gray-900">Today</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import authService from '@/services/authService'

const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  bio: ''
})

const updating = ref(false)
const updateSuccess = ref(false)
const updateError = ref(null)

const userInitials = computed(() => {
  const name = authStore.user?.name || 'User'
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})

onMounted(() => {
  if (authStore.user) {
    form.value = {
      name: authStore.user.name || '',
      email: authStore.user.email || '',
      bio: authStore.user.bio || ''
    }
  }
})

const handleUpdateProfile = async () => {
  updating.value = true
  updateSuccess.value = false
  updateError.value = null

  try {
    const updatedUser = await authService.updateProfile(form.value)
    authStore.updateUser(updatedUser)
    updateSuccess.value = true
    setTimeout(() => {
      updateSuccess.value = false
    }, 3000)
  } catch (err) {
    updateError.value = err.message || 'Failed to update profile'
  } finally {
    updating.value = false
  }
}
</script>


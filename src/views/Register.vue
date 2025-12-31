<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-primary-700 px-4 py-12">
    <div class="max-w-md w-full">
      <div class="card">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p class="text-gray-600">Sign up to get started</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-6">
          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {{ error }}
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
              placeholder="John Doe"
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
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              minlength="6"
              class="input"
              placeholder="••••••••"
            />
            <p class="mt-1 text-xs text-gray-500">Must be at least 6 characters</p>
          </div>

          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              v-model="form.confirmPassword"
              type="password"
              required
              class="input"
              placeholder="••••••••"
            />
            <p v-if="form.password && form.confirmPassword && form.password !== form.confirmPassword" 
               class="mt-1 text-xs text-red-600">
              Passwords do not match
            </p>
          </div>

          <div class="flex items-center">
            <input 
              type="checkbox" 
              v-model="form.acceptTerms" 
              required
              class="rounded border-gray-300 text-primary-600 focus:ring-primary-500" 
            />
            <label class="ml-2 text-sm text-gray-600">
              I agree to the 
              <a href="#" class="text-primary-600 hover:text-primary-700">Terms and Conditions</a>
            </label>
          </div>

          <button
            type="submit"
            :disabled="loading || form.password !== form.confirmPassword"
            class="btn btn-primary w-full"
          >
            <span v-if="loading">Creating account...</span>
            <span v-else>Create Account</span>
          </button>
        </form>

        <div class="mt-6">
          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">Or</span>
            </div>
          </div>

          <div class="mt-6">
            <router-link
              to="/login"
              class="btn btn-secondary w-full text-center block"
            >
              Sign In to Existing Account
            </router-link>
          </div>

          <div class="mt-4 text-center">
            <p class="text-sm text-gray-600">
              Need help?
              <a href="#" class="text-primary-600 hover:text-primary-700 font-medium">
                Contact Support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const error = computed(() => authStore.error)
const loading = computed(() => authStore.loading)

const handleRegister = async () => {
  if (form.value.password !== form.value.confirmPassword) {
    return
  }

  const result = await authStore.register({
    name: form.value.name,
    email: form.value.email,
    password: form.value.password
  })

  if (result.success) {
    router.push('/')
  }
}
</script>


<template>
  <div class="min-h-screen relative overflow-hidden bg-[#0f172a] text-gray-100 font-sans">
    
    <!-- Liquid Background Animation -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>

    <!-- Mobile menu button -->
    <div class="lg:hidden fixed top-0 left-0 right-0 z-50 glass-header px-4 py-3 flex items-center justify-between">
      <h1 class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">VueDash</h1>
      <button
        @click="mobileMenuOpen = !mobileMenuOpen"
        class="p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <div class="flex relative z-10 h-screen overflow-hidden">
      <!-- Sidebar -->
      <aside
        :class="[
          'fixed lg:static inset-y-0 left-0 z-40 w-72 glass-sidebar transform transition-transform duration-300 ease-in-out lg:translate-x-0',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        ]"
      >
        <div class="h-full flex flex-col">
          <!-- Logo -->
          <div class="h-24 flex items-center px-8 border-b border-white/10">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span class="text-xl font-bold text-white">V</span>
              </div>
              <h1 class="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
                VueDash
              </h1>
            </div>
          </div>

          <!-- Navigation -->
          <nav class="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar">
            <p class="px-4 text-xs font-semibold text-blue-200/40 uppercase tracking-wider mb-4">Menu</p>
            <router-link
              v-for="item in navigation"
              :key="item.name"
              :to="item.to"
              @click="mobileMenuOpen = false"
              class="flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden"
              :class="{ 
                'bg-blue-600/20 text-white shadow-lg shadow-blue-500/10 border border-blue-500/30': $route.path === item.to,
                'text-blue-100/70 hover:bg-white/5 hover:text-white': $route.path !== item.to
              }"
            >
              <!-- Active Indicator (Liquid feel) -->
              <div v-if="$route.path === item.to" class="absolute left-0 top-0 bottom-0 w-1 bg-blue-400 rounded-r-full shadow-[0_0_10px_rgba(96,165,250,0.6)]"></div>
              
              <component 
                :is="item.icon" 
                class="w-5 h-5 mr-3 transition-transform duration-200 group-hover:scale-110"
                :class="$route.path === item.to ? 'text-cyan-300' : 'text-blue-300/60 group-hover:text-cyan-200'" 
              />
              <span class="font-medium tracking-wide">{{ item.label }}</span>
            </router-link>
          </nav>

          <!-- User profile -->
          <div class="p-4 mx-4 mb-4 rounded-2xl glass-card border border-white/5">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 rounded-full border-2 border-white/20 p-0.5">
                <div class="w-full h-full rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-inner">
                  {{ userInitials }}
                </div>
              </div>
              <div class="ml-3 flex-1 min-w-0">
                <p class="text-sm font-bold text-white truncate">{{ authStore.user?.name || 'User' }}</p>
                <p class="text-xs text-blue-200/60 truncate">{{ authStore.user?.email }}</p>
              </div>
            </div>
            <button
              @click="handleLogout"
              class="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-blue-200 hover:text-white transition-all border border-white/5 hover:border-white/20 flex items-center justify-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      <!-- Overlay for mobile -->
      <div
        v-if="mobileMenuOpen"
        @click="mobileMenuOpen = false"
        class="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
      ></div>

      <!-- Main content -->
      <main class="flex-1 lg:ml-0 overflow-y-auto relative custom-scrollbar">
        <!-- Top spacer for mobile -->
        <div class="h-16 lg:hidden"></div>
        
        <div class="p-6 lg:p-10 max-w-7xl mx-auto">
          <!-- Glass container for router view to ensure readability on dark bg -->
          <div class="glass-panel p-6 lg:p-8 rounded-3xl min-h-[calc(100vh-5rem)]">
            <router-view />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const mobileMenuOpen = ref(false)

const userInitials = computed(() => {
  const name = authStore.user?.name || 'User'
  return name.slice(0, 2).toUpperCase()
})

/* Icons using simple SVGs */
const DashboardIcon = { template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>' }
const ProfileIcon = { template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>' }
const SettingsIcon = { template: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>' }

const navigation = [
  { name: 'Dashboard', label: 'Dashboard', to: '/', icon: DashboardIcon },
  { name: 'Profile', label: 'Profile', to: '/profile', icon: ProfileIcon },
  { name: 'Settings', label: 'Settings', to: '/settings', icon: SettingsIcon }
]

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
/* Glassmorphism Styles */
.glass-sidebar {
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 10px 0 30px rgba(0, 0, 0, 0.2);
}

.glass-header {
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
}

.glass-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(5px);
}

/* Custom Scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Ambient Background Blobs (Liquid) */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.5;
  animation: moveBlob 20s infinite alternate;
}

.blob-1 {
  width: 500px;
  height: 500px;
  background: #4f46e5;
  top: -100px;
  left: -100px;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: #06b6d4;
  bottom: -50px;
  right: -50px;
  animation-delay: -5s;
}

.blob-3 {
  width: 300px;
  height: 300px;
  background: #d946ef;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -10s;
  opacity: 0.3;
}

@keyframes moveBlob {
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
  100% { transform: translate(0, 0) scale(1); }
}
</style>


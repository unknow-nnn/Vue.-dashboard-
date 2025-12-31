
<template>
  <div class="relative min-h-screen w-full overflow-hidden bg-[#0f172a] flex items-center justify-center">
    <!-- Liquid Background Animations -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
      <div class="blob blob-4"></div>
    </div>

    <!-- Glass Container -->
    <div class="relative z-10 p-8 md:p-12 w-full max-w-4xl mx-4">
      <div class="glass-card text-center text-white backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-2xl animate-fade-in-up">
        
        <!-- Header Section -->
        <div class="mb-10 animate-float">
          <h1 class="text-6xl md:text-7xl font-bold mb-4 tracking-tight bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
            VueDash
          </h1>
          <p class="text-xl md:text-2xl text-blue-100/80 font-light tracking-wide">
            Experience the Future of Data
          </p>
        </div>

        <!-- Content Section -->
        <p class="text-lg text-blue-50/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          A powerful, responsive, and beautifully secure dashboard solution designed for modern web applications. 
          Step into a seamless workflow with our liquid glass interface.
        </p>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <router-link
            to="/login"
            class="group relative px-8 py-4 rounded-full overflow-hidden glass-button transition-all duration-300 hover:scale-105"
          >
            <div class="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <span class="relative z-10 font-semibold text-lg tracking-wide">Sign In</span>
          </router-link>

          <router-link
            to="/register"
            class="group relative px-8 py-4 rounded-full overflow-hidden glass-button-outline transition-all duration-300 hover:scale-105"
          >
            <span class="relative z-10 font-semibold text-lg tracking-wide">Get Started</span>
          </router-link>
        </div>

        <!-- Feature Grid -->
        <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="glass-feature p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2">
            <div class="text-4xl mb-3">�️</div>
            <h3 class="text-lg font-semibold mb-1 text-blue-100">Secure</h3>
            <p class="text-sm text-blue-200/60">JWT Token Auth</p>
          </div>
          <div class="glass-feature p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2">
            <div class="text-4xl mb-3">⚡</div>
            <h3 class="text-lg font-semibold mb-1 text-blue-100">Fast</h3>
            <p class="text-sm text-blue-200/60">Vite Powered</p>
          </div>
          <div class="glass-feature p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2">
            <div class="text-4xl mb-3">🌟</div>
            <h3 class="text-lg font-semibold mb-1 text-blue-100">Modern</h3>
            <p class="text-sm text-blue-200/60">Glass UI</p>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
// Welcome/Landing page logic
</script>

<style scoped>
/* Glassmorphism Utilities */
.glass-card {
  background: rgba(255, 255, 255, 0.03);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.glass-button {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 15px rgba(0, 198, 255, 0.2);
}

.glass-button-outline {
  background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.glass-button-outline:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.4);
}

.glass-feature {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(5px);
}

.glass-feature:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.15);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 1s ease-out forwards;
}

/* Liquid Blobs */
.blob {
  position: absolute;
  filter: blur(80px);
  opacity: 0.6;
  animation: move 25s infinite alternate;
  border-radius: 50%;
}

.blob-1 {
  top: -10%;
  left: -10%;
  width: 500px;
  height: 500px;
  background: #7c3aed; /* Violet */
  animation-delay: -5s;
}

.blob-2 {
  bottom: -10%;
  right: -10%;
  width: 600px;
  height: 600px;
  background: #2563eb; /* Blue */
  animation-delay: -10s;
}

.blob-3 {
  top: 40%;
  left: 40%;
  width: 400px;
  height: 400px;
  background: #06b6d4; /* Cyan */
  animation-delay: -2s;
  animation-duration: 35s;
}

.blob-4 {
  bottom: 20%;
  left: 10%;
  width: 300px;
  height: 300px;
  background: #ec4899; /* Pink */
  animation-delay: -8s;
}

@keyframes move {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(50px, -50px) scale(1.1);
  }
}
</style>



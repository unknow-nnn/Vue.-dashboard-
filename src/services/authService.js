import axios from 'axios'

// For demo purposes, we'll use a mock API
// In production, replace this with your actual API endpoint
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

const authService = {
  async login(credentials) {
    // Mock implementation - replace with actual API call
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Mock validation
    if (credentials.email === 'demo@example.com' && credentials.password === 'password') {
      return {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: 1,
          email: credentials.email,
          name: 'Demo User',
          role: 'admin'
        }
      }
    }
    
    // For demo, accept any email/password combination
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: Math.floor(Math.random() * 1000),
        email: credentials.email,
        name: credentials.email.split('@')[0],
        role: 'user'
      }
    }
    
    // Uncomment for real API:
    // const response = await api.post('/auth/login', credentials)
    // return response.data
  },

  async register(userData) {
    // Mock implementation - replace with actual API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: Math.floor(Math.random() * 1000),
        email: userData.email,
        name: userData.name,
        role: 'user'
      }
    }
    
    // Uncomment for real API:
    // const response = await api.post('/auth/register', userData)
    // return response.data
  },

  async getCurrentUser() {
    // Mock implementation
    const token = localStorage.getItem('token')
    if (!token) {
      throw new Error('No token found')
    }
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return {
      id: 1,
      email: 'demo@example.com',
      name: 'Demo User',
      role: 'admin'
    }
    
    // Uncomment for real API:
    // const response = await api.get('/auth/me')
    // return response.data
  },

  async updateProfile(userData) {
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      ...userData,
      id: 1
    }
    
    // Uncomment for real API:
    // const response = await api.put('/auth/profile', userData)
    // return response.data
  }
}

export default authService


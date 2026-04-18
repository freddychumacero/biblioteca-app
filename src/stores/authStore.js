import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authService from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

  const isAuthenticated = computed(() => !!token.value)

  async function login(email, password) {
    const data = await authService.login(email, password)
    token.value = data.accessToken
    user.value = { email: data.user.email, id: data.user.id }
    localStorage.setItem('token', data.accessToken)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  async function register(email, password) {
    const data = await authService.register(email, password)
    token.value = data.accessToken
    user.value = { email: data.user.email, id: data.user.id }
    localStorage.setItem('token', data.accessToken)
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return { token, user, isAuthenticated, login, register, logout }
})

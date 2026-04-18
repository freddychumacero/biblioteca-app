import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

const authService = {
  async login(email, password) {
    const response = await axios.post(`${API_URL}/login`, { email, password })
    return response.data
  },

  async register(email, password) {
    const response = await axios.post(`${API_URL}/register`, { email, password })
    return response.data
  }
}

export default authService

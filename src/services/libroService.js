import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

function getHeaders() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const libroService = {
  async getAll() {
    const response = await axios.get(`${API_URL}/libros`, { headers: getHeaders() })
    return response.data
  },

  async getById(id) {
    const response = await axios.get(`${API_URL}/libros/${id}`, { headers: getHeaders() })
    return response.data
  },

  async create(libro) {
    const response = await axios.post(`${API_URL}/libros`, libro, { headers: getHeaders() })
    return response.data
  },

  async update(id, libro) {
    const response = await axios.put(`${API_URL}/libros/${id}`, libro, { headers: getHeaders() })
    return response.data
  },

  async delete(id) {
    await axios.delete(`${API_URL}/libros/${id}`, { headers: getHeaders() })
  }
}

export default libroService

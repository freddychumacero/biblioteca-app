import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

function getHeaders() {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const categoriaService = {
  async getAll() {
    const response = await axios.get(`${API_URL}/categorias`, { headers: getHeaders() })
    return response.data
  },

  async getById(id) {
    const response = await axios.get(`${API_URL}/categorias/${id}`, { headers: getHeaders() })
    return response.data
  },

  async create(categoria) {
    const response = await axios.post(`${API_URL}/categorias`, categoria, { headers: getHeaders() })
    return response.data
  },

  async update(id, categoria) {
    const response = await axios.put(`${API_URL}/categorias/${id}`, categoria, { headers: getHeaders() })
    return response.data
  },

  async delete(id) {
    await axios.delete(`${API_URL}/categorias/${id}`, { headers: getHeaders() })
  }
}

export default categoriaService

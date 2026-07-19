import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

// ─── Request Interceptor ────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ─── Response Interceptor ───────────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

// ─── API Methods ────────────────────────────────────
export const contactAPI = {
  send: (data) => api.post('/contacts', data),
}

export const servicesAPI = {
  getAll: () => api.get('/services'),
}

export const projectsAPI = {
  getAll: () => api.get('/projects'),
}

export const teamAPI = {
  getAll: () => api.get('/team'),
}

export default api

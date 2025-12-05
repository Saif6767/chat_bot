import axios from 'axios'

// Use VITE_API_URL if provided, otherwise default to local backend.
const base = (import.meta.env?.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '')

export const apiClient = axios.create({
  baseURL: `${base}/api`,
})

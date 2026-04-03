import axios from 'axios'
import type { Product } from '../types/product'
import { useProductsStore } from '../stores/products'

const BASE_URL = 'https://fakestoreapi.com'

const api = axios.create({
  baseURL: BASE_URL,
})

// Request interceptor
api.interceptors.request.use((config) => {
  const productsStore = useProductsStore()
  productsStore.setLoading(true)
  return config
}, (error) => {
  const productsStore = useProductsStore()
  productsStore.setLoading(false)
  return Promise.reject(error)
})

// Response interceptor
api.interceptors.response.use((response) => {
  const productsStore = useProductsStore()
  productsStore.setLoading(false)
  return response
}, (error) => {
  const productsStore = useProductsStore()
  productsStore.setLoading(false)
  productsStore.error = error.message || 'An error occurred'
  return Promise.reject(error)
})

export const productService = {
  getAll: () => api.get<Product[]>('/products'),
  getByCategory: (cat: string) => 
    api.get<Product[]>(`/products/category/${cat}`),
  getCategories: () => 
    api.get<string[]>('/products/categories'),
}

export default api

import { defineStore } from 'pinia'
import type { Product, CartItem } from '../types/product'

export const useCartStore = defineStore('cart', {
  state: () => {
    const savedCart = localStorage.getItem('storevue_cart')
    return {
      items: (savedCart ? JSON.parse(savedCart) : []) as CartItem[],
      isOpen: false,
    }
  },

  getters: {
    totalItems(state): number {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },

    subtotal(state): number {
      return state.items.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    },

    tax(): number {
      return this.subtotal * 0.1
    },

    total(): number {
      return this.subtotal + this.tax
    },

    isEmpty(state): boolean {
      return state.items.length === 0
    }
  },

  actions: {
    addToCart(product: Product) {
      const existingItem = this.items.find(item => item.product.id === product.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        this.items.push({ product, quantity: 1 })
      }
      this.saveToLocalStorage()
      this.openCart()
    },

    removeFromCart(productId: number) {
      this.items = this.items.filter(item => item.product.id !== productId)
      this.saveToLocalStorage()
    },

    incrementQty(productId: number) {
      const item = this.items.find(item => item.product.id === productId)
      if (item) {
        item.quantity++
        this.saveToLocalStorage()
      }
    },

    decrementQty(productId: number) {
      const item = this.items.find(item => item.product.id === productId)
      if (item) {
        if (item.quantity > 1) {
          item.quantity--
          this.saveToLocalStorage()
        } else {
          this.removeFromCart(productId)
        }
      }
    },

    openCart() {
      this.isOpen = true
    },

    closeCart() {
      this.isOpen = false
    },

    clearCart() {
      this.items = []
      this.saveToLocalStorage()
    },

    saveToLocalStorage() {
      localStorage.setItem('storevue_cart', JSON.stringify(this.items))
    }
  }
})

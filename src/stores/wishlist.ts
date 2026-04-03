import { defineStore } from 'pinia'
import type { Product } from '../types/product'

export const useWishlistStore = defineStore('wishlist', {
  state: () => {
    const savedWishlist = localStorage.getItem('storevue_wishlist')
    return {
      items: (savedWishlist ? JSON.parse(savedWishlist) : []) as Product[],
    }
  },

  getters: {
    totalItems(state): number {
      return state.items.length
    },

    isWishlisted(state) {
      return (productId: number) => state.items.some(p => p.id === productId)
    }
  },

  actions: {
    toggleWishlist(product: Product) {
      const index = this.items.findIndex(p => p.id === product.id)
      if (index !== -1) {
        this.items.splice(index, 1)
      } else {
        this.items.push(product)
      }
      this.saveToLocalStorage()
    },

    saveToLocalStorage() {
      localStorage.setItem('storevue_wishlist', JSON.stringify(this.items))
    }
  }
})

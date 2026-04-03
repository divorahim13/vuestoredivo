<script setup lang="ts">
import { Star, ShoppingBag, Heart } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import { useProductsStore } from '../../stores/products'
import type { Product } from '../../types/product'

const props = defineProps<{
  product: Product
}>()

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
const productsStore = useProductsStore()

const addToCart = () => {
  cartStore.addToCart(props.product)
}

const toggleWishlist = () => {
  wishlistStore.toggleWishlist(props.product)
}
</script>

<template>
  <!-- Grid Mode -->
  <div v-if="productsStore.filters.viewMode === 'grid'" class="group relative flex flex-col w-full h-full">
    <!-- Image Area -->
    <div class="relative aspect-[2/3] overflow-hidden bg-[#F9F9F9] rounded-[12px]">
      <img 
        :src="product.image" 
        :alt="product.title"
        class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
      
      <!-- Badges -->
      <div class="absolute top-2 left-2 flex flex-col gap-2 pointer-events-none z-10">
        <span class="bg-primary/90 backdrop-blur-sm text-white text-[7px] font-black px-2 py-0.5 uppercase tracking-[0.1em] rounded-[1px]">
          New Arrival
        </span>
      </div>

      <!-- Wishlist Action -->
      <button 
        @click="toggleWishlist"
        class="absolute top-2 right-2 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white active:scale-90 z-10"
      >
        <Heart 
          class="h-3.5 w-3.5 transition-colors"
          :class="wishlistStore.isWishlisted(product.id) ? 'fill-red-500 text-red-500' : 'text-dark'"
        />
      </button>

      <!-- Quick Add Overlay (Subtle) -->
      <div class="absolute bottom-0 left-0 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button 
          @click="addToCart"
          class="w-full h-10 bg-white/90 backdrop-blur-md text-dark text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all transform translate-y-2 group-hover:translate-y-0"
        >
          <ShoppingBag class="h-3 w-3" />
          Add to Cart
        </button>
      </div>
    </div>

    <!-- Product Info (Bottom) -->
    <div class="pt-4 flex flex-col flex-1">
      <div class="flex flex-col gap-1.5 flex-1">
        <span class="text-[11px] font-bold text-[#999] uppercase tracking-wider">{{ product.brand || 'Uniqlo' }}</span>
        <h3 class="text-[15px] font-bold text-dark line-clamp-1 leading-tight group-hover:text-primary transition-colors">{{ product.title }}</h3>
        
        <div class="flex items-center justify-between mt-2">
          <div class="flex items-baseline gap-1">
            <span class="text-[14px] font-black text-primary">$</span>
            <span class="text-[18px] font-black text-primary leading-none">{{ product.price.toFixed(2) }}</span>
          </div>
          <span v-if="product.stock && product.stock < 15" class="text-[9px] font-bold text-[#E11D48] bg-[#FEE2E2] px-2 py-0.5 rounded-full tracking-tight">
            {{ product.stock }} items left!
          </span>
        </div>
      </div>
    </div>
  </div>

  <!-- List Mode -->
  <div v-else class="group flex w-full border-b border-[#F0F0F0] pb-6 mb-6 last:border-0 last:pb-0 last:mb-0 transition-colors hover:bg-gray-light/20 p-2 -m-2 rounded-lg">
    <!-- Image Area -->
    <div class="relative w-[180px] h-[240px] flex-shrink-0 bg-[#F5F5F5] overflow-hidden rounded-[12px]">
      <img 
        :src="product.image" 
        :alt="product.title"
        class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        loading="lazy"
      />
      <button 
        @click="toggleWishlist"
        class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
      >
        <Heart 
          class="h-4 w-4"
          :class="wishlistStore.isWishlisted(product.id) ? 'fill-red-500 text-red-500' : 'text-[#1A1A1A]'"
        />
      </button>
    </div>

    <!-- Info Area -->
    <div class="flex-1 pl-8 flex flex-col justify-center">
      <div class="flex flex-col gap-2">
        <span class="text-[11px] font-medium text-[#999] uppercase tracking-[0.08em]">{{ product.category }}</span>
        <h3 class="text-[18px] font-medium text-[#1A1A1A] leading-snug">{{ product.title }}</h3>
        
        <p class="text-[13px] text-[#666] line-clamp-2 mt-2 max-w-[500px]">
          {{ product.description }}
        </p>

        <div class="flex items-center gap-4 mt-3">
          <div class="flex gap-0.5">
            <Star 
              v-for="i in 5" 
              :key="i"
              class="h-3 w-3"
              :class="i <= Math.round(product.rating.rate) ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#E0E0E0]'"
            />
          </div>
          <div class="text-[12px] font-mono text-[#666]">
            <span class="font-bold text-[#1A1A1A]">{{ product.rating.rate }}</span>
            <span>({{ product.rating.count }} reviews)</span>
          </div>
        </div>

        <div class="flex items-center justify-between mt-6">
          <div class="flex flex-col gap-1">
             <span class="text-[22px] font-mono font-bold text-primary">${{ product.price.toFixed(2) }}</span>
             <span class="text-[11px] font-medium text-red-500">In stock: 12 units</span>
          </div>
          <button 
            @click="addToCart"
            class="h-11 px-8 bg-[#1A1A1A] text-white text-[12px] font-semibold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary transition-colors rounded-[8px]"
          >
            <ShoppingBag class="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

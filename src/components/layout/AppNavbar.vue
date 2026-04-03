<script setup lang="ts">
import { Heart, ShoppingCart, ChevronDown } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cart'
import { useWishlistStore } from '../../stores/wishlist'
import SearchBar from '../catalog/SearchBar.vue'

const cartStore = useCartStore()
const wishlistStore = useWishlistStore()
</script>

<template>
  <nav class="sticky top-0 z-50 w-full h-[64px] px-8 bg-white border-b border-[#F0F0F0] flex items-center justify-between">
    <!-- Left: Logo -->
    <div class="flex-shrink-0 cursor-pointer flex items-center lg:w-[240px] group">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 bg-[#00BCD4] rounded-[4px] flex items-center justify-center -rotate-12 group-hover:rotate-0 transition-transform duration-300">
          <span class="text-white font-playfair font-black text-xl leading-none">V</span>
        </div>
        <h1 class="font-playfair text-[26px] font-black text-[#00BCD4] tracking-tighter lowercase">
          vue store
        </h1>
      </div>
    </div>

    <!-- Center: SearchBar -->
    <div class="flex-grow flex justify-center max-w-[600px]">
      <SearchBar />
    </div>

    <!-- Right Actions -->
    <div class="flex items-center gap-6 lg:w-[360px] justify-end">
      <!-- Icons Group -->
      <div class="flex items-center gap-5">
        <!-- Cart -->
        <button @click="cartStore.openCart" class="relative group p-1 transition-transform active:scale-90">
          <ShoppingCart class="w-5.5 h-5.5 text-[#1A1A1A] stroke-[1.5]" />
          <div v-if="cartStore.totalItems > 0" class="absolute -top-1 -right-1.5 min-w-[15px] h-[15px] px-1 bg-[#E11D48] text-white text-[8px] rounded-full flex items-center justify-center font-bold border border-white">
            {{ cartStore.totalItems }}
          </div>
        </button>

        <!-- Wishlist -->
        <button class="relative group p-1 transition-transform active:scale-90">
          <Heart 
            class="w-5.5 h-5.5 text-[#1A1A1A] stroke-[1.5]"
            :class="{ 'fill-[#E11D48] text-[#E11D48]': wishlistStore.totalItems > 0 }"
          />
          <div v-if="wishlistStore.totalItems > 0" class="absolute -top-1 -right-1.5 min-w-[15px] h-[15px] px-1 bg-[#E11D48] text-white text-[8px] rounded-full flex items-center justify-center font-bold border border-white">
            {{ wishlistStore.totalItems }}
          </div>
        </button>

        <!-- Language Selector -->
        <div class="flex items-center gap-2 cursor-pointer hover:bg-gray-light px-2 py-1 rounded transition-colors group">
          <div class="w-4.5 h-3 overflow-hidden rounded-[1px] shadow-sm flex flex-col">
            <div class="h-1/3 bg-[#00247D] w-full relative">
              <div class="absolute top-0 left-0 w-2 h-2 bg-[#00247D] flex flex-wrap gap-0.5 p-0.5">
                <div class="w-0.5 h-0.5 bg-white rounded-full"></div>
              </div>
            </div>
            <div class="h-1/3 bg-white w-full"></div>
            <div class="h-1/3 bg-[#CC142B] w-full"></div>
          </div>
          <span class="text-[12px] font-bold text-[#1A1A1A] tracking-tight">English</span>
          <ChevronDown class="w-3 h-3 text-dark/40 group-hover:text-dark transition-colors" />
        </div>
      </div>

      <!-- Profile & Separator -->
      <div class="h-8 w-[1px] bg-[#EEEEEE] ml-2"></div>
      
      <div class="flex items-center gap-3 pl-3 cursor-pointer group whitespace-nowrap">
        <div class="w-9 h-9 rounded-full bg-[#F3F4F6] text-[#111827] flex items-center justify-center text-[11px] font-black border border-[#E5E7EB] group-hover:bg-[#E5E7EB] transition-colors shadow-sm">
          DK
        </div>
        <div class="hidden lg:flex items-baseline gap-2">
          <span class="text-[10px] text-[#999] font-medium">Welcome Back!</span>
          <span class="text-[14px] font-bold text-[#1A1A1A]">Divo Khairul</span>
          <ChevronDown class="w-3 h-3 text-dark/30 group-hover:text-dark transition-colors" />
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Sticky positioning offset for navbar if needed after announcement bar */
</style>

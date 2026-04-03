<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import { useWishlistStore } from '../../stores/wishlist'
import type { Product } from '../../types/product'

const props = defineProps<{
  product: Product
}>()

const wishlistStore = useWishlistStore()

const toggle = () => {
  wishlistStore.toggleWishlist(props.product)
}
</script>

<template>
  <button 
    @click.stop="toggle"
    class="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md transition-all duration-300 active:scale-125 z-10"
    :class="{ 'animate-scale-heart': wishlistStore.isWishlisted(product.id) }"
  >
    <Heart 
      class="h-4 w-4 transition-colors duration-300"
      :class="wishlistStore.isWishlisted(product.id) ? 'fill-red-500 text-red-500' : 'text-[#1A1A1A]'"
    />
  </button>
</template>

<style scoped>
.animate-scale-heart {
  animation: scale-heart 0.3s ease-in-out;
}

@keyframes scale-heart {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}
</style>

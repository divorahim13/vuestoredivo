<script setup lang="ts">
import { useCartStore } from '../../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div
    v-if="cartStore.totalItems > 0"
    class="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-[#00BCD4] rounded-full flex items-center justify-center text-white text-[10px] font-mono font-semibold"
  >
    {{ cartStore.totalItems }}
  </div>
</template>

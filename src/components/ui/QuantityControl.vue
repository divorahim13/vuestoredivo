<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cart'

const props = defineProps<{
  quantity: number
  productId: number
}>()

const cartStore = useCartStore()

const increment = () => {
  cartStore.incrementQty(props.productId)
}

const decrement = () => {
  cartStore.decrementQty(props.productId)
}
</script>

<template>
  <div class="flex items-center border border-[#E0E0E0] rounded-none h-8 w-fit bg-white">
    <button 
      @click="decrement"
      class="w-8 h-full flex items-center justify-center text-[#666] hover:text-[#1A1A1A] hover:bg-gray-light transition-colors border-r border-[#E0E0E0]"
    >
      <Minus class="h-3 w-3" />
    </button>
    <div class="w-10 h-full flex items-center justify-center text-[13px] font-mono font-medium text-[#1A1A1A]">
      {{ quantity }}
    </div>
    <button 
      @click="increment"
      class="w-8 h-full flex items-center justify-center text-[#666] hover:text-[#1A1A1A] hover:bg-gray-light transition-colors border-l border-[#E0E0E0]"
    >
      <Plus class="h-3 w-3" />
    </button>
  </div>
</template>

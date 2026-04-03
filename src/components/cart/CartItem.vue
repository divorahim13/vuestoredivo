<script setup lang="ts">
import { Trash2 } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cart'
import type { CartItem as ICartItem } from '../../types/product'
import QuantityControl from '../ui/QuantityControl.vue'

const props = defineProps<{
  item: ICartItem
}>()

const cartStore = useCartStore()

const removeItem = () => {
  cartStore.removeFromCart(props.item.product.id)
}
</script>

<template>
  <div class="flex items-start p-5 gap-4 bg-white hover:bg-gray-light/30 transition-colors">
    <!-- Image -->
    <div class="w-20 h-24 flex-shrink-0 bg-[#F5F5F5] rounded-none overflow-hidden">
      <img 
        :src="item.product.image" 
        :alt="item.product.title"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Info -->
    <div class="flex-1 flex flex-col justify-between h-24">
      <div class="flex flex-col gap-1">
        <div class="flex items-start justify-between gap-2">
          <span class="text-[10px] font-medium text-[#999] uppercase tracking-wider">{{ item.product.category }}</span>
          <button @click="removeItem" class="text-[#999] hover:text-red-500 transition-colors">
            <Trash2 class="h-4 w-4" />
          </button>
        </div>
        <h4 class="text-[13px] font-medium text-[#1A1A1A] line-clamp-2 leading-snug pr-4">
          {{ item.product.title }}
        </h4>
      </div>

      <div class="flex items-center justify-between mt-auto">
        <QuantityControl :quantity="item.quantity" :productId="item.product.id" />
        <span class="text-[14px] font-mono font-bold text-[#1A1A1A]">
          ${{ (item.product.price * item.quantity).toFixed(2) }}
        </span>
      </div>
    </div>
  </div>
</template>

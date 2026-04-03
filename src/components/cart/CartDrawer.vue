<script setup lang="ts">
import { X, ShoppingBag } from 'lucide-vue-next'
import { useCartStore } from '../../stores/cart'
import CartItem from './CartItem.vue'

const cartStore = useCartStore()

const checkout = () => {
  console.log('Proceed to checkout with items:', cartStore.items)
  alert('Checkout functionality is coming soon!')
}
</script>

<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div 
        v-if="cartStore.isOpen" 
        @click="cartStore.closeCart"
        class="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60] cursor-pointer"
      ></div>
    </Transition>

    <!-- Drawer -->
    <Transition name="slide-right">
      <div 
        v-if="cartStore.isOpen"
        class="fixed right-0 top-0 h-full w-full max-w-[400px] bg-white z-[70] shadow-2xl flex flex-col"
      >
        <!-- Header -->
        <div class="h-[56px] px-6 border-b border-[#F0F0F0] flex items-center justify-between bg-white sticky top-0">
          <div class="flex items-center gap-3">
            <h2 class="font-playfair text-[18px] font-bold text-[#1A1A1A]">My Cart</h2>
            <span class="text-[14px] font-mono font-medium text-[#999] bg-[#F5F5F5] px-2 py-0.5 rounded-full">
              {{ cartStore.totalItems }}
            </span>
          </div>
          <button 
            @click="cartStore.closeCart"
            class="w-8 h-8 flex items-center justify-center text-[#999] hover:text-[#1A1A1A] transition-colors"
          >
            <X class="h-5 w-5" />
          </button>
        </div>

        <!-- Body -->
        <div class="flex-1 overflow-y-auto bg-white custom-scrollbar">
          <div v-if="cartStore.isEmpty" class="h-full flex flex-col items-center justify-center px-10 text-center">
            <div class="w-16 h-16 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-6">
              <ShoppingBag class="h-6 w-6 text-[#999]" />
            </div>
            <p class="text-[14px] font-medium text-[#1A1A1A] mb-2">Your cart is empty</p>
            <p class="text-[12px] text-[#999] mb-8 font-sans">Looks like you haven't added anything to your cart yet.</p>
            <button 
              @click="cartStore.closeCart"
              class="text-[12px] font-semibold text-primary underline underline-offset-4 tracking-wider uppercase hover:text-[#1A1A1A] transition-colors"
            >
              Continue Shopping
            </button>
          </div>

          <div v-else class="divide-y divide-[#F0F0F0]">
            <CartItem 
              v-for="item in cartStore.items" 
              :key="item.product.id" 
              :item="item" 
            />
          </div>
        </div>

        <!-- Footer -->
        <div v-if="!cartStore.isEmpty" class="p-6 border-t border-[#F0F0F0] bg-white shadow-[0_-8px_20px_rgba(0,0,0,0.02)]">
          <div class="flex flex-col gap-3 mb-6">
            <div class="flex justify-between items-center text-[13px] text-[#666]">
              <span>Subtotal</span>
              <span class="font-mono font-bold text-[#1A1A1A]">${{ cartStore.subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between items-center text-[13px] text-[#666]">
              <span>Shipping</span>
              <span class="text-primary font-semibold">Free</span>
            </div>
            <div class="flex justify-between items-center text-[13px] text-[#666]">
              <span>Estimated Tax (10%)</span>
              <span class="font-mono font-bold text-[#1A1A1A]">${{ cartStore.tax.toFixed(2) }}</span>
            </div>
            <div class="h-px bg-[#F0F0F0] my-1"></div>
            <div class="flex justify-between items-center">
              <span class="text-[14px] font-semibold text-[#1A1A1A]">Total</span>
              <span class="text-[18px] font-mono font-bold text-primary">${{ cartStore.total.toFixed(2) }}</span>
            </div>
          </div>

          <button 
            @click="checkout"
            class="h-[48px] w-full bg-[#1A1A1A] text-white text-[12px] font-bold uppercase tracking-[0.15em] flex items-center justify-center gap-3 hover:bg-[#333] transition-all duration-300 shadow-lg shadow-black/10 active:scale-[0.98]"
          >
            Proceed to Checkout
          </button>
          
          <button 
            @click="cartStore.closeCart"
            class="w-full mt-4 text-[11px] font-semibold text-[#999] hover:text-[#1A1A1A] transition-colors uppercase tracking-widest text-center"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #EEE;
  border-radius: 10px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: #DDD;
}

/* Animations */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.slide-right-enter-active, .slide-right-leave-active {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-right-enter-from, .slide-right-leave-to {
  transform: translateX(100%);
}
</style>

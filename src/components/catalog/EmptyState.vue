<script setup lang="ts">
import { SearchX } from 'lucide-vue-next'
import { useProductsStore } from '../../stores/products'

const productsStore = useProductsStore()

const resetAll = () => {
  productsStore.resetFilters()
}
</script>

<template>
  <div class="flex flex-col items-center justify-center py-24 px-4 text-center">
    <div class="w-16 h-16 bg-gray-light rounded-full flex items-center justify-center mb-6">
      <SearchX class="h-8 w-8 text-[#E0E0E0]" />
    </div>
    
    <h2 class="text-lg font-medium text-[#1A1A1A] font-sans mb-2">
      No products found
    </h2>
    
    <p class="text-[13px] text-[#999] font-sans max-w-[280px]">
      Try adjusting your filters or search term to find what you're looking for.
    </p>

    <button 
      @click="resetAll"
      class="mt-10 h-10 px-8 border border-[#1A1A1A] text-[#1A1A1A] text-xs font-semibold uppercase tracking-widest rounded-none hover:bg-[#1A1A1A] hover:text-white transition-all 300ms ease-in-out cursor-pointer"
    >
      Clear All Filters
    </button>
  </div>
</template>

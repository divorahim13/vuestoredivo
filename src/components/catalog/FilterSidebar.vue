<script setup lang="ts">
import { useProductsStore } from '../../stores/products'
import CategoryFilter from '../filters/CategoryFilter.vue'
import BrandFilter from './BrandFilter.vue'
import PriceRangeSlider from '../filters/PriceRangeSlider.vue'
import SizeFilter from './SizeFilter.vue'
import ColorFilter from './ColorFilter.vue'

const productsStore = useProductsStore()

const resetFilters = () => {
  productsStore.resetFilters()
}
</script>

<template>
  <aside class="w-[280px] flex-shrink-0 sticky top-[88px] h-[calc(100vh-88px)] overflow-y-auto px-6 py-6 border-r border-[#F0F0F0] overflow-x-hidden bg-white custom-scrollbar">
    <div class="flex items-center justify-between mb-8 pb-4 border-b border-[#F0F0F0]">
      <h2 class="text-[15px] font-bold text-dark font-sans tracking-tight uppercase">Filter</h2>
      <button 
        @click="resetFilters"
        class="text-[12px] font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wider"
      >
        Advanced
      </button>
    </div>

    <!-- Filter Sections -->
    <div class="flex flex-col">
      <CategoryFilter />
      <BrandFilter />
      <PriceRangeSlider />
      <SizeFilter />
      <ColorFilter />
    </div>

    <!-- Results Hint -->
    <div class="mt-8 pt-8 border-t border-[#F0F0F0] mb-10">
      <p class="text-[11px] text-[#999] text-center font-sans font-medium uppercase tracking-widest">
        Showing {{ productsStore.totalResults }} products
      </p>
    </div>
  </aside>
</template>

<style scoped>
/* Scrollbar styling for the sidebar */
aside::-webkit-scrollbar {
  width: 3px;
}

aside::-webkit-scrollbar-thumb {
  background: #EEE;
  border-radius: 10px;
}

aside:hover::-webkit-scrollbar-thumb {
  background: #CCC;
}
</style>

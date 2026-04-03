<script setup lang="ts">
import { LayoutGrid, LayoutList } from 'lucide-vue-next'
import { useProductsStore } from '../../stores/products'

const productsStore = useProductsStore()

const toggle = () => {
  productsStore.toggleViewMode()
}
</script>

<template>
  <div class="flex items-center">
    <!-- Grid -->
    <button 
      @click="productsStore.filters.viewMode !== 'grid' && toggle()"
      class="w-8 h-8 flex items-center justify-center border border-[#E0E0E0] rounded-l-md transition-colors"
      :class="{ 
        'bg-[#1A1A1A] text-white border-[#1A1A1A] z-10': productsStore.filters.viewMode === 'grid',
        'bg-white text-[#999] hover:border-[#999] cursor-pointer': productsStore.filters.viewMode !== 'grid'
      }"
    >
      <LayoutGrid class="h-4 w-4" />
    </button>
    <!-- List -->
    <button 
      @click="productsStore.filters.viewMode !== 'list' && toggle()"
      class="w-8 h-8 flex items-center justify-center border border-[#E0E0E0] -ml-px rounded-r-md transition-colors"
      :class="{ 
        'bg-[#1A1A1A] text-white border-[#1A1A1A] z-10': productsStore.filters.viewMode === 'list',
        'bg-white text-[#999] hover:border-[#999] cursor-pointer': productsStore.filters.viewMode !== 'list'
      }"
    >
      <LayoutList class="h-4 w-4" />
    </button>
  </div>
</template>

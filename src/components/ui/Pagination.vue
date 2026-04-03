<script setup lang="ts">
import { useProductsStore } from '../../stores/products'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const productsStore = useProductsStore()

const nextPage = () => {
  if (productsStore.currentPage < productsStore.totalPages - 1) {
    productsStore.setPage(productsStore.currentPage + 1)
  }
}

const prevPage = () => {
  if (productsStore.currentPage > 0) {
    productsStore.setPage(productsStore.currentPage - 1)
  }
}

const goToPage = (pageIndex: number) => {
  productsStore.setPage(pageIndex)
}
</script>

<template>
  <div class="flex items-center justify-center gap-2">
    <button 
      @click="prevPage" 
      :disabled="productsStore.currentPage === 0"
      class="w-8 h-8 rounded-md flex items-center justify-center border border-[#E0E0E0] text-[#666] hover:bg-[#F9F9F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <ChevronLeft class="w-4 h-4" />
    </button>
    
    <button 
      v-for="page in productsStore.totalPages" 
      :key="page"
      @click="goToPage(page - 1)"
      class="w-8 h-8 rounded-md flex items-center justify-center text-[13px] font-medium transition-colors"
      :class="productsStore.currentPage === page - 1 ? 'bg-[#1A1A1A] text-white border border-[#1A1A1A]' : 'bg-white border border-[#E0E0E0] text-[#666] hover:bg-[#F9F9F9]'"
    >
      {{ page }}
    </button>
    
    <button 
      @click="nextPage" 
      :disabled="productsStore.currentPage === productsStore.totalPages - 1"
      class="w-8 h-8 rounded-md flex items-center justify-center border border-[#E0E0E0] text-[#666] hover:bg-[#F9F9F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <ChevronRight class="w-4 h-4" />
    </button>
  </div>
</template>

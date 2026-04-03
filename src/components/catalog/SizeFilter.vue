<script setup lang="ts">
import FilterSection from '../filters/FilterSection.vue'
import { useProductsStore } from '../../stores/products'

const productsStore = useProductsStore()

const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL']

const selectSize = (size: string) => {
  productsStore.setSize(productsStore.filters.size === size ? 'all' : size)
}
</script>

<template>
  <FilterSection title="Size" :defaultOpen="true">
    <div class="grid grid-cols-4 gap-2">
      <button 
        v-for="size in sizes" 
        :key="size"
        @click="selectSize(size)"
        class="h-8 flex items-center justify-center text-[10px] font-bold border transition-all rounded-md"
        :class="productsStore.filters.size === size 
          ? 'bg-dark text-white border-dark transform scale-105 shadow-md shadow-dark/10' 
          : 'bg-white text-[#666] border-[#E0E0E0] hover:border-dark/30 hover:text-dark'"
      >
        {{ size }}
      </button>
    </div>
  </FilterSection>
</template>

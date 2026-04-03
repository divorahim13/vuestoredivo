<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useProductsStore } from '../../stores/products'
import FilterSection from './FilterSection.vue'

const productsStore = useProductsStore()

const setCategory = (cat: string) => {
  productsStore.setCategory(cat)
}
</script>

<template>
  <FilterSection title="Category" :defaultOpen="true">
    <div class="flex flex-col gap-1">
      <!-- All Products -->
      <button 
        class="group w-full h-9 flex items-center justify-between px-2 rounded-md transition-colors hover:bg-gray-light"
        :class="{ 'text-primary font-medium': productsStore.filters.category === 'all' }"
        @click="setCategory('all')"
      >
        <span class="text-[13px] font-sans capitalize text-[#1A1A1A]">
          All Products
        </span>
        <Check v-if="productsStore.filters.category === 'all'" class="h-3.5 w-3.5 text-primary" />
      </button>

      <div class="h-px bg-gray-border my-1 mx-2"></div>

      <!-- Categories -->
      <button 
        v-for="cat in productsStore.categories" 
        :key="cat"
        class="group w-full h-9 flex items-center justify-between px-2 rounded-md transition-colors hover:bg-gray-light"
        :class="{ 'text-primary font-medium': productsStore.filters.category === cat }"
        @click="setCategory(cat)"
      >
        <span class="text-[13px] font-sans capitalize text-[#1A1A1A]">
          {{ cat }}
        </span>
        <div class="flex items-center gap-2">
          <!-- Mock counts if needed, otherwise just the check icon -->
          <!-- <span class="text-[11px] text-[#999] group-hover:text-primary transition-colors">12</span> -->
          <Check v-if="productsStore.filters.category === cat" class="h-3.5 w-3.5 text-primary" />
        </div>
      </button>
    </div>
  </FilterSection>
</template>

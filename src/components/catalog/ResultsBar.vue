<script setup lang="ts">
import { useProductsStore } from '../../stores/products'
import SortDropdown from './SortDropdown.vue'
import ViewToggle from './ViewToggle.vue'

const productsStore = useProductsStore()

const startResult = computed(() => (productsStore.currentPage * 12) + 1)
const endResult = computed(() => Math.min((productsStore.currentPage + 1) * 12, productsStore.totalResults))
</script>

<script lang="ts">
import { computed } from 'vue'
</script>

<template>
  <div class="flex items-center justify-between w-full h-10 px-0 mb-4">
    <div class="text-[13px] font-sans text-[#666]">
      <span v-if="productsStore.totalResults > 0">
        Showing {{ startResult }}–{{ endResult }} of {{ productsStore.totalResults }} products
      </span>
      <span v-else>No products found</span>
    </div>
    <div class="flex items-center gap-6">
      <SortDropdown />
      <div class="h-4 w-px bg-[#F0F0F0]"></div>
      <ViewToggle />
    </div>
  </div>
</template>

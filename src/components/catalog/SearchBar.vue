<script setup lang="ts">
import { ref, watch } from 'vue'
import { Search } from 'lucide-vue-next'
import { useProductsStore } from '../../stores/products'
import { useDebounce } from '../../composables/useDebounce'

const productsStore = useProductsStore()
const searchQuery = ref(productsStore.filters.searchQuery)

const debouncedSearch = useDebounce(searchQuery, 300)

watch(debouncedSearch, (newQuery) => {
  productsStore.setSearch(newQuery)
})

watch(() => productsStore.filters.searchQuery, (newVal) => {
  if (newVal !== searchQuery.value) {
    searchQuery.value = newVal
  }
})
</script>

<template>
  <div class="relative w-full max-w-[580px]">
    <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      <Search class="h-[15px] w-[15px] text-[#999]" />
    </div>
    <input
      v-model="searchQuery"
      type="text"
      placeholder="What are you looking for?"
      class="block w-full h-[40px] pl-11 pr-4 bg-white border border-[#E8E8E8] rounded-[6px] text-[13px] font-medium text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:ring-1 focus:ring-[#00BCD4]/20 transition-all duration-200"
    />
  </div>
</template>

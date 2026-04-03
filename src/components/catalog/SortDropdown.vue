<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ChevronDown, Check } from 'lucide-vue-next'
import { useProductsStore } from '../../stores/products'
import type { SortOption } from '../../types/product'

const productsStore = useProductsStore()
const isOpen = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)

const options: { label: string; value: SortOption }[] = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Best Rating', value: 'rating' },
  { label: 'Newest', value: 'newest' },
]

const currentLabel = computed(() => {
  return options.find(opt => opt.value === productsStore.filters.sortBy)?.label || 'Featured'
})

const selectOption = (opt: SortOption) => {
  productsStore.setSortBy(opt)
  isOpen.value = false
}

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<script lang="ts">
import { computed } from 'vue'
</script>

<template>
  <div class="relative" ref="dropdownRef">
    <button 
      @click="isOpen = !isOpen"
      class="flex items-center gap-2 cursor-pointer group"
    >
      <span class="text-[12px] text-[#999] font-sans">Sort by:</span>
      <span class="text-[12px] font-medium text-[#1A1A1A] font-sans transition-colors group-hover:text-primary">
        {{ currentLabel }}
      </span>
      <ChevronDown 
        class="h-3.5 w-3.5 text-[#999] transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>

    <!-- Dropdown Panel -->
    <transition name="fade">
      <div 
        v-if="isOpen"
        class="absolute right-0 mt-2 w-[180px] bg-white border border-[#E0E0E0] rounded-lg shadow-xl z-50 overflow-hidden"
      >
        <div class="py-1">
          <button 
            v-for="opt in options" 
            :key="opt.value"
            @click="selectOption(opt.value)"
            class="w-full h-9 px-4 flex items-center justify-between transition-colors hover:bg-gray-light"
            :class="{ 'text-primary font-medium': productsStore.filters.sortBy === opt.value }"
          >
            <span class="text-xs font-sans">{{ opt.label }}</span>
            <Check v-if="productsStore.filters.sortBy === opt.value" class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

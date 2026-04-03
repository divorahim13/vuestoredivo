<script setup lang="ts">
import { Star } from 'lucide-vue-next'
import { useProductsStore } from '../../stores/products'
import FilterSection from './FilterSection.vue'

const productsStore = useProductsStore()

const ratingOptions = [
  { value: 4, label: '4★ & up' },
  { value: 3, label: '3★ & up' },
  { value: 2, label: '2★ & up' },
  { value: 0, label: 'Any' },
]

const setRating = (rating: number) => {
  productsStore.setRating(rating)
}
</script>

<template>
  <FilterSection title="Rating" :defaultOpen="true">
    <div class="flex flex-col gap-1">
      <button 
        v-for="opt in ratingOptions" 
        :key="opt.value"
        class="group w-full h-9 flex items-center justify-between px-2 rounded-md transition-colors hover:bg-gray-light"
        :class="{ 'text-primary font-medium': productsStore.filters.minRating === opt.value }"
        @click="setRating(opt.value)"
      >
        <div class="flex items-center gap-2">
          <div v-if="opt.value > 0" class="flex gap-0.5">
            <Star 
              v-for="i in 5" 
              :key="i"
              class="h-3 w-3"
              :class="i <= opt.value ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#E0E0E0]'"
            />
          </div>
          <span class="text-[12px] font-sans" :class="productsStore.filters.minRating === opt.value ? 'text-[#1A1A1A]' : 'text-[#666]'">
            {{ opt.label }}
          </span>
        </div>
        <!-- Mock counts if needed -->
        <!-- <span class="text-[11px] text-[#999] group-hover:text-primary transition-colors">64</span> -->
      </button>
    </div>
  </FilterSection>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useProductsStore } from '../../stores/products'
import FilterSection from './FilterSection.vue'

const productsStore = useProductsStore()

const minPrice = ref(productsStore.filters.minPrice)
const maxPrice = ref(productsStore.filters.maxPrice)
const rangeMin = 0
const rangeMax = 1000

const handleMinInput = (e: Event) => {
  const value = parseInt((e.target as HTMLInputElement).value)
  if (value > maxPrice.value - 50) {
    minPrice.value = maxPrice.value - 50
  } else {
    minPrice.value = value
  }
}

const handleMaxInput = (e: Event) => {
  const value = parseInt((e.target as HTMLInputElement).value)
  if (value < minPrice.value + 50) {
    maxPrice.value = minPrice.value + 50
  } else {
    maxPrice.value = value
  }
}

const applyPriceFilter = () => {
  productsStore.setPriceRange(minPrice.value, maxPrice.value)
}

watch([minPrice, maxPrice], () => {
  applyPriceFilter()
})

watch(() => [productsStore.filters.minPrice, productsStore.filters.maxPrice], ([newMin, newMax]) => {
  minPrice.value = newMin
  maxPrice.value = newMax
})
</script>

<template>
  <FilterSection title="Price" :defaultOpen="true">
    <div class="px-1 pt-6 pb-2">
      <!-- Histogram Mock -->
      <div class="h-10 flex items-end gap-[1px] mb-[-4px] px-2 opacity-20">
        <div v-for="i in 40" :key="i" 
          class="flex-1 bg-primary rounded-t-[1px]" 
          :style="{ height: Math.random() * 80 + 20 + '%' }">
        </div>
      </div>

      <!-- Dual Range Slider -->
      <div class="relative h-6 flex items-center">
        <div class="absolute w-full h-[2px] bg-[#E5E7EB] rounded-full"></div>
        <div 
          class="absolute h-[2.5px] bg-[#00BCD4] rounded-full shadow-[0_0_8px_rgba(0,188,212,0.3)]"
          :style="{ 
            left: (minPrice / rangeMax) * 100 + '%', 
            right: (1 - maxPrice / rangeMax) * 100 + '%' 
          }"
        ></div>
        
        <input
          type="range"
          :min="rangeMin"
          :max="rangeMax"
          :value="minPrice"
          @input="handleMinInput"
          class="absolute w-full h-1 bg-transparent appearance-none pointer-events-none z-10 
          [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
        />
        <input
          type="range"
          :min="rangeMin"
          :max="rangeMax"
          :value="maxPrice"
          @input="handleMaxInput"
          class="absolute w-full h-1 bg-transparent appearance-none pointer-events-none z-20 
          [&::-webkit-slider-thumb]:pointer-events-auto [&::-moz-range-thumb]:pointer-events-auto"
        />
      </div>

      <!-- Price Inputs -->
      <div class="flex items-center justify-between mt-6 gap-3">
        <div class="flex-1">
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#999] uppercase tracking-tighter">$</span>
            <input 
              v-model.number="minPrice" 
              type="number" 
              class="w-full h-8 pl-6 pr-2 bg-[#F8F8F8] border-none rounded-md text-[12px] font-mono font-bold text-dark focus:ring-1 focus:ring-primary/20 outline-none"
            />
          </div>
          <span class="text-[8px] text-[#BBB] mt-1 block uppercase tracking-widest font-bold pl-1">Min</span>
        </div>
        <span class="text-[#E0E0E0] mt-[-18px]">—</span>
        <div class="flex-1">
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-[#999] uppercase tracking-tighter">$</span>
            <input 
              v-model.number="maxPrice" 
              type="number" 
              class="w-full h-8 pl-6 pr-2 bg-[#F8F8F8] border-none rounded-md text-[12px] font-mono font-bold text-dark focus:ring-1 focus:ring-primary/20 outline-none"
            />
          </div>
          <span class="text-[8px] text-[#BBB] mt-1 block uppercase tracking-widest font-bold pl-1">Max</span>
        </div>
      </div>
    </div>
  </FilterSection>
</template>

<style scoped>
/* Range slider styles are handled globally in style.css or locally with Tailwind utilities */
input[type='range'] {
  -webkit-appearance: none;
}

input[type='range']:focus {
  outline: none;
}
</style>

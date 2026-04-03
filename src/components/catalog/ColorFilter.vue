<script setup lang="ts">
import FilterSection from '../filters/FilterSection.vue'
import { useProductsStore } from '../../stores/products'

const productsStore = useProductsStore()

const colors = [
  { name: 'Black', hex: '#0A0A0A' },
  { name: 'White', hex: '#FFFFFF', border: true },
  { name: 'Red', hex: '#FF4D4D' },
  { name: 'Orange', hex: '#FFA500' },
  { name: 'Yellow', hex: '#FFD700' },
  { name: 'Green', hex: '#4CAF50' },
  { name: 'Aqua', hex: '#00BCD4' },
  { name: 'Sky', hex: '#87CEEB' },
  { name: 'Blue', hex: '#4169E1' },
  { name: 'Purple', hex: '#8A2BE2' },
  { name: 'Pink', hex: '#FF69B4' },
  { name: 'Peach', hex: '#FFDAB9' }
]

const selectColor = (name: string) => {
  productsStore.setColor(productsStore.filters.color === name ? 'all' : name)
}
</script>

<template>
  <FilterSection title="Color" :defaultOpen="true">
    <div class="flex flex-wrap gap-2.5">
      <button 
        v-for="color in colors" 
        :key="color.name"
        @click="selectColor(color.name)"
        class="w-5 h-5 rounded-full p-[2px] transition-all hover:scale-110 active:scale-95"
        :class="productsStore.filters.color === color.name ? 'ring-2 ring-dark p-[1.5px]' : 'ring-0'"
      >
        <div 
          class="w-full h-full rounded-full border border-black/5" 
          :style="{ backgroundColor: color.hex }"
        ></div>
      </button>
    </div>
  </FilterSection>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Check } from 'lucide-vue-next'
import FilterSection from '../filters/FilterSection.vue'
import { useProductsStore } from '../../stores/products'

const productsStore = useProductsStore()

const allBrands = [
  { name: 'Nike', count: 123 },
  { name: 'Adidas', count: 55 },
  { name: 'Apple', count: 65 },
  { name: 'New Balance', count: 99 },
  { name: 'Puma', count: 325 },
  { name: 'Uniqlo', count: 61 }
]

const searchQuery = ref('')

const filteredBrands = computed(() => {
  if (!searchQuery.value) return allBrands
  const q = searchQuery.value.toLowerCase()
  return allBrands.filter(b => b.name.toLowerCase().includes(q))
})

const selectBrand = (name: string) => {
  productsStore.setBrand(productsStore.filters.brand === name ? 'all' : name)
}
</script>

<template>
  <FilterSection title="Brand" :defaultOpen="true">
    <div class="flex flex-col gap-4">
      <!-- Search Input -->
      <div class="relative group">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search class="h-3 w-3 text-[#999] group-focus-within:text-primary transition-colors" />
        </div>
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="Search brand ..." 
          class="w-full h-8 pl-8 pr-4 bg-[#F8F8F8] border-none rounded-md text-[12px] placeholder-[#999] focus:ring-1 focus:ring-primary/20 outline-none transition-all"
        />
      </div>

      <!-- Brand List -->
      <div class="flex flex-col gap-1 max-h-[240px] overflow-y-auto pr-1 custom-scrollbar">
        <button 
          v-for="brand in filteredBrands" 
          :key="brand.name"
          @click="selectBrand(brand.name)"
          class="flex items-center justify-between w-full py-1.5 px-2 rounded-md transition-all group hover:bg-[#F8F8F8]"
          :class="{ 'bg-primary/5': productsStore.filters.brand === brand.name }"
        >
          <div class="flex items-center gap-3">
            <!-- Mock Brand Logo -->
            <div class="w-5 h-5 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
              <span class="font-black text-[8px] tracking-tighter uppercase">{{ brand.name.substring(0, 2) }}</span>
            </div>
            <span 
              class="text-[12px] font-medium transition-colors"
              :class="productsStore.filters.brand === brand.name ? 'text-dark' : 'text-[#666] group-hover:text-dark'"
            >
              {{ brand.name }} <span class="text-[10px] text-[#999] ml-1 font-normal">{{ brand.count }}</span>
            </span>
          </div>
          <Check 
            v-if="productsStore.filters.brand === brand.name" 
            class="w-3.5 h-3.5 text-primary animate-scale-heart" 
          />
        </button>
      </div>
    </div>
  </FilterSection>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #E5E7EB;
  border-radius: 10px;
}
</style>

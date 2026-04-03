<script setup lang="ts">
import { useProductsStore } from '../../stores/products'
import ProductCard from './ProductCard.vue'
import ProductSkeleton from './ProductSkeleton.vue'
import EmptyState from './EmptyState.vue'
import Pagination from '../ui/Pagination.vue'

const productsStore = useProductsStore()
</script>

<template>
  <div class="flex flex-col w-full">
    <!-- Loading State -->
    <div v-if="productsStore.isLoading" :class="productsStore.filters.viewMode === 'grid' ? 'grid grid-cols-3 gap-8' : 'flex flex-col gap-6'">
      <ProductSkeleton v-for="i in 12" :key="i" />
    </div>

    <!-- Empty State -->
    <div v-else-if="productsStore.totalResults === 0" class="w-full">
      <EmptyState />
    </div>

    <!-- Products Grid/List -->
    <template v-else>
      <div 
        :class="productsStore.filters.viewMode === 'grid' ? 
          'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12' : 
          'flex flex-col gap-8'"
      >
        <ProductCard 
          v-for="product in productsStore.currentPageProducts" 
          :key="product.id" 
          :product="product"
        />
      </div>

      <!-- Pagination -->
      <Pagination 
        v-if="productsStore.totalPages > 1"
        class="mt-16 mb-24"
      />
    </template>
  </div>
</template>

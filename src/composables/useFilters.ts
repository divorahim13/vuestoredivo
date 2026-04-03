import { computed } from 'vue'
import { useProductsStore } from '../stores/products'

export function useFilters() {
  const productsStore = useProductsStore()

  const hasActiveFilters = computed(() => {
    const { category, minPrice, maxPrice, minRating, searchQuery } = productsStore.filters
    return (
      category !== 'all' ||
      minPrice > 0 ||
      maxPrice < 1000 ||
      minRating > 0 ||
      searchQuery !== ''
    )
  })

  const activeFilterCount = computed(() => {
    let count = 0
    const { category, minPrice, maxPrice, minRating, searchQuery } = productsStore.filters
    
    if (category !== 'all') count++
    if (minPrice > 0 || maxPrice < 1000) count++
    if (minRating > 0) count++
    if (searchQuery !== '') count++
    
    return count
  })

  return {
    hasActiveFilters,
    activeFilterCount
  }
}

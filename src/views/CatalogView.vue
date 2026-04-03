<script setup lang="ts">
import { onMounted } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import { useProductsStore } from '../stores/products'
import AnnouncementBar from '../components/layout/AnnouncementBar.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import FilterSidebar from '../components/catalog/FilterSidebar.vue'
import ResultsBar from '../components/catalog/ResultsBar.vue'
import ProductGrid from '../components/catalog/ProductGrid.vue'
import CartDrawer from '../components/cart/CartDrawer.vue'

const productsStore = useProductsStore()

onMounted(async () => {
  await Promise.all([
    productsStore.fetchProducts(),
    productsStore.fetchCategories()
  ])
})
</script>

<template>
  <div class="min-h-screen bg-white flex flex-col">
    <AnnouncementBar />
    <AppNavbar />
    
    <!-- Hero Banner -->
    <section class="w-full h-[480px] relative overflow-hidden bg-[#F1F1F1] flex items-center">
      <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1600" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700" alt="Simple is More" />
      <div class="absolute inset-0 bg-black/10"></div>
      
      <div class="relative px-8 lg:px-32 w-full animate-slide-up">
        <h1 class="font-playfair text-[72px] lg:text-[100px] leading-[0.8] text-white font-bold tracking-tight drop-shadow-md">
          Simple<br/><span class="pl-24 lg:pl-56"><span class="text-[32px] lg:text-[64px] font-medium lowercase italic mr-4">is</span>More</span>
        </h1>
      </div>

      <!-- Down Arrow Action -->
      <button 
        class="absolute bottom-10 right-10 w-12 h-12 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white hover:text-dark transition-all duration-300 shadow-2xl group"
      >
        <ChevronDown class="h-6 w-6 group-hover:translate-y-0.5 transition-transform" />
      </button>
    </section>

    <!-- Content Container (Centered for better layout) -->
    <div class="max-w-[1440px] mx-auto w-full flex flex-col">
      <!-- Breadcrumb + Results Section -->
      <div class="px-8 lg:px-12 pt-10 pb-4 bg-white">
        <div class="flex items-center gap-2 text-[12px] text-[#999] mb-4 font-sans font-medium">
          <span class="hover:text-primary transition-colors cursor-pointer">Home</span>
          <span class="text-[#E0E0E0]">/</span>
          <span class="text-dark font-medium cursor-pointer">Clothes</span>
        </div>
        <h2 class="text-[28px] font-bold text-dark font-sans tracking-tight">
          {{ productsStore.totalResults }} result for clothes
        </h2>
      </div>

      <!-- Main Content: Sidebar + Grid -->
      <div class="flex flex-1 px-8 lg:px-12 pt-2 bg-white main-content mb-20">
        <FilterSidebar />
        
        <main class="flex-1 pl-6 lg:pl-12 pt-6">
          <ResultsBar />
          <ProductGrid class="mt-4" />
        </main>
      </div>
    </div>

    <!-- Modals & Overlays -->
    <CartDrawer />
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.8s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.main-content {
  min-height: calc(100vh - 88px);
}
</style>

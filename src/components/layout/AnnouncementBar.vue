<script setup lang="ts">
import { MapPin, Truck, RefreshCw, Lock, ChevronDown } from 'lucide-vue-next'
</script>

<template>
  <div class="w-full h-[36px] bg-[#0A0D12] text-white flex items-center justify-between px-8 z-[60] relative">
    <!-- Left: Ship to -->
    <div class="flex items-center gap-3 group cursor-pointer">
      <MapPin class="w-3.5 h-3.5 text-[#00BCD4]" />
      <div class="flex items-center gap-2">
        <span class="text-[10px] font-medium tracking-tight text-white/90">Ship to <span class="font-bold">IDN</span></span>
        <div class="w-4 h-3 rounded-[1px] relative overflow-hidden flex flex-col border border-white/10">
          <div class="h-1/2 w-full bg-[#E11D48]"></div>
          <div class="h-1/2 w-full bg-white"></div>
        </div>
        <ChevronDown class="w-3 h-3 text-white/50 group-hover:text-white transition-colors" />
      </div>
    </div>

    <!-- Right: Service Tags -->
    <div class="flex items-center gap-6">
      <div class="flex items-center gap-1.5 cursor-pointer group">
        <Truck class="w-3.5 h-3.5 text-[#00BCD4] group-hover:scale-110 transition-transform" />
        <span class="text-[10px] font-semibold text-white/80 group-hover:text-white transition-colors tracking-tight">Trusted Shipping</span>
      </div>
      <div class="flex items-center gap-1.5 cursor-pointer group">
        <RefreshCw class="w-3.5 h-3.5 text-[#00BCD4] group-hover:rotate-180 transition-transform duration-500" />
        <span class="text-[10px] font-semibold text-white/80 group-hover:text-white transition-colors tracking-tight uppercase">EASY RETURNS</span>
      </div>
      <div class="flex items-center gap-1.5 cursor-pointer group">
        <Lock class="w-3.5 h-3.5 text-[#00BCD4] group-hover:scale-110 transition-transform" />
        <span class="text-[10px] font-semibold text-white/80 group-hover:text-white transition-colors tracking-tight">Secure Shopping</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Specific styling for the announcement bar if needed */
</style>

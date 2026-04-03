<script setup lang="ts">
// No logic needed for static skeleton
</script>

<template>
  <div class="flex flex-col w-full animate-pulse">
    <!-- Image placeholder -->
    <div class="aspect-[3/4] w-full bg-[#F5F5F5] rounded-none"></div>
    
    <!-- Info placeholders -->
    <div class="mt-4 flex flex-col gap-2">
      <div class="h-2 w-1/4 bg-[#F5F5F5] rounded-full"></div>
      <div class="h-4 w-3/4 bg-[#F5F5F5] rounded-full mt-1"></div>
      <div class="flex justify-between items-center mt-2">
        <div class="h-4 w-1/3 bg-[#F5F5F5] rounded-full"></div>
        <div class="h-2 w-1/5 bg-[#F5F5F5] rounded-full"></div>
      </div>
      <div class="h-3 w-1/2 bg-[#F5F5F5] rounded-full mt-2"></div>
    </div>
  </div>
</template>

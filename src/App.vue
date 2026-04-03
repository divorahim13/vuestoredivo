<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="font-sans antialiased text-[#1A1A1A] selection:bg-primary selection:text-white">
    <RouterView v-slot="{ Component }">
      <transition 
        name="fade" 
        mode="out-in"
      >
        <component :is="Component" />
      </transition>
    </RouterView>
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

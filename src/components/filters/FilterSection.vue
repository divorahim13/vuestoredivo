<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

const props = defineProps<{
  title: string
  defaultOpen?: boolean
}>()

const isOpen = ref(props.defaultOpen ?? true)

const toggle = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="border-b border-[#F0F0F0] pb-5 mb-5 last:border-0 last:pb-0 last:mb-0">
    <button 
      class="w-full flex items-center justify-between mb-4 group cursor-pointer"
      @click="toggle"
    >
      <span class="text-[13px] font-medium text-[#1A1A1A] font-sans transition-colors group-hover:text-[#00BCD4]">
        {{ title }}
      </span>
      <ChevronDown 
        class="h-4 w-4 text-[#999] transition-transform duration-200 ease-in-out"
        :class="{ 'rotate-180': !isOpen }"
      />
    </button>
    
    <div 
      class="overflow-hidden transition-all duration-300 ease-in-out"
      :style="{ maxHeight: isOpen ? '500px' : '0px', opacity: isOpen ? 1 : 0 }"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
/* Specific animations if needed */
</style>

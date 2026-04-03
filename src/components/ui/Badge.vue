<script setup lang="ts">
const props = defineProps<{
  text: string
  variant?: 'primary' | 'secondary' | 'outline'
}>()

const variantClasses = {
  primary: 'bg-[#00BCD4] text-white',
  secondary: 'bg-[#1A1A1A] text-white',
  outline: 'bg-white border border-[#E0E0E0] text-[#666]'
}
</script>

<template>
  <span 
    class="px-2 py-1 text-[9px] font-bold uppercase tracking-wider rounded-sm shadow-sm transition-all duration-300"
    :class="variantClasses[props.variant || 'primary']"
  >
    {{ text }}
  </span>
</template>

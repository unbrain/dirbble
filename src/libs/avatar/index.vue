<template>
  <div class="w-[30px] h-[30px] rounded-full overflow-hidden">
    <img :src="props.src" alt="Avatar" class="w-full h-full object-cover">
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  src: {
    type: String,
    default: '/avatar.png',
  },
})
</script>

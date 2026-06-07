<template>
  <div class="relative rounded-full border-[3px] border-white dark:border-zinc-700 duration-500 hover:border-pink-100 dark:hover:border-zinc-500 bg-gray-100 dark:bg-zinc-800 hover:bg-white dark:hover:bg-zinc-800">
    <div class="flex items-center px-2">
      <m-svg-icon name="search" class="fonttext-gray-500" size="20" />
      <input type="text" class="w-[50vw] border-zinc-100 outline-0 block pl-1 h-[44px] text-[20px] text-base bg-transparent text-zinc-900 dark:text-zinc-100"
        placeholder="Search" v-model="searchValue" />
      <m-svg-icon v-if="searchValue" name="input-delete" class="fonttext-gray-500 cursor-pointer" size="20" @click="searchValue = ''" />
    </div>
    <transition name="slide-fade" v-if="searchValue">
      <div class="w-[50vw] min-h-[100px] absolute top-[60px] left-0 bg-white dark:bg-zinc-800 rounded-lg shadow-lg dark:shadow-zinc-950/50 p-4" v-if="searchValue">
        <p class="text-gray-500 dark:text-zinc-400">No results found.</p>
      </div>
    </transition>
  </div>

</template>

<script setup lang="ts">
import {useVModel} from '@vueuse/core'
const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])
const searchValue = useVModel(props, 'modelValue', emit)
</script>

<style scoped>
.slide-fade-enter-active {
  transition: all .3s ease;
}

.slide-fade-leave-active {
  transition: all .3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>

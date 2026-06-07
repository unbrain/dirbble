<template>
  <div class="sticky top-0 left-0 right-0 z-10 bg-white shadow dark:bg-zinc-900 dark:shadow-zinc-900/40">
    <ul class="relative flex overflow-x-auto p-1">
      <li class="absolute h-[22px] bg-zinc-900 dark:bg-zinc-100 rounded-lg duration-200" :style="blockStyle" />
      <li class="bg-white dark:bg-zinc-900 fixed right-[-1px] top-0 px-1.5 flex items-center justify-center shadow-l-white dark:shadow-none h-4 z-20"
        @click="showMenu = !showMenu">
        <m-svg-icon class="w-1.5 h-1.5 " name="hamburger" />
      </li>
      <li @click="changeIndex(index)" :ref="setItemRef(index)" v-for="(item, index) in categories" :key="index"
        :class="currentIndex === index ? 'text-white dark:text-zinc-900' : 'text-gray-600 dark:text-zinc-300'"
        class="z-1 flex-shrink-0 px-1.5 py-0.5 text-xs hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md cursor-pointer duration-200 last:mr-4">
        {{ item?.name }}
      </li>
    </ul>
  </div>
  <m-popup v-model="showMenu">
    <div class="flex h-60 flex-col bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
      <div class="w-full shrink-0 bg-white dark:bg-zinc-900 p-1 text-base">全部分类</div>
      <ul class="min-h-0 flex-1 overflow-y-auto p-1">
        <li @click="changeIndex(index)" v-for="(item, index) in categories" :key="index"
          class="z-1 flex-shrink-0 py-1 text-sm hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md cursor-pointer duration-200 last:mr-4">
          {{ item?.name }}
        </li>
      </ul>
    </div>
  </m-popup>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useCategoryStore } from '@/store/categoryStore/index'

const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

const currentIndex = ref(0)

const blockStyle = computed(() => {
  const currentItem = itemRefs.value?.[currentIndex.value]

  if (currentItem) {
    return {
      width: `${currentItem.offsetWidth}px`,
      transition: 'transform 0.3s ease, width 0.3s ease',
      transform: `translateX(${currentItem.offsetLeft - 10}px)`,
    }
  }
  return {}
})

const itemRefs = ref<HTMLElement[]>([])
const setItemRef = (index: number) => (el: HTMLElement) => {
  itemRefs.value[index] = el
}

const changeIndex = (index: number) => {
  currentIndex.value = index
  showMenu.value = false
  itemRefs.value?.[index]?.scrollIntoView({ behavior: 'smooth', inline: 'center' })
}

const showMenu = ref(false)
</script>

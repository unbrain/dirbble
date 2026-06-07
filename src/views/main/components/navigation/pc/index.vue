<template>
  <div class="w-full flex items-center justify-between px-4">
    <div class="h-[50px] my-2 flex items-center">
      <a class="w-[89px] aspect-[210/59] text-[#060318] mx-2">
        <m-svg-icon name="dribble" class="w-full h-full" viewBox="0 0 210 59" />
      </a>
      <m-search v-model="searchValue" />
    </div>
    <div>
      <m-popover trigger="hover" :placement="['bottom', 'right']" :offset="8">
        <m-svg-icon name="theme-light" class="w-[30px] h-[30px] mr-2" />
        <template #content>
          <div class="w-[150px]">
            <div class="py-2 px-2 hover:bg-gray-100 cursor-pointer rounded" v-for="theme in themeList" :key="theme.value">{{ theme.name }}</div>
          </div>
        </template>
      </m-popover>
      <m-popover trigger="hover" :placement="['bottom', 'right']" :offset="8">
        <m-avatar src="https://avatars.githubusercontent.com/u/27124147?v=4&size=64"></m-avatar>
        <template #content>
          <div class="w-[150px]">
            <div class="py-2 px-2 hover:bg-gray-100 cursor-pointer rounded" v-for="avatar in avatorList" :key="avatar.name">{{ avatar.label }}</div>
          </div>
        </template>
      </m-popover>
    </div>
  </div>
  <div class="flex justify-center items-end w-full ">
    <ul class="w-200 flex items-center flex-wrap justify-center duration-200 " :class="isOpen ? 'h-[160px]' : 'h-[40px] overflow-hidden'">
      <li v-for="category in categories" :key="category.name" class="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded text-zinc-600 font-bold hover:text-zinc-950 duration-200">{{ category.name }}</li>
    </ul>
    <m-svg-icon :name="isOpen ? 'fold' : 'unfold'" class="w-[16px] h-[16px] mb-3 duration-200" @click="toggleMenu" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCategoryStore } from '@/store/categoryStore'
import { storeToRefs } from 'pinia'

const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

const searchValue = ref('')
const themeList = [
  {icon: 'theme-dark', name: '极夜黑', value: 'dark'},
  {icon: 'theme-light', name: '极昼白', value: 'light'},
  {icon: 'theme-system', name: '更随系统', value: 'system'},
]

const currentTheme = ref('light')
const avatorList = [
  {name: 'profile', label: 'Profile'},
  {name: 'settings', label: 'Settings'},
  {name: 'logout', label: 'Logout'},
]

const isOpen = ref(false)
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

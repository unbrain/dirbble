<template>
  <div class="w-full flex items-center justify-between px-4 bg-white text-zinc-900 transition-colors dark:bg-zinc-900 dark:text-zinc-100">
    <div class="h-[50px] my-2 flex items-center">
      <a class="w-[89px] aspect-[210/59] text-[#060318] mx-2">
        <m-svg-icon name="dribble" class="w-full h-full" viewBox="0 0 210 59" />
      </a>
      <m-search v-model="searchValue" />
    </div>
    <div>
      <m-popover trigger="hover" :placement="['bottom', 'right']" :offset="8">
        <m-svg-icon :name="themeList.find(t => t.value === theme)?.icon" class="w-[28px] h-[28px] mr-2" />
        <template #content>
          <div class="w-[150px] bg-white dark:bg-zinc-800">
            <div class="py-2 px-2 hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer rounded" v-for="theme in themeList" :key="theme.value" @click="themeStore.setTheme(theme.value)">{{ theme.name }}</div>
          </div>
        </template>
      </m-popover>
      <m-popover trigger="hover" :placement="['bottom', 'right']" :offset="8">
        <m-avatar :src="avatarImg"></m-avatar>
        <template #content>
          <div class="w-[150px] bg-white dark:bg-zinc-800">
            <div class="py-2 px-2 hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer rounded" v-for="avatar in avatorList" :key="avatar.name">{{ avatar.label }}</div>
          </div>
        </template>
      </m-popover>
    </div>
  </div>
  <div class="flex justify-center items-end w-full ">
    <ul class="w-200 flex items-center flex-wrap justify-center duration-200 " :class="isOpen ? 'h-[160px]' : 'h-[40px] overflow-hidden'">
      <li v-for="(category, index) in categories" :key="index" class="px-4 py-2 hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer rounded text-zinc-600 dark:text-zinc-300 font-bold hover:text-zinc-950 dark:hover:text-zinc-50 duration-200">{{ category?.name }}</li>
    </ul>
    <m-svg-icon :name="isOpen ? 'fold' : 'unfold'" class="w-[16px] h-[16px] mb-3 duration-200" @click="toggleMenu" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCategoryStore } from '@/store/categoryStore'
import { storeToRefs } from 'pinia'
import avatarImg from '@/assets/image.png'
import { THEME_DARK, THEME_LIGHT, THEME_SYSTEM } from '@/constant'
import type { Theme } from '@/constant'
import { useThemeStore } from '@/store/themeStore'

const themeStore = useThemeStore()
const { theme } = storeToRefs(themeStore)

const categoryStore = useCategoryStore()
const { categories } = storeToRefs(categoryStore)

const searchValue = ref('')
const themeList: { icon: string; name: string; value: Theme }[] = [
  {icon: 'theme-dark', name: '极夜黑', value: THEME_DARK},
  {icon: 'theme-light', name: '极昼白', value: THEME_LIGHT},
  {icon: 'theme-system', name: '更随系统', value: THEME_SYSTEM},
]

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

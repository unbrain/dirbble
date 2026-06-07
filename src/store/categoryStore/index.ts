import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategoryList } from '@/api/category'
import { ALL_CATEGORY_ITEM, DEFAULT_CATEGORY_ITEM } from '@/constant'

type CategoryItem = Record<string, unknown>

export const useCategoryStore = defineStore('category', () => {
  const categories = ref<CategoryItem[]>(DEFAULT_CATEGORY_ITEM as CategoryItem[])
  const currentCategory = ref<CategoryItem | null>(null)

  const setCategories = (categoryList: CategoryItem[]) => {
    categories.value = categoryList
  }

  const setCurrentCategory = (category: CategoryItem | null) => {
    currentCategory.value = category
  }

  const fetchCategories = async () => {
    const res = await getCategoryList()
    setCategories([ALL_CATEGORY_ITEM as CategoryItem, ...((res.data?.categorys || []) as CategoryItem[])])
    console.log('fetchCategories', categories.value)
  }

  return {
    categories,
    currentCategory,
    setCategories,
    setCurrentCategory,
    fetchCategories,
  }
}, {
  persist: {
    key: 'category',
    storage: localStorage,
    pick: ['currentCategory', 'categories']
  }
})

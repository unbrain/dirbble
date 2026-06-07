<template>
  <div>
    <MobileNavigation v-if="isMobile" />
    <PcNavigation v-else  />
  </div>
</template>

<script setup lang="ts">
import { isMobile } from '@/utils/flexible'
import MobileNavigation from './mobile/index.vue'
import PcNavigation from './pc/index.vue';

import { onMounted } from 'vue';
import { useCategoryStore } from '@/store/categoryStore/index'

onMounted(() => {
  const categoryStore = useCategoryStore();
  categoryStore.fetchCategories();
});
</script>

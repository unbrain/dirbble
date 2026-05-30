<template>
  <div>
    <MobileNavigation v-if="isMobile" :categoryList="categoryList" />
    <PcNavigation v-else :categoryList="categoryList" />
  </div>
</template>

<script setup lang="ts">
import { isMobile } from '@/utils/flexible'
import MobileNavigation from './mobile/index.vue'
import PcNavigation from './pc/index.vue';

import { ref, onMounted } from 'vue';
import { getCategoryList } from '@/api/category';
import { ALL_CATEGORY_ITEM } from '@/constant';

const categoryList = ref([]);

onMounted(() => {
  getCategoryList().then(res => {
    categoryList.value = [ALL_CATEGORY_ITEM, ...(res.data?.categorys || [])];
  });
});
</script>

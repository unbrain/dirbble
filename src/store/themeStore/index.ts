import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { THEME_LIGHT } from '@/constant';
import type { Theme } from '@/constant';
import { changeTheme } from '@/utils/theme';
export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>(THEME_LIGHT);

  watch(theme, (value) => {
    changeTheme(value);
  }, { immediate: true });

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme;
  };

  return {
    theme,
    setTheme,
  };
}, {
  persist: {
    key: 'theme',
    storage: localStorage,
    pick: ['theme']
  }
});

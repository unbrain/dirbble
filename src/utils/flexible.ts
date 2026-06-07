import { computed } from "vue";
import { PC_DEVICE_WIDTH } from "../constant";
import { useWindowSize } from '@vueuse/core'

const { width } = useWindowSize();

export const isMobile = computed(() => {
  return width.value < PC_DEVICE_WIDTH;
});

export const useRem = () => {
  if (!isMobile.value) return
  const MAX_FONT_SIZE = 40;

  // Set once immediately so initial render uses the expected rem baseline.
  setRem();
  window.addEventListener('resize', setRem);

  function setRem() {
    const html = document.documentElement;
    const width = html.clientWidth;
    const fontSize = Math.min(width / 10, MAX_FONT_SIZE);
    html.style.fontSize = fontSize + 'px';
  }
};

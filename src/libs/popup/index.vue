<template>
  <div>
    <teleport to='body'>
      <Transition name="fade">
        <div v-if="model" class="w-screen h-screen bg-black/50 z-40 fixed left-0 top-0" @click="close"></div>
      </Transition>
      <Transition name="popup-down-up">
        <div v-if="model" class="w-screen left-0 bottom-0 bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100 fixed z-50 rounded-t-lg overflow-hidden">
          <slot />
        </div>
      </Transition>
    </teleport>
  </div>
</template>

<script setup lang="ts">
import { watch, Transition } from 'vue'
import { useScrollLock, useVModel } from '@vueuse/core'
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
})
const model = useVModel(props, 'modelValue')
const isLocked = useScrollLock(window)

watch(model, (val) => {
  if (val) {
    isLocked.value = true
  } else {
    isLocked.value = false
  }
})

const close = () => {
  model.value = false
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.popup-down-up-enter-active,
.popup-down-up-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.popup-down-up-enter-from,
.popup-down-up-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
</style>

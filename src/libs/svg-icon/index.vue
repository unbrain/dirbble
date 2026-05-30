<template>
  <component
    :is="iconComponent"
    v-if="iconComponent"
    v-bind="componentAttrs"
  />
</template>

<script setup lang="ts">
import { computed, useAttrs, type Component } from 'vue'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<{
  name: string
  color?: string
  size?: string | number
  fillClass?: string
}>(), {
  color: 'currentColor',
  size: 12,
  fillClass: '',
})

const attrs = useAttrs()

const icons = import.meta.glob('/src/assets/icons/*.svg', {
  eager: true,
  import: 'default',
}) as Record<string, Component>

const iconComponent = computed(() => {
  return icons[`/src/assets/icons/${props.name}.svg`]
})

const normalizedSize = computed(() => {
  return typeof props.size === 'number' ? `${props.size}px` : props.size
})

const componentAttrs = computed(() => {
  const className = [attrs.class, 'm-svg-icon', props.fillClass]
  const styleValue = [
    attrs.style,
    props.color === 'currentColor'
      ? undefined
      : {
          color: props.color,
          fill: props.color,
        },
  ]

  return {
    ...attrs,
    class: className,
    style: styleValue,
    width: normalizedSize.value,
    height: normalizedSize.value,
    'aria-hidden': 'true',
  }
})
</script>

<style scoped>
.m-svg-icon {
  display: block;
  flex-shrink: 0;
}
</style>

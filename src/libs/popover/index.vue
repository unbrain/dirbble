<template>
	<div
		ref="popoverRef"
		class="relative inline-block"
		@mouseenter="handleMouseEnter"
		@mouseleave="handleMouseLeave"
	>
		<div
			class="inline-flex"
			:aria-expanded="currentVisible"
			aria-haspopup="dialog"
			@click="handleTriggerClick"
		>
			<slot />
		</div>

		<transition name="popover-fade">
			<div
				v-if="hasContent && currentVisible"
				role="dialog"
				class="overflow-hidden absolute z-50 min-w-max rounded-xl border border-zinc-100 dark:border-zinc-700 bg-white dark:bg-zinc-800 shadow-[0_12px_32px_rgba(15,23,42,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
				:class="contentClass"
				:style="contentStyle"
				@click.stop
			>
				<slot name="content" />
			</div>
		</transition>
	</div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useSlots, watch } from 'vue'
import { onClickOutside } from '@vueuse/core'

type TriggerType = 'click' | 'hover'
type PlacementType = 'top' | 'bottom' | 'left' | 'right'
type VerticalPlacement = 'top' | 'bottom'
type HorizontalPlacement = 'left' | 'right'
type PlacementTuple =
	| readonly [VerticalPlacement, HorizontalPlacement]
	| readonly [HorizontalPlacement, VerticalPlacement]

const props = withDefaults(
	defineProps<{
		trigger?: TriggerType
		placement?: PlacementType | PlacementTuple
		offset?: number
		disabled?: boolean
	}>(),
	{
		trigger: 'click',
		placement: 'bottom',
		offset: 12,
		disabled: false,
	},
)

const slots = useSlots()
const popoverRef = ref<HTMLElement | null>(null)
const localVisible = ref(false)

const centeredPlacementClassMap: Record<PlacementType, string> = {
	top: 'bottom-full left-1/2 -translate-x-1/2',
	bottom: 'top-full left-1/2 -translate-x-1/2',
	left: 'right-full top-1/2 -translate-y-1/2',
	right: 'left-full top-1/2 -translate-y-1/2',
}

const edgePlacementClassMap = {
	top: {
		left: 'bottom-full left-0',
		right: 'bottom-full right-0',
	},
	bottom: {
		left: 'top-full left-0',
		right: 'top-full right-0',
	},
	left: {
		top: 'right-full top-0',
		bottom: 'right-full bottom-0',
	},
	right: {
		top: 'left-full top-0',
		bottom: 'left-full bottom-0',
	},
} as const

const hasContent = computed(() => Boolean(slots.content))

const isPlacementTuple = (placement: PlacementType | PlacementTuple): placement is PlacementTuple => {
	return Array.isArray(placement)
}

const currentVisible = computed(() => {
	if (props.disabled) {
		return false
	}

	return localVisible.value
})

const getPrimaryPlacement = (placement: PlacementType | PlacementTuple) => {
	if (isPlacementTuple(placement)) {
		return placement[0]
	}

	return placement
}

const getTuplePlacementClass = (placement: PlacementTuple) => {
	const [primary, secondary] = placement

	if ((primary === 'top' || primary === 'bottom') && (secondary === 'left' || secondary === 'right')) {
		return edgePlacementClassMap[primary][secondary]
	}

	if ((primary === 'left' || primary === 'right') && (secondary === 'top' || secondary === 'bottom')) {
		return edgePlacementClassMap[primary][secondary]
	}

	return centeredPlacementClassMap.bottom
}

const contentClass = computed(() => {
	if (isPlacementTuple(props.placement)) {
		return getTuplePlacementClass(props.placement)
	}

	return centeredPlacementClassMap[props.placement]
})

const contentStyle = computed(() => {
	const gap = `${props.offset}px`

	switch (getPrimaryPlacement(props.placement)) {
		case 'top':
			return { marginBottom: gap }
		case 'left':
			return { marginRight: gap }
		case 'right':
			return { marginLeft: gap }
		default:
			return { marginTop: gap }
	}
})

const setVisible = (value: boolean) => {
	localVisible.value = props.disabled ? false : value
}

const handleTriggerClick = () => {
	if (props.trigger !== 'click' || props.disabled || !hasContent.value) {
		return
	}

	setVisible(!currentVisible.value)
}

const handleMouseEnter = () => {
	if (props.trigger !== 'hover' || props.disabled || !hasContent.value) {
		return
	}
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }

	setVisible(true)
}
let timer: number | null = null
const handleMouseLeave = () => {
	if (props.trigger !== 'hover') {
		return
	}
  timer = setTimeout(function() {
    setVisible(false)
  }, 300);
}

const handleWindowKeydown = (event: KeyboardEvent) => {
	if (event.key !== 'Escape' || !currentVisible.value) {
		return
	}

	setVisible(false)
}

onClickOutside(popoverRef, () => {
	if (props.trigger === 'click' && currentVisible.value) {
		setVisible(false)
	}
})

watch(
	() => props.disabled,
	(disabled) => {
		if (disabled && localVisible.value) {
			setVisible(false)
		}
	},
)

onMounted(() => {
	window.addEventListener('keydown', handleWindowKeydown)
})

onBeforeUnmount(() => {
	window.removeEventListener('keydown', handleWindowKeydown)
})
</script>

<style scoped>
.popover-fade-enter-active,
.popover-fade-leave-active {
	transition: opacity .18s ease;
}

.popover-fade-enter-from,
.popover-fade-leave-to {
	opacity: 0;
}
</style>

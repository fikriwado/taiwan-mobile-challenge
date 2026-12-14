<script setup>
import { computed } from 'vue'

// variant "default": tombol biasa. variant "badge": tombol dengan lencana angka di pojok kanan atas.
const props = defineProps({
  variant: { type: String, default: 'default', validator: (v) => ['default', 'badge'].includes(v) },
  color: { type: String, default: 'success', validator: (v) => ['success', 'danger'].includes(v) },
  badge: { type: Number, default: 0 },
})

const colors = {
  success: 'bg-success hover:bg-success-hover text-white',
  danger: 'bg-danger hover:bg-danger-hover text-white',
}
const badgeColors = { success: 'text-success', danger: 'text-danger' }

const classes = computed(() => [
  'rounded-control px-4 py-2.5 text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
  colors[props.color],
  props.variant === 'badge' && 'relative',
])
</script>

<template>
  <button type="button" :class="classes">
    <slot />
    <span
      v-if="variant === 'badge'"
      data-test="badge"
      :class="['absolute -top-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full bg-surface text-xs font-bold', badgeColors[color]]"
    >
      {{ badge }}
    </span>
  </button>
</template>

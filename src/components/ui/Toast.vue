<script setup>
defineProps({
  type: { type: String, default: 'success', validator: (v) => ['success', 'danger'].includes(v) },
})

const colors = { success: 'bg-success', danger: 'bg-danger' }
</script>

<template>
  <div role="status" data-test="toast" :class="['rounded-control px-4 py-2.5 text-sm text-white shadow-card', colors[type]]">
    <slot />
  </div>
</template>

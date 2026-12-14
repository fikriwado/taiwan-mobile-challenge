<script setup>
defineProps({ modelValue: { type: String, default: '' }, placeholder: String })
defineEmits(['update:modelValue'])
</script>

<template>
  <input
    type="search"
    :value="modelValue"
    :placeholder="placeholder"
    class="w-full rounded-control border border-line bg-surface px-4 py-2.5 text-sm outline-none focus:border-brand"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>

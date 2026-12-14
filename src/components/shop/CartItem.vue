<script setup>
import { formatPrice } from '../../utils/format'

defineProps({ item: { type: Object, required: true } })
defineEmits(['increase', 'decrease', 'remove'])
</script>

<template>
  <div class="flex items-center gap-4 border-b border-line-soft py-4">
    <div class="flex size-15 shrink-0 items-center justify-center rounded-control bg-surface-muted text-xs text-muted">圖片</div>
    <div class="flex-1">
      <p class="mb-1 text-sm">{{ item.product.name }}</p>
      <p class="font-bold text-brand">{{ formatPrice(item.product.price) }}</p>
      <div class="mt-1 flex items-center">
        <button type="button" data-test="decrease" :disabled="item.quantity <= 1" class="size-6 cursor-pointer bg-page disabled:opacity-50" @click="$emit('decrease')">-</button>
        <span data-test="quantity" class="mx-2.5 font-bold">{{ item.quantity }}</span>
        <button type="button" data-test="increase" class="size-6 cursor-pointer bg-page" @click="$emit('increase')">+</button>
      </div>
    </div>
    <button type="button" data-test="remove" aria-label="刪除" class="cursor-pointer text-2xl text-muted" @click="$emit('remove')">×</button>
  </div>
</template>

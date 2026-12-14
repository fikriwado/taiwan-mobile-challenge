<script setup>
import Button from './Button.vue'

defineProps({
  open: Boolean,
  title: String,
  confirmText: { type: String, default: '確認' },
  confirmColor: { type: String, default: 'danger' },
})
defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
    @click.self="$emit('cancel')"
  >
    <div role="dialog" aria-modal="true" class="w-full max-w-sm rounded-card bg-surface p-5 shadow-card">
      <h2 class="mb-3 text-lg font-bold">{{ title }}</h2>
      <div class="mb-5 text-sm"><slot /></div>
      <div class="flex justify-end gap-2">
        <button
          type="button"
          data-test="cancel"
          class="cursor-pointer rounded-control border border-line px-4 py-2.5 text-sm text-muted"
          @click="$emit('cancel')"
        >
          取消
        </button>
        <Button data-test="confirm" :color="confirmColor" @click="$emit('confirm')">{{ confirmText }}</Button>
      </div>
    </div>
  </div>
</template>

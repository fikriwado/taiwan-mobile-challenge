import { ref, computed } from 'vue'

// Dialog konfirmasi: ask(target) membuka, confirm() menjalankan onConfirm(target), cancel() menutup.
export function useConfirmDialog(onConfirm) {
  const target = ref(null)
  const isOpen = computed(() => target.value !== null)

  const ask = (value = true) => { target.value = value }
  const cancel = () => { target.value = null }
  const confirm = () => {
    const value = target.value
    target.value = null
    onConfirm?.(value)
  }

  return { target, isOpen, ask, confirm, cancel }
}
